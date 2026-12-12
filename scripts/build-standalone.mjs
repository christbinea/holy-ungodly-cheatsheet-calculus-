import fs from 'node:fs';
import path from 'node:path';
import { transform } from 'esbuild';

const rootDir = process.cwd();
const distDir = path.join(rootDir, 'dist');
const assetsDir = path.join(distDir, 'assets');
const outDir = path.join(rootDir, 'docs');
const outFile = path.join(outDir, 'index.html');

if (!fs.existsSync(distDir) || !fs.existsSync(assetsDir)) {
  throw new Error('dist/ directory not found. Run "npm run build" first.');
}

const distHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');
const assetFiles = fs.readdirSync(assetsDir);

const cssFile = assetFiles.find((f) => f.endsWith('.css'));
const jsFile = assetFiles.find((f) => f.endsWith('.js'));

if (!cssFile || !jsFile) {
  throw new Error(`Expected built CSS and JS files in dist/assets/, found: ${assetFiles.join(', ')}`);
}

let rawCss = fs.readFileSync(path.join(assetsDir, cssFile), 'utf8');
const rawJs = fs.readFileSync(path.join(assetsDir, jsFile), 'utf8');

// Inline KaTeX WOFF2 fonts as base64 data URIs and drop legacy .woff/.ttf fallbacks
let inlinedFontCount = 0;
rawCss = rawCss.replace(
  /src:\s*(?:url\((?:"|')?(data:font\/woff2;base64,[^"')]+)(?:"|')?\)|url\((?:"|')?\/assets\/([^"')]+\.woff2)(?:"|')?\))\s*format\("woff2"\)(?:,\s*url\([^)]+\)\s*format\("[^"]+"\))*(?=[;}])/g,
  (_match, existingDataUri, fontFileName) => {
    inlinedFontCount += 1;
    if (existingDataUri) {
      return `src:url("${existingDataUri}") format("woff2")`;
    }
    const fontPath = path.join(assetsDir, fontFileName);
    if (!fs.existsSync(fontPath)) {
      throw new Error(`Missing KaTeX font file: ${fontPath}`);
    }
    const base64 = fs.readFileSync(fontPath).toString('base64');
    return `src:url("data:font/woff2;base64,${base64}") format("woff2")`;
  }
);

if (rawCss.includes('/assets/')) {
  const idx = rawCss.indexOf('/assets/');
  throw new Error(`Unresolved /assets/ URL remaining in CSS: ${rawCss.slice(Math.max(0, idx - 60), idx + 120)}`);
}

// Minify CSS & JS for fast GitHub Pages delivery
const minifiedCss = (
  await transform(rawCss, {
    loader: 'css',
    minify: true,
  })
).code.replace(/<\/style>/gi, '<\\/style>');

const minifiedJs = (
  await transform(rawJs, {
    loader: 'js',
    minify: true,
    format: 'esm',
    target: 'es2022',
  })
).code.replace(/<\/script/gi, '<\\/script');

// Replace external stylesheet & module script tags with inline equivalents
let standaloneHtml = distHtml;

const linkRe = /<link\s+rel="stylesheet"[^>]*href="\/assets\/[^"]+\.css"[^>]*>/i;
const scriptRe = /<script\s+type="module"[^>]*src="\/assets\/[^"]+\.js"[^>]*><\/script>/i;

if (!linkRe.test(standaloneHtml) || !scriptRe.test(standaloneHtml)) {
  throw new Error('Could not locate Vite CSS/JS tags in dist/index.html.');
}

standaloneHtml = standaloneHtml
  .replace(linkRe, () => `<style>${minifiedCss}</style>`)
  .replace(scriptRe, '')
  .replace('</body>', () => `<script type="module">${minifiedJs}</script>\n  </body>`);

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(outFile, standaloneHtml, 'utf8');
fs.writeFileSync(path.join(outDir, '.nojekyll'), '', 'utf8');

const sizeKb = (Buffer.byteLength(standaloneHtml, 'utf8') / 1024).toFixed(1);
console.log(
  `Built docs/index.html (${sizeKb} KB, ${inlinedFontCount} KaTeX WOFF2 fonts inlined, zero external local assets).`
);
