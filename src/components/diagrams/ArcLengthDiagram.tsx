import { useId, useState } from 'react';
import {
  ARC_LENGTH,
  buildFunctionPathX,
  createPlotter,
  fmt,
} from '../../utils/diagramGeometry';
import { MathTex } from '../MathTex';
import { RichMathText } from '../RichMathText';

export function ArcLengthDiagram() {
  const uid = useId().replace(/:/g, '');
  const [x0, setX0] = useState(1.5);

  const p = createPlotter(
    { xMin: -0.35, xMax: 3.45, yMin: -0.5, yMax: 3.95 },
    { left: 32, top: 16, width: 238, height: 158 }
  );

  const y0 = ARC_LENGTH.f(x0);
  const slope = ARC_LENGTH.df(x0); // f'(x) = sqrt(x)
  const dsFactor = ARC_LENGTH.dsPerDx(x0);

  // Differential chord segment on the curve around x0
  const dxVis = 0.55;
  const x1 = x0 + dxVis;
  const y1 = ARC_LENGTH.f(x1);

  // Polygonal chord approximation points along [0, 3]
  const chordXs = [0, 0.75, 1.5, 2.25, 3];
  const chordPath = chordXs
    .map((x, i) => `${i === 0 ? 'M' : 'L'} ${fmt(p.px(x))} ${fmt(p.py(ARC_LENGTH.f(x)))}`)
    .join(' ');

  // Magnified Pythagorean triangle (exact tangent slope = f'(x0)!)
  // Keep leg lengths well-proportioned inside viewBox 290 x 194
  const maxW = 132;
  const maxH = 104;
  const rawDx = 1;
  const rawDy = slope;
  const scale = Math.min(maxW / rawDx, maxH / Math.max(0.55, rawDy));
  const triW = rawDx * scale;
  const triH = rawDy * scale;

  const baseX = 76;
  const baseY = 148;
  const rightX = baseX + triW;
  const topY = baseY - triH;

  // Midpoint along hypotenuse for ds label (offset perpendicular outward to upper-left)
  const hypLen = Math.hypot(triW, triH);
  const nx = -triH / hypLen;
  const ny = -triW / hypLen;
  const dsMidX = (baseX + rightX) / 2 + nx * 16;
  const dsMidY = (baseY + topY) / 2 + ny * 16;

  return (
    <figure className="border border-[#E2E1DC] bg-white rounded-md overflow-hidden">
      <div className="px-4 py-3 border-b border-[#ECECE7] bg-[#F7F7F4] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <p className="text-xs font-semibold text-[#141413]">
            Ilustrasi Geometris · Dari Segmen Busur ke Rumus Pythagoras ds
          </p>
          <p className="text-[11.5px] text-[#575652] mt-0.5">
            Panjang kurva adalah jumlah sisi miring <span className="font-serif italic text-[#141413]">ds</span> dari tak hingga segitiga siku-siku kecil di sepanjang kurva.
          </p>
        </div>
        <label className="flex items-center gap-2.5 shrink-0">
          <span className="text-[11.5px] font-mono text-[#575652] tabular-nums whitespace-nowrap">
            Titik x = {x0.toFixed(2)}
          </span>
          <input
            type="range"
            min={0.35}
            max={2.25}
            step={0.05}
            value={x0}
            onChange={(e) => setX0(Number(e.target.value))}
            aria-label="Geser titik evaluasi kemiringan panjang kurva"
            className="w-28 accent-[#141413] cursor-pointer"
          />
        </label>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#ECECE7]">
        {/* PANEL 1: Curve & Polygonal Partition */}
        <div className="p-4 flex flex-col justify-between gap-3">
          <div>
            <div className="flex items-baseline justify-between gap-2 mb-2">
              <span className="text-xs font-semibold text-[#141413]">
                <RichMathText text="01. Partisi Kurva $y = \frac{2}{3}x^{3/2}$" />
              </span>
              <span className="text-[11px] font-mono text-[#6B6A64] tabular-nums">
                [a, b] = [0, 3]
              </span>
            </div>

            <svg
              viewBox="0 0 290 194"
              className="w-full h-auto block"
              role="img"
              aria-label="Grafik panjang kurva y sama dengan dua per tiga x pangkat tiga per dua pada interval 0 sampai 3 dengan segmen busur ds"
            >
              <defs>
                <marker id={`arr-al-${uid}`} viewBox="0 0 8 8" refX="6" refY="4" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
                  <path d="M 1 1 L 7 4 L 1 7 z" fill="#8A8982" />
                </marker>
              </defs>

              {/* Coordinate axes */}
              <line x1={fmt(p.px(-0.25))} y1={fmt(p.py(0))} x2={fmt(p.px(3.35))} y2={fmt(p.py(0))} stroke="#8A8982" strokeWidth="1" markerEnd={`url(#arr-al-${uid})`} />
              <line x1={fmt(p.px(0))} y1={fmt(p.py(-0.35))} x2={fmt(p.px(0))} y2={fmt(p.py(3.85))} stroke="#8A8982" strokeWidth="1" markerEnd={`url(#arr-al-${uid})`} />
              <text x={fmt(p.px(3.38))} y={fmt(p.py(0) + 3.5)} fontSize="10.5" fill="#575652" fontStyle="italic" fontFamily="Georgia, serif">x</text>
              <text x={fmt(p.px(0) - 12)} y={fmt(p.py(3.8))} fontSize="10.5" fill="#575652" fontStyle="italic" fontFamily="Georgia, serif">y</text>

              {/* Polygonal chord reference */}
              <path d={chordPath} fill="none" stroke="#B5B4AD" strokeWidth="1" strokeDasharray="3 2" />

              {/* Exact smooth curve y = (2/3)x^(3/2) */}
              <path d={buildFunctionPathX(p, ARC_LENGTH.f, 0, 3, 72)} fill="none" stroke="#141413" strokeWidth="1.8" />

              {/* Endpoint drop line at b = 3 */}
              <line x1={fmt(p.px(3))} y1={fmt(p.py(ARC_LENGTH.f(3)))} x2={fmt(p.px(3))} y2={fmt(p.py(0))} stroke="#A8A69F" strokeWidth="1" strokeDasharray="2.5 2.5" />
              <circle cx={fmt(p.px(0))} cy={fmt(p.py(0))} r="2.8" fill="#141413" stroke="#FFFFFF" strokeWidth="1" />
              <circle cx={fmt(p.px(3))} cy={fmt(p.py(ARC_LENGTH.f(3)))} r="2.8" fill="#141413" stroke="#FFFFFF" strokeWidth="1" />
              <text x={fmt(p.px(0))} y={fmt(p.py(0) + 14)} textAnchor="middle" fontSize="9.5" fill="#575652" fontFamily="IBM Plex Mono, monospace" paintOrder="stroke" stroke="#FFFFFF" strokeWidth="3">a=0</text>
              <text x={fmt(p.px(3) - 9)} y={fmt(p.py(0) + 12)} fontSize="9.5" fill="#575652" fontFamily="IBM Plex Mono, monospace">b=3</text>

              {/* Highlighted local differential triangle right on the curve */}
              <polygon
                points={`${fmt(p.px(x0))},${fmt(p.py(y0))} ${fmt(p.px(x1))},${fmt(p.py(y0))} ${fmt(p.px(x1))},${fmt(p.py(y1))}`}
                fill="#141413"
                fillOpacity="0.12"
                stroke="#141413"
                strokeWidth="1.2"
              />
              {/* Magnifier frame box */}
              <rect
                x={fmt(p.px(x0) - 7)}
                y={fmt(p.py(y1) - 7)}
                width={fmt(p.px(x1) - p.px(x0) + 14)}
                height={fmt(p.py(y0) - p.py(y1) + 14)}
                rx="3"
                fill="none"
                stroke="#575652"
                strokeWidth="0.95"
                strokeDasharray="2.5 2"
              />
              <circle cx={fmt(p.px(x0))} cy={fmt(p.py(y0))} r="2.6" fill="#141413" />
              <text x={fmt(p.px(x0) - 6)} y={fmt(p.py(y1) - 12)} fontSize="8.5" fill="#575652" fontFamily="Plus Jakarta Sans, sans-serif">
                diperbesar →
              </text>
            </svg>
          </div>

          <div className="pt-2.5 border-t border-[#EFEFEA] text-[11.5px] text-[#575652] leading-snug">
            <RichMathText text="Semakin kecil potongan $\Delta x$, tali busur makin berimpit dengan kurva sehingga panjang totalnya adalah $s = \int_a^b ds$." />
          </div>
        </div>

        {/* PANEL 2: Magnified Pythagorean Right Triangle (dx, dy, ds) */}
        <div className="p-4 flex flex-col justify-between gap-3">
          <div>
            <div className="flex items-baseline justify-between gap-2 mb-2">
              <span className="text-xs font-semibold text-[#141413]">02. Pembesaran Elemen Pythagoras</span>
              <span className="text-[11px] font-mono text-[#6B6A64] tabular-nums">
                f&apos;({x0.toFixed(2)}) = {slope.toFixed(2)}
              </span>
            </div>

            <svg
              viewBox="0 0 290 194"
              className="w-full h-auto block"
              role="img"
              aria-label="Pembesaran segitiga siku-siku diferensial dengan alas dx, tinggi dy sama dengan f aksen x kali dx, dan sisi miring ds"
            >
              <defs>
                <pattern id={`hatch-al-${uid}`} width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                  <line x1="0" y1="0" x2="0" y2="6" stroke="#141413" strokeWidth="1" strokeOpacity="0.12" />
                </pattern>
              </defs>

              {/* Subtle curve tangent extension through endpoints */}
              <line
                x1={fmt(baseX - 18)}
                y1={fmt(baseY + (18 * triH) / triW)}
                x2={fmt(rightX + 16)}
                y2={fmt(topY - (16 * triH) / triW)}
                stroke="#C6C5BE"
                strokeWidth="1"
                strokeDasharray="3 2.5"
              />

              {/* Right Triangle */}
              <polygon
                points={`${fmt(baseX)},${fmt(baseY)} ${fmt(rightX)},${fmt(baseY)} ${fmt(rightX)},${fmt(topY)}`}
                fill={`url(#hatch-al-${uid})`}
                stroke="#141413"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
              {/* Emphasized hypotenuse ds */}
              <line
                x1={fmt(baseX)}
                y1={fmt(baseY)}
                x2={fmt(rightX)}
                y2={fmt(topY)}
                stroke="#141413"
                strokeWidth="2.4"
                strokeLinecap="round"
              />

              {/* Right angle symbol at bottom-right */}
              <polyline
                points={`${fmt(rightX - 10)},${fmt(baseY)} ${fmt(rightX - 10)},${fmt(baseY - 10)} ${fmt(rightX)},${fmt(baseY - 10)}`}
                fill="none"
                stroke="#141413"
                strokeWidth="1"
              />

              {/* Endpoints */}
              <circle cx={fmt(baseX)} cy={fmt(baseY)} r="2.8" fill="#141413" stroke="#FFFFFF" strokeWidth="1" />
              <circle cx={fmt(rightX)} cy={fmt(topY)} r="2.8" fill="#141413" stroke="#FFFFFF" strokeWidth="1" />

              {/* Labels: dx, dy = f'(x)dx, ds */}
              <text x={fmt((baseX + rightX) / 2)} y={fmt(baseY + 17)} textAnchor="middle" fontSize="11.5" fill="#141413" fontStyle="italic" fontWeight="600" fontFamily="Georgia, serif">
                dx
              </text>
              <text x={fmt(rightX + 10)} y={fmt((baseY + topY) / 2 + 3)} fontSize="11" fill="#141413" fontStyle="italic" fontWeight="600" fontFamily="Georgia, serif">
                dy <tspan fontStyle="normal" fontWeight="400" fill="#575652">= f&apos;(x)dx</tspan>
              </text>
              <text x={fmt(dsMidX)} y={fmt(dsMidY)} textAnchor="middle" fontSize="12" fill="#141413" fontStyle="italic" fontWeight="700" fontFamily="Georgia, serif">
                ds
              </text>

              {/* Live Pythagorean factor readout inside quiet bottom strip */}
              <text x="14" y="182" fontSize="9.5" fill="#575652" fontFamily="IBM Plex Mono, monospace">
                ds / dx = √(1 + {slope.toFixed(2)}²) = {dsFactor.toFixed(2)}
              </text>
            </svg>
          </div>

          <div className="pt-2.5 border-t border-[#EFEFEA] text-[12.5px] text-[#141413] overflow-x-auto math-scroll">
            <MathTex math="ds = \sqrt{(dx)^2 + (dy)^2} = \sqrt{1 + [f'(x)]^2}\,dx" />
          </div>
        </div>
      </div>

      <figcaption className="px-4 py-2.5 border-t border-[#ECECE7] bg-[#FBFBF9] text-[11.5px] text-[#6B6A64]">
        <RichMathText text="Fig. 4.3 — Angka $1$ di dalam akar $\sqrt{1 + [f'(x)]^2}$ berasal langsung dari pemfaktoran $dx$ keluar dari Teorema Pythagoras $\sqrt{(dx)^2 + (dy)^2}$." />
      </figcaption>
    </figure>
  );
}
