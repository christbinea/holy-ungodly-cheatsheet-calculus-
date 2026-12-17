import type { PracticeQuestion } from '../types/practice';

/**
 * Materi 1–5 (22 soal verbatim dari Bank Soal UAS Kalkulus 1 · ALz)
 */
export const PRACTICE_QUESTIONS_PART_1: PracticeQuestion[] = [
  // =========================================================================
  // 1. Antiturunan dan integral tak tentu dasar
  // =========================================================================
  {
    id: 'q-1-1',
    code: '1.1',
    materiId: 1,
    source: 'UAS Genap 20/21 No. 1A, disesuaikan',
    points: 5,
    prompt: [
      { type: 'text', text: 'Evaluasi integral tak tentu berikut.' },
      {
        type: 'parts',
        items: [
          {
            label: '(a)',
            blocks: [
              {
                type: 'math',
                latex: String.raw`\int \left(3\sqrt[4]{x^3} + \frac{7}{x^5} + \frac{1}{6\sqrt{x}}\right) dx`,
              },
            ],
          },
          {
            label: '(b)',
            blocks: [
              {
                type: 'math',
                latex: String.raw`\int \left(\frac{23}{x^2 + 1} + 6\csc x \cot x + \frac{9}{x}\right) dx`,
              },
            ],
          },
        ],
      },
    ],
    solution: [
      {
        type: 'parts',
        items: [
          {
            label: '(a)',
            blocks: [
              {
                type: 'text',
                text: String.raw`Tulis $3\sqrt[4]{x^3} = 3x^{3/4}$, $\frac{7}{x^5} = 7x^{-5}$, $\frac{1}{6\sqrt{x}} = \frac{1}{6}x^{-1/2}$, lalu pakai aturan pangkat:`,
              },
              {
                type: 'math',
                latex: String.raw`\int \left(3x^{3/4} + 7x^{-5} + \frac{1}{6}x^{-1/2}\right) dx = \frac{12}{7}x^{7/4} - \frac{7}{4x^4} + \frac{1}{3}\sqrt{x} + C.`,
              },
            ],
          },
          {
            label: '(b)',
            blocks: [
              {
                type: 'text',
                text: String.raw`Ketiga suku ada di tabel: $\int \frac{dx}{1+x^2} = \arctan x$, $\int \csc x \cot x\,dx = -\csc x$, $\int \frac{dx}{x} = \ln|x|$.`,
              },
              {
                type: 'math',
                latex: String.raw`\int \left(\frac{23}{x^2 + 1} + 6\csc x \cot x + \frac{9}{x}\right) dx = 23\arctan x - 6\csc x + 9\ln|x| + C.`,
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'q-1-2',
    code: '1.2',
    materiId: 1,
    source: 'UAS Genap 20/21 No. 1B, disesuaikan',
    points: 5,
    prompt: [
      { type: 'text', text: 'Evaluasi integral tak tentu berikut.' },
      {
        type: 'parts',
        items: [
          {
            label: '(a)',
            blocks: [
              {
                type: 'math',
                latex: String.raw`\int \left(2\sqrt[5]{x^3} + \frac{5}{x^7} + \frac{1}{3\sqrt{x}}\right) dx`,
              },
            ],
          },
          {
            label: '(b)',
            blocks: [
              {
                type: 'math',
                latex: String.raw`\int \left(\frac{3}{\sqrt{1 - x^2}} + 2\sec x \tan x + \frac{1}{6x}\right) dx`,
              },
            ],
          },
        ],
      },
    ],
    solution: [
      {
        type: 'parts',
        items: [
          {
            label: '(a)',
            blocks: [
              {
                type: 'math',
                latex: String.raw`\int \left(2x^{3/5} + 5x^{-7} + \frac{1}{3}x^{-1/2}\right) dx = \frac{5}{4}x^{8/5} - \frac{5}{6x^6} + \frac{2}{3}\sqrt{x} + C.`,
              },
            ],
          },
          {
            label: '(b)',
            blocks: [
              {
                type: 'math',
                latex: String.raw`\int \left(\frac{3}{\sqrt{1 - x^2}} + 2\sec x \tan x + \frac{1}{6x}\right) dx = 3\arcsin x + 2\sec x + \frac{1}{6}\ln|x| + C.`,
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'q-1-3',
    code: '1.3',
    materiId: 1,
    source: 'UAS Genap 20/21 No. 2A dan 2B',
    points: 10,
    prompt: [
      { type: 'text', text: 'Tentukan fungsi $f(x)$ berdasarkan informasi berikut.' },
      {
        type: 'parts',
        items: [
          {
            label: 'A:',
            blocks: [
              {
                type: 'text',
                text: String.raw`$f'(x) = 3x^2 + 5\sin x - 3e^x$ dan $f(0) = 16$`,
              },
            ],
          },
          {
            label: 'B:',
            blocks: [
              {
                type: 'text',
                text: String.raw`$f'(x) = 5e^x - 5\cos x + 4x^3$ dan $f(0) = 10$`,
              },
            ],
          },
        ],
      },
    ],
    solution: [
      {
        type: 'parts',
        items: [
          {
            label: 'A:',
            blocks: [
              {
                type: 'text',
                text: String.raw`$f(x) = \int (3x^2 + 5\sin x - 3e^x)\,dx = x^3 - 5\cos x - 3e^x + C$. Dari $f(0) = 0 - 5 - 3 + C = 16$ diperoleh $C = 24$, jadi`,
              },
              {
                type: 'math',
                latex: String.raw`f(x) = x^3 - 5\cos x - 3e^x + 24.`,
              },
            ],
          },
          {
            label: 'B:',
            blocks: [
              {
                type: 'text',
                text: String.raw`$f(x) = \int (5e^x - 5\cos x + 4x^3)\,dx = 5e^x - 5\sin x + x^4 + C$. Dari $f(0) = 5 + C = 10$ diperoleh $C = 5$, jadi`,
              },
              {
                type: 'math',
                latex: String.raw`f(x) = 5e^x - 5\sin x + x^4 + 5.`,
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'q-1-4',
    code: '1.4',
    materiId: 1,
    source: 'Kuis 6, 1 Nov 2024, No. 3',
    points: 30,
    prompt: [
      { type: 'text', text: 'Diberikan fungsi' },
      {
        type: 'math',
        latex: String.raw`f'(\theta) = \frac{\sqrt{2}\cos^3\theta + 1}{\cos^2\theta}, \qquad -\frac{\pi}{2} < \theta < \frac{\pi}{2}.`,
      },
      {
        type: 'text',
        text: String.raw`Tentukan antiturunan dari $f'$ bila diketahui $f(\pi/4) = 3$.`,
      },
    ],
    solution: [
      { type: 'text', text: 'Pisahkan pecahannya:' },
      {
        type: 'math',
        latex: String.raw`f(\theta) = \int \left(\sqrt{2}\cos\theta + \sec^2\theta\right) d\theta = \sqrt{2}\sin\theta + \tan\theta + C.`,
      },
      {
        type: 'text',
        text: String.raw`Syarat awal: $f(\pi/4) = \sqrt{2}\cdot\frac{\sqrt{2}}{2} + 1 + C = 2 + C = 3$, sehingga $C = 1$.`,
      },
      {
        type: 'math',
        latex: String.raw`f(\theta) = \sqrt{2}\sin\theta + \tan\theta + 1.`,
      },
    ],
  },
  {
    id: 'q-1-5',
    code: '1.5',
    materiId: 1,
    source: 'Kuis 5, 31 Okt 2025, No. 3',
    points: 35,
    prompt: [
      {
        type: 'text',
        text: String.raw`Diberikan $f(x) = ke^{2x} + 4e^x$. Jika $F(x)$ merupakan antiturunan dari $f(x)$, dengan $F(0) = 1$ dan $F(\ln 2) = 7$, tentukan nilai $F(\ln 3)$.`,
      },
    ],
    solution: [
      {
        type: 'text',
        text: String.raw`Dengan $u = 2x$: $F(x) = \frac{k}{2}e^{2x} + 4e^x + C$.`,
      },
      {
        type: 'math',
        latex: String.raw`\begin{aligned} F(0) = 1 &\Rightarrow \tfrac{k}{2} + 4 + C = 1 \Rightarrow \tfrac{k}{2} + C = -3, \\ F(\ln 2) = 7 &\Rightarrow \tfrac{k}{2}\cdot 4 + 8 + C = 7 \Rightarrow 2k + C = -1. \end{aligned}`,
      },
      {
        type: 'text',
        text: String.raw`Kurangkan kedua persamaan: $\frac{3}{2}k = 2$, jadi $k = \frac{4}{3}$ dan $C = -\frac{11}{3}$. Maka $F(x) = \frac{2}{3}e^{2x} + 4e^x - \frac{11}{3}$ dan`,
      },
      {
        type: 'math',
        latex: String.raw`F(\ln 3) = \tfrac{2}{3}\cdot 9 + 4\cdot 3 - \tfrac{11}{3} = \frac{43}{3}.`,
      },
    ],
  },
  {
    id: 'q-1-6',
    code: '1.6',
    materiId: 1,
    source: 'Kuis 5 Kode B, 6 Nov 2026, No. 3',
    points: 20,
    prompt: [
      { type: 'text', text: 'Tentukan hasil integral berikut.' },
      {
        type: 'math',
        latex: String.raw`\int \frac{(x+2)^2}{x}\,dx`,
      },
    ],
    solution: [
      { type: 'text', text: 'Jabarkan pembilang lalu bagi per suku:' },
      {
        type: 'math',
        latex: String.raw`\int \frac{x^2 + 4x + 4}{x}\,dx = \int \left(x + 4 + \frac{4}{x}\right) dx = \frac{x^2}{2} + 4x + 4\ln|x| + C.`,
      },
    ],
  },

  // =========================================================================
  // 2. Integral dengan substitusi
  // =========================================================================
  {
    id: 'q-2-1',
    code: '2.1',
    materiId: 2,
    source: 'Kuis 6, 1 Nov 2024, No. 1',
    points: 30,
    prompt: [
      {
        type: 'text',
        text: 'Tentukan hasil integral tak tentu berikut menggunakan metode substitusi.',
      },
      {
        type: 'math',
        latex: String.raw`\int (6x^3 - 3)\tan(x^4 - 2x)\,dx`,
      },
    ],
    solution: [
      {
        type: 'text',
        text: String.raw`Misalkan $u = x^4 - 2x$, maka $du = (4x^3 - 2)\,dx = 2(2x^3 - 1)\,dx$. Karena $6x^3 - 3 = 3(2x^3 - 1)$,`,
      },
      {
        type: 'math',
        latex: String.raw`\int (6x^3 - 3)\tan(x^4 - 2x)\,dx = \frac{3}{2}\int \tan u\,du = -\frac{3}{2}\ln|\cos u| + C = -\frac{3}{2}\ln\left|\cos(x^4 - 2x)\right| + C.`,
      },
    ],
  },
  {
    id: 'q-2-2',
    code: '2.2',
    materiId: 2,
    source: 'Kuis 5, 31 Okt 2025, No. 1',
    points: 30,
    prompt: [
      { type: 'text', text: 'Tentukan hasil integral berikut.' },
      {
        type: 'math',
        latex: String.raw`\int \frac{12}{4x^2 + 12x + 10}\,dx`,
      },
    ],
    solution: [
      {
        type: 'text',
        text: String.raw`Lengkapkan kuadrat: $4x^2 + 12x + 10 = (2x + 3)^2 + 1$. Dengan $u = 2x + 3$, $du = 2\,dx$:`,
      },
      {
        type: 'math',
        latex: String.raw`\int \frac{12}{(2x + 3)^2 + 1}\,dx = 6\int \frac{du}{u^2 + 1} = 6\arctan u + C = 6\arctan(2x + 3) + C.`,
      },
    ],
  },
  {
    id: 'q-2-3',
    code: '2.3',
    materiId: 2,
    source: 'Kuis 5 Kode B, 6 Nov 2026, No. 2',
    points: 15,
    prompt: [
      { type: 'text', text: 'Tentukan hasil integral berikut.' },
      {
        type: 'math',
        latex: String.raw`\int \frac{\sin x}{3 + \cos x}\,dx`,
      },
    ],
    solution: [
      {
        type: 'text',
        text: String.raw`Misalkan $u = 3 + \cos x$, $du = -\sin x\,dx$. Karena $3 + \cos x > 0$, tanda mutlak bisa dilepas:`,
      },
      {
        type: 'math',
        latex: String.raw`\int \frac{\sin x}{3 + \cos x}\,dx = -\int \frac{du}{u} = -\ln(3 + \cos x) + C.`,
      },
    ],
  },

  // =========================================================================
  // 3. Integral parsial
  // =========================================================================
  {
    id: 'q-3-1',
    code: '3.1',
    materiId: 3,
    source: 'Kuis 6, 1 Nov 2024, No. 2',
    points: 40,
    prompt: [
      {
        type: 'text',
        text: 'Tentukan hasil integral tak tentu berikut menggunakan metode integral parsial.',
      },
      {
        type: 'math',
        latex: String.raw`\int 3x^2 \cos(5x)\,dx`,
      },
    ],
    solution: [
      {
        type: 'text',
        text: String.raw`Parsial pertama dengan $u = x^2$, $dv = \cos 5x\,dx$, $v = \frac{1}{5}\sin 5x$:`,
      },
      {
        type: 'math',
        latex: String.raw`\int 3x^2\cos 5x\,dx = \tfrac{3}{5}x^2\sin 5x - \tfrac{6}{5}\int x\sin 5x\,dx.`,
      },
      {
        type: 'text',
        text: String.raw`Parsial kedua dengan $u = x$, $dv = \sin 5x\,dx$, $v = -\frac{1}{5}\cos 5x$:`,
      },
      {
        type: 'math',
        latex: String.raw`\int x\sin 5x\,dx = -\tfrac{1}{5}x\cos 5x + \tfrac{1}{25}\sin 5x.`,
      },
      { type: 'text', text: 'Gabungkan:' },
      {
        type: 'math',
        latex: String.raw`\int 3x^2\cos 5x\,dx = \frac{3}{5}x^2\sin 5x + \frac{6}{25}x\cos 5x - \frac{6}{125}\sin 5x + C.`,
      },
    ],
  },
  {
    id: 'q-3-2',
    code: '3.2',
    materiId: 3,
    source: 'Kuis 5, 31 Okt 2025, No. 2',
    points: 35,
    prompt: [
      {
        type: 'text',
        text: 'Tentukan hasil integral tak tentu berikut menggunakan metode pengintegralan parsial.',
      },
      {
        type: 'math',
        latex: String.raw`\int e^{3x}\cos(2x)\,dx`,
      },
    ],
    solution: [
      {
        type: 'text',
        text: String.raw`Sebut $A = \int e^{3x}\cos 2x\,dx$ dan $B = \int e^{3x}\sin 2x\,dx$. Dengan $dv = e^{3x}\,dx$ ($v = \frac{1}{3}e^{3x}$) pada keduanya:`,
      },
      {
        type: 'math',
        latex: String.raw`A = \tfrac{1}{3}e^{3x}\cos 2x + \tfrac{2}{3}B, \qquad B = \tfrac{1}{3}e^{3x}\sin 2x - \tfrac{2}{3}A.`,
      },
      {
        type: 'text',
        text: String.raw`Substitusi $B$ ke $A$: $A = \frac{1}{3}e^{3x}\cos 2x + \frac{2}{9}e^{3x}\sin 2x - \frac{4}{9}A$, sehingga $\frac{13}{9}A = \frac{1}{9}e^{3x}(3\cos 2x + 2\sin 2x)$ dan`,
      },
      {
        type: 'math',
        latex: String.raw`\int e^{3x}\cos 2x\,dx = \frac{e^{3x}(3\cos 2x + 2\sin 2x)}{13} + C.`,
      },
    ],
  },
  {
    id: 'q-3-3',
    code: '3.3',
    materiId: 3,
    source: 'Kuis 5 Kode B, 6 Nov 2026, No. 1',
    points: 35,
    prompt: [
      { type: 'text', text: 'Tentukan hasil integral berikut.' },
      {
        type: 'math',
        latex: String.raw`\int x\csc^2 x\,dx`,
      },
    ],
    solution: [
      {
        type: 'text',
        text: String.raw`Ambil $u = x$, $dv = \csc^2 x\,dx$, sehingga $du = dx$ dan $v = -\cot x$:`,
      },
      {
        type: 'math',
        latex: String.raw`\int x\csc^2 x\,dx = -x\cot x + \int \cot x\,dx = -x\cot x + \ln|\sin x| + C.`,
      },
    ],
  },
  {
    id: 'q-3-4',
    code: '3.4',
    materiId: 3,
    source: 'UAS Genap 20/21 No. 3A dan 3B',
    points: 15,
    prompt: [
      { type: 'text', text: 'Evaluasi integral berikut dengan teknik by parts.' },
      {
        type: 'parts',
        items: [
          {
            label: 'A:',
            blocks: [{ type: 'math', latex: String.raw`\int x^2\sin(10x)\,dx` }],
          },
          {
            label: 'B:',
            blocks: [{ type: 'math', latex: String.raw`\int x^2\cos(10x)\,dx` }],
          },
        ],
      },
    ],
    solution: [
      {
        type: 'text',
        text: String.raw`Keduanya butuh parsial dua kali, dengan $u = x^2$ lalu $u = x$.`,
      },
      {
        type: 'parts',
        items: [
          {
            label: 'A:',
            blocks: [
              {
                type: 'math',
                latex: String.raw`\int x^2\sin 10x\,dx = -\frac{x^2\cos 10x}{10} + \frac{1}{5}\int x\cos 10x\,dx = -\frac{x^2\cos 10x}{10} + \frac{x\sin 10x}{50} + \frac{\cos 10x}{500} + C.`,
              },
            ],
          },
          {
            label: 'B:',
            blocks: [
              {
                type: 'math',
                latex: String.raw`\int x^2\cos 10x\,dx = \frac{x^2\sin 10x}{10} - \frac{1}{5}\int x\sin 10x\,dx = \frac{x^2\sin 10x}{10} + \frac{x\cos 10x}{50} - \frac{\sin 10x}{500} + C.`,
              },
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // 4. Integral trigonometri
  // =========================================================================
  {
    id: 'q-4-1',
    code: '4.1',
    materiId: 4,
    source: 'Kuis 6, 7 Nov 2025, No. 1',
    points: 30,
    prompt: [
      { type: 'text', text: 'Tentukan hasil integral berikut.' },
      {
        type: 'math',
        latex: String.raw`\int \sin^{-3/4}(4x)\cos^3(4x)\,dx`,
      },
    ],
    solution: [
      {
        type: 'text',
        text: String.raw`Pisahkan $\cos^3(4x) = (1 - \sin^2 4x)\cos 4x$. Dengan $u = \sin 4x$, $du = 4\cos 4x\,dx$:`,
      },
      {
        type: 'math',
        latex: String.raw`\begin{aligned} \int \sin^{-3/4}(4x)\cos^3(4x)\,dx &= \frac{1}{4}\int \left(u^{-3/4} - u^{5/4}\right) du = \frac{1}{4}\left(4u^{1/4} - \frac{4}{9}u^{9/4}\right) + C \\ &= \sin^{1/4}(4x) - \frac{\sin^{9/4}(4x)}{9} + C. \end{aligned}`,
      },
    ],
  },
  {
    id: 'q-4-2',
    code: '4.2',
    materiId: 4,
    source: 'Kuis 5 Kode B, 6 Nov 2026, No. 4',
    points: 30,
    prompt: [
      { type: 'text', text: 'Tentukan hasil integral berikut.' },
      {
        type: 'math',
        latex: String.raw`\int \cos^5 x\sin^2 x\,dx`,
      },
    ],
    solution: [
      {
        type: 'text',
        text: String.raw`Pangkat cos ganjil: $\cos^5 x = (1 - \sin^2 x)^2\cos x$. Dengan $u = \sin x$:`,
      },
      {
        type: 'math',
        latex: String.raw`\int (1 - u^2)^2 u^2\,du = \int (u^2 - 2u^4 + u^6)\,du = \frac{\sin^3 x}{3} - \frac{2\sin^5 x}{5} + \frac{\sin^7 x}{7} + C.`,
      },
    ],
  },
  {
    id: 'q-4-3',
    code: '4.3',
    materiId: 4,
    source: 'Kuis 6, 13 Nov 2026, No. 1',
    points: 25,
    prompt: [
      { type: 'text', text: 'Tentukan hasil integral berikut.' },
      {
        type: 'math',
        latex: String.raw`\int \frac{\cot^3 x}{\sin^2 x}\,dx`,
      },
    ],
    solution: [
      {
        type: 'text',
        text: String.raw`Tulis $\frac{1}{\sin^2 x} = \csc^2 x$. Dengan $u = \cot x$, $du = -\csc^2 x\,dx$:`,
      },
      {
        type: 'math',
        latex: String.raw`\int \cot^3 x\csc^2 x\,dx = -\int u^3\,du = -\frac{\cot^4 x}{4} + C.`,
      },
    ],
  },
  {
    id: 'q-4-4',
    code: '4.4',
    materiId: 4,
    source: 'UAS Genap 20/21 No. 4A dan 4B',
    points: 10,
    prompt: [
      { type: 'text', text: 'Selesaikanlah integrasi fungsi trigonometri berikut.' },
      {
        type: 'parts',
        items: [
          {
            label: 'A:',
            blocks: [{ type: 'math', latex: String.raw`\int \csc^{10} x \cot^3 x\,dx` }],
          },
          {
            label: 'B:',
            blocks: [{ type: 'math', latex: String.raw`\int \csc^8 x \cot^3 x\,dx` }],
          },
        ],
      },
    ],
    solution: [
      {
        type: 'text',
        text: String.raw`Sisihkan $\csc x\cot x\,dx$ dan ubah $\cot^2 x = \csc^2 x - 1$. Dengan $u = \csc x$, $du = -\csc x\cot x\,dx$:`,
      },
      {
        type: 'parts',
        items: [
          {
            label: 'A:',
            blocks: [
              {
                type: 'math',
                latex: String.raw`\int \csc^{10} x \cot^3 x\,dx = -\int u^9(u^2 - 1)\,du = -\frac{\csc^{12} x}{12} + \frac{\csc^{10} x}{10} + C.`,
              },
            ],
          },
          {
            label: 'B:',
            blocks: [
              {
                type: 'math',
                latex: String.raw`\int \csc^8 x \cot^3 x\,dx = -\int u^7(u^2 - 1)\,du = -\frac{\csc^{10} x}{10} + \frac{\csc^8 x}{8} + C.`,
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'q-4-5',
    code: '4.5',
    materiId: 4,
    source: 'Kuis 7, 8 Nov 2024, No. 1',
    points: 30,
    prompt: [
      { type: 'text', text: 'Tentukan hasil dari integral tak tentu berikut.' },
      {
        type: 'math',
        latex: String.raw`\int \frac{\sin^7 x}{\cos^4 x}\,dx`,
      },
    ],
    solution: [
      {
        type: 'text',
        text: String.raw`Pangkat sin ganjil: $\sin^7 x = (1 - \cos^2 x)^3\sin x$. Dengan $u = \cos x$, $du = -\sin x\,dx$:`,
      },
      {
        type: 'math',
        latex: String.raw`-\int \frac{(1 - u^2)^3}{u^4}\,du = -\int \left(u^{-4} - 3u^{-2} + 3 - u^2\right) du = \frac{1}{3u^3} - \frac{3}{u} - 3u + \frac{u^3}{3} + C.`,
      },
      {
        type: 'math',
        latex: String.raw`\int \frac{\sin^7 x}{\cos^4 x}\,dx = \frac{\sec^3 x}{3} - 3\sec x - 3\cos x + \frac{\cos^3 x}{3} + C.`,
      },
    ],
  },

  // =========================================================================
  // 5. Substitusi trigonometri
  // =========================================================================
  {
    id: 'q-5-1',
    code: '5.1',
    materiId: 5,
    source: 'Kuis 6, 7 Nov 2025, No. 2',
    points: 35,
    prompt: [
      {
        type: 'text',
        text: 'Gunakan substitusi trigonometri untuk menghitung integral berikut.',
      },
      {
        type: 'math',
        latex: String.raw`\int \frac{x^3}{(4 + x^2)^{3/2}}\,dx`,
      },
    ],
    solution: [
      {
        type: 'text',
        text: String.raw`Ambil $x = 2\tan t$, $dx = 2\sec^2 t\,dt$, sehingga $(4 + x^2)^{3/2} = 8\sec^3 t$:`,
      },
      {
        type: 'math',
        latex: String.raw`\int \frac{8\tan^3 t}{8\sec^3 t}\,2\sec^2 t\,dt = 2\int \frac{\sin^3 t}{\cos^2 t}\,dt = 2\int \frac{(1 - \cos^2 t)\sin t}{\cos^2 t}\,dt.`,
      },
      {
        type: 'text',
        text: String.raw`Dengan $w = \cos t$: $-2\int (w^{-2} - 1)\,dw = 2\left(\frac{1}{w} + w\right) = 2\sec t + 2\cos t$. Dari segitiga, $\sec t = \frac{\sqrt{x^2 + 4}}{2}$ dan $\cos t = \frac{2}{\sqrt{x^2 + 4}}$:`,
      },
      {
        type: 'math',
        latex: String.raw`\int \frac{x^3}{(4 + x^2)^{3/2}}\,dx = \sqrt{x^2 + 4} + \frac{4}{\sqrt{x^2 + 4}} + C.`,
      },
    ],
  },
  {
    id: 'q-5-2',
    code: '5.2',
    materiId: 5,
    source: 'Kuis 6, 13 Nov 2026, No. 2',
    points: 30,
    prompt: [
      {
        type: 'text',
        text: 'Tentukan hasil integral berikut dengan menggunakan substitusi trigonometri.',
      },
      {
        type: 'math',
        latex: String.raw`\int \frac{1}{(x^2 + 9)^2}\,dx`,
      },
    ],
    solution: [
      {
        type: 'text',
        text: String.raw`Ambil $x = 3\tan t$, $dx = 3\sec^2 t\,dt$, $x^2 + 9 = 9\sec^2 t$:`,
      },
      {
        type: 'math',
        latex: String.raw`\int \frac{3\sec^2 t}{81\sec^4 t}\,dt = \frac{1}{27}\int \cos^2 t\,dt = \frac{1}{54}(t + \sin t\cos t) + C.`,
      },
      {
        type: 'text',
        text: String.raw`Dari segitiga, $\sin t\cos t = \frac{x}{\sqrt{x^2 + 9}}\cdot\frac{3}{\sqrt{x^2 + 9}} = \frac{3x}{x^2 + 9}$:`,
      },
      {
        type: 'math',
        latex: String.raw`\int \frac{dx}{(x^2 + 9)^2} = \frac{1}{54}\arctan\frac{x}{3} + \frac{x}{18(x^2 + 9)} + C.`,
      },
    ],
  },
  {
    id: 'q-5-3',
    code: '5.3',
    materiId: 5,
    source: 'UAS Genap 20/21 No. 5A dan 5B',
    points: 10,
    prompt: [
      {
        type: 'text',
        text: 'Dengan menggunakan teknik substitusi trigonometri, selesaikanlah integrasi berikut.',
      },
      {
        type: 'parts',
        items: [
          {
            label: 'A:',
            blocks: [{ type: 'math', latex: String.raw`\int_0^{3/2} \frac{1}{(9 - x^2)^{3/2}}\,dx` }],
          },
          {
            label: 'B:',
            blocks: [{ type: 'math', latex: String.raw`\int_0^{1/3} \frac{1}{(9x^2 + 1)^{3/2}}\,dx` }],
          },
        ],
      },
    ],
    solution: [
      {
        type: 'parts',
        items: [
          {
            label: 'A:',
            blocks: [
              {
                type: 'text',
                text: String.raw`$x = 3\sin t$, $dx = 3\cos t\,dt$, $(9 - x^2)^{3/2} = 27\cos^3 t$. Batas: $x = 0 \to t = 0$, $x = \frac{3}{2} \to t = \frac{\pi}{6}$.`,
              },
              {
                type: 'math',
                latex: String.raw`\int_0^{\pi/6} \frac{3\cos t}{27\cos^3 t}\,dt = \frac{1}{9}\int_0^{\pi/6} \sec^2 t\,dt = \frac{1}{9}\tan\frac{\pi}{6} = \frac{1}{9\sqrt{3}} = \frac{\sqrt{3}}{27}.`,
              },
            ],
          },
          {
            label: 'B:',
            blocks: [
              {
                type: 'text',
                text: String.raw`$3x = \tan t$, $dx = \frac{1}{3}\sec^2 t\,dt$, $(9x^2 + 1)^{3/2} = \sec^3 t$. Batas: $x = 0 \to t = 0$, $x = \frac{1}{3} \to t = \frac{\pi}{4}$.`,
              },
              {
                type: 'math',
                latex: String.raw`\int_0^{\pi/4} \frac{\frac{1}{3}\sec^2 t}{\sec^3 t}\,dt = \frac{1}{3}\int_0^{\pi/4} \cos t\,dt = \frac{1}{3}\sin\frac{\pi}{4} = \frac{\sqrt{2}}{6}.`,
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'q-5-4',
    code: '5.4',
    materiId: 5,
    source: 'Kuis 7, 8 Nov 2024, No. 2',
    points: 35,
    prompt: [
      {
        type: 'text',
        text: 'Tentukan hasil dari integral tak tentu berikut menggunakan metode substitusi trigonometri.',
      },
      {
        type: 'math',
        latex: String.raw`\int \frac{\sqrt{4 - x^2}}{x}\,dx`,
      },
    ],
    solution: [
      {
        type: 'text',
        text: String.raw`Ambil $x = 2\sin\theta$, $dx = 2\cos\theta\,d\theta$, $\sqrt{4 - x^2} = 2\cos\theta$:`,
      },
      {
        type: 'math',
        latex: String.raw`\int \frac{2\cos\theta}{2\sin\theta}\,2\cos\theta\,d\theta = \int \frac{2(1 - \sin^2\theta)}{\sin\theta}\,d\theta = \int (2\csc\theta - 2\sin\theta)\,d\theta = 2\ln|\csc\theta - \cot\theta| + 2\cos\theta + C.`,
      },
      {
        type: 'text',
        text: String.raw`Dari segitiga, $\csc\theta = \frac{2}{x}$, $\cot\theta = \frac{\sqrt{4 - x^2}}{x}$, $2\cos\theta = \sqrt{4 - x^2}$:`,
      },
      {
        type: 'math',
        latex: String.raw`\int \frac{\sqrt{4 - x^2}}{x}\,dx = 2\ln\left|\frac{2 - \sqrt{4 - x^2}}{x}\right| + \sqrt{4 - x^2} + C.`,
      },
    ],
  },
];
