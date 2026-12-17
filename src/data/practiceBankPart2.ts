import type { PracticeQuestion } from '../types/practice';

/**
 * Materi 6–10 (29 soal verbatim dari Bank Soal UAS Kalkulus 1 · ALz)
 */
export const PRACTICE_QUESTIONS_PART_2: PracticeQuestion[] = [
  // =========================================================================
  // 6. Dekomposisi pecahan parsial
  // =========================================================================
  {
    id: 'q-6-1',
    code: '6.1',
    materiId: 6,
    source: 'Kuis 6, 7 Nov 2025, No. 3',
    points: 35,
    prompt: [
      {
        type: 'text',
        text: 'Lakukan dekomposisi pecahan parsial pada fungsi berikut dan hitung nilai integralnya.',
      },
      {
        type: 'math',
        latex: String.raw`f(x) = \frac{7x^2 - 17x + 11}{(3x - 2)(x^2 + 4)}`,
      },
    ],
    solution: [
      {
        type: 'text',
        text: String.raw`Bentuk dekomposisi: $\frac{7x^2 - 17x + 11}{(3x - 2)(x^2 + 4)} = \frac{A}{3x - 2} + \frac{Bx + C}{x^2 + 4}$, sehingga`,
      },
      {
        type: 'math',
        latex: String.raw`7x^2 - 17x + 11 = A(x^2 + 4) + (Bx + C)(3x - 2).`,
      },
      {
        type: 'text',
        text: String.raw`Substitusi $x = \frac{2}{3}$: $\frac{25}{9} = \frac{40}{9}A$, jadi $A = \frac{5}{8}$. Samakan koefisien $x^2$: $A + 3B = 7 \Rightarrow B = \frac{17}{8}$. Konstanta: $4A - 2C = 11 \Rightarrow C = -\frac{17}{4}$.`,
      },
      {
        type: 'math',
        latex: String.raw`\begin{aligned} \int f(x)\,dx &= \frac{5}{8}\int \frac{dx}{3x - 2} + \frac{17}{8}\int \frac{x\,dx}{x^2 + 4} - \frac{17}{4}\int \frac{dx}{x^2 + 4} \\ &= \frac{5}{24}\ln|3x - 2| + \frac{17}{16}\ln(x^2 + 4) - \frac{17}{8}\arctan\frac{x}{2} + C. \end{aligned}`,
      },
    ],
  },
  {
    id: 'q-6-2',
    code: '6.2',
    materiId: 6,
    source: 'Kuis 6, 13 Nov 2026, No. 3',
    points: 45,
    prompt: [
      { type: 'text', text: 'Perhatikan fungsi berikut.' },
      {
        type: 'math',
        latex: String.raw`f(x) = \frac{x^5 + x^4 + 6x^3 - 6x^2 + 6x - 9}{x^2(x^2 + 3)}`,
      },
      {
        type: 'parts',
        items: [
          {
            label: '(a)',
            blocks: [{ type: 'text', text: 'Ubah $f(x)$ menjadi bentuk pecahan parsial.' }],
          },
          {
            label: '(b)',
            blocks: [{ type: 'text', text: String.raw`Tentukan $\int f(x)\,dx$.` }],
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
                text: String.raw`Pembilang berderajat 5, penyebut $x^4 + 3x^2$ berderajat 4, jadi bagi dulu: hasil bagi $x + 1$, sisa $3x^3 - 9x^2 + 6x - 9$. Sisa diurai sebagai`,
              },
              {
                type: 'math',
                latex: String.raw`\frac{3x^3 - 9x^2 + 6x - 9}{x^2(x^2 + 3)} = \frac{A}{x} + \frac{B}{x^2} + \frac{Cx + D}{x^2 + 3}.`,
              },
              {
                type: 'text',
                text: String.raw`Samakan koefisien: $B = -3$ (konstanta: $3B = -9$), $A = 2$ (koefisien $x$: $3A = 6$), $A + C = 3 \Rightarrow C = 1$, $B + D = -9 \Rightarrow D = -6$. Jadi`,
              },
              {
                type: 'math',
                latex: String.raw`f(x) = x + 1 + \frac{2}{x} - \frac{3}{x^2} + \frac{x - 6}{x^2 + 3}.`,
              },
            ],
          },
          {
            label: '(b)',
            blocks: [
              {
                type: 'text',
                text: String.raw`Integralkan per suku, dengan $\int \frac{x\,dx}{x^2 + 3} = \frac{1}{2}\ln(x^2 + 3)$ dan $\int \frac{dx}{x^2 + 3} = \frac{1}{\sqrt{3}}\arctan\frac{x}{\sqrt{3}}$:`,
              },
              {
                type: 'math',
                latex: String.raw`\int f(x)\,dx = \frac{x^2}{2} + x + 2\ln|x| + \frac{3}{x} + \frac{1}{2}\ln(x^2 + 3) - 2\sqrt{3}\arctan\frac{x}{\sqrt{3}} + C.`,
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'q-6-3',
    code: '6.3',
    materiId: 6,
    source: 'UAS Gasal 25/26 No. 1',
    points: 15,
    prompt: [
      {
        type: 'text',
        text: 'Selesaikan integral tak tentu berikut dengan teknik integral dekomposisi pecahan parsial.',
      },
      {
        type: 'math',
        latex: String.raw`\int \frac{2x^3 + 3x^2 + x + 5}{x^2 - 1}\,dx`,
      },
    ],
    solution: [
      {
        type: 'text',
        text: String.raw`Pecahan tidak sejati, jadi bagi dulu: $\frac{2x^3 + 3x^2 + x + 5}{x^2 - 1} = 2x + 3 + \frac{3x + 8}{x^2 - 1}$. Uraikan sisanya:`,
      },
      {
        type: 'math',
        latex: String.raw`\frac{3x + 8}{(x - 1)(x + 1)} = \frac{A}{x - 1} + \frac{B}{x + 1}, \qquad A = \frac{3 + 8}{2} = \frac{11}{2}, \qquad B = \frac{-3 + 8}{-2} = -\frac{5}{2}.`,
      },
      {
        type: 'math',
        latex: String.raw`\int \frac{2x^3 + 3x^2 + x + 5}{x^2 - 1}\,dx = x^2 + 3x + \frac{11}{2}\ln|x - 1| - \frac{5}{2}\ln|x + 1| + C.`,
      },
    ],
  },
  {
    id: 'q-6-4',
    code: '6.4',
    materiId: 6,
    source: 'UAS Genap 20/21 No. 6A dan 6B',
    points: 15,
    prompt: [
      {
        type: 'text',
        text: 'Dengan menggunakan teknik dekomposisi pecahan parsial, selesaikanlah integrasi berikut.',
      },
      {
        type: 'parts',
        items: [
          {
            label: 'A:',
            blocks: [{ type: 'math', latex: String.raw`\int \frac{x^2 + 2}{x(x^2 + 5x + 8)}\,dx` }],
          },
          {
            label: 'B:',
            blocks: [{ type: 'math', latex: String.raw`\int \frac{x^2}{(x - 1)(x^2 + 4x + 5)}\,dx` }],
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
                text: String.raw`$x^2 + 5x + 8$ tidak bisa difaktorkan (diskriminan $-7$). Dekomposisi: $\frac{x^2 + 2}{x(x^2 + 5x + 8)} = \frac{1}{4x} + \frac{3x - 5}{4(x^2 + 5x + 8)}$. Tulis $3x - 5 = \frac{3}{2}(2x + 5) - \frac{25}{2}$ dan $x^2 + 5x + 8 = (x + \frac{5}{2})^2 + \frac{7}{4}$:`,
              },
              {
                type: 'math',
                latex: String.raw`\int \frac{x^2 + 2}{x(x^2 + 5x + 8)}\,dx = \frac{1}{4}\ln|x| + \frac{3}{8}\ln(x^2 + 5x + 8) - \frac{25\sqrt{7}}{28}\arctan\frac{2x + 5}{\sqrt{7}} + C.`,
              },
            ],
          },
          {
            label: 'B:',
            blocks: [
              {
                type: 'text',
                text: String.raw`Dekomposisi: $\frac{x^2}{(x - 1)(x^2 + 4x + 5)} = \frac{1}{10(x - 1)} + \frac{9x + 5}{10(x^2 + 4x + 5)}$. Tulis $9x + 5 = \frac{9}{2}(2x + 4) - 13$ dan $x^2 + 4x + 5 = (x + 2)^2 + 1$:`,
              },
              {
                type: 'math',
                latex: String.raw`\int \frac{x^2}{(x - 1)(x^2 + 4x + 5)}\,dx = \frac{1}{10}\ln|x - 1| + \frac{9}{20}\ln(x^2 + 4x + 5) - \frac{13}{10}\arctan(x + 2) + C.`,
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'q-6-5',
    code: '6.5',
    materiId: 6,
    source: 'Kuis 7, 8 Nov 2024, No. 3',
    points: 35,
    prompt: [
      {
        type: 'text',
        text: 'Tentukan hasil dari integral tak tentu berikut menggunakan metode pecahan parsial.',
      },
      {
        type: 'math',
        latex: String.raw`\int \frac{8 - 3x}{10x^2 + 13x - 3}\,dx`,
      },
    ],
    solution: [
      {
        type: 'text',
        text: String.raw`Faktorkan penyebut: $10x^2 + 13x - 3 = (5x - 1)(2x + 3)$. Dari $8 - 3x = A(2x + 3) + B(5x - 1)$:`,
      },
      {
        type: 'math',
        latex: String.raw`x = \tfrac{1}{5} : \tfrac{37}{5} = \tfrac{17}{5}A \Rightarrow A = \tfrac{37}{17}, \qquad x = -\tfrac{3}{2} : \tfrac{25}{2} = -\tfrac{17}{2}B \Rightarrow B = -\tfrac{25}{17}.`,
      },
      {
        type: 'math',
        latex: String.raw`\int \frac{8 - 3x}{10x^2 + 13x - 3}\,dx = \frac{37}{17}\cdot\frac{1}{5}\ln|5x - 1| - \frac{25}{17}\cdot\frac{1}{2}\ln|2x + 3| + C = \frac{37}{85}\ln|5x - 1| - \frac{25}{34}\ln|2x + 3| + C.`,
      },
    ],
  },

  // =========================================================================
  // 7. Integral tentu dengan definisi (jumlah Riemann)
  // =========================================================================
  {
    id: 'q-7-1',
    code: '7.1',
    materiId: 7,
    source: 'Kuis 8, 15 Nov 2024, No. 1',
    points: 35,
    prompt: [
      {
        type: 'text',
        text: 'Hitung integral berikut dengan definisi integral tentu (integral Riemann).',
      },
      {
        type: 'math',
        latex: String.raw`\int_{-1}^{1} (x + 1)\,dx`,
      },
    ],
    solution: [
      {
        type: 'text',
        text: String.raw`$\Delta x = \frac{1 - (-1)}{n} = \frac{2}{n}$, titik sampel ujung kanan $x_i = -1 + \frac{2i}{n}$, sehingga $f(x_i) = x_i + 1 = \frac{2i}{n}$.`,
      },
      {
        type: 'math',
        latex: String.raw`\sum_{i=1}^{n} f(x_i)\Delta x = \frac{4}{n^2}\sum_{i=1}^{n} i = \frac{4}{n^2}\cdot\frac{n(n+1)}{2} = 2\left(1 + \frac{1}{n}\right) \xrightarrow{n\to\infty} 2.`,
      },
      {
        type: 'text',
        text: String.raw`Jadi $\int_{-1}^{1} (x + 1)\,dx = 2$.`,
      },
    ],
  },
  {
    id: 'q-7-2',
    code: '7.2',
    materiId: 7,
    source: 'Kuis 7, 14 Nov 2025, No. 1',
    points: 35,
    prompt: [
      {
        type: 'text',
        text: 'Hitunglah integral berikut menggunakan definisi integral tentu dan mengambil titik sampel ujung kanan pada partisi yang seragam (Riemann kanan).',
      },
      {
        type: 'math',
        latex: String.raw`\int_{-2}^{1} (x^2 - 3)\,dx`,
      },
    ],
    solution: [
      {
        type: 'text',
        text: String.raw`$\Delta x = \frac{3}{n}$, $x_i = -2 + \frac{3i}{n}$, dan $f(x_i) = \left(-2 + \frac{3i}{n}\right)^2 - 3 = 1 - \frac{12i}{n} + \frac{9i^2}{n^2}$.`,
      },
      {
        type: 'math',
        latex: String.raw`\sum_{i=1}^{n} f(x_i)\Delta x = \frac{3}{n}\cdot n - \frac{36}{n^2}\cdot\frac{n(n+1)}{2} + \frac{27}{n^3}\cdot\frac{n(n+1)(2n+1)}{6} = 3 - 18\left(1 + \tfrac{1}{n}\right) + \tfrac{9}{2}\left(2 + \tfrac{3}{n} + \tfrac{1}{n^2}\right).`,
      },
      {
        type: 'text',
        text: String.raw`Untuk $n \to \infty$: $3 - 18 + 9 = -6$. Jadi $\int_{-2}^{1} (x^2 - 3)\,dx = -6$.`,
      },
    ],
  },
  {
    id: 'q-7-3',
    code: '7.3',
    materiId: 7,
    source: 'Kuis 7, 20 Nov 2026, No. 1',
    points: 40,
    prompt: [
      {
        type: 'text',
        text: 'Hitunglah integral berikut menggunakan definisi integral tentu dan mengambil titik sampel ujung kanan pada partisi yang seragam (Riemann kanan).',
      },
      {
        type: 'math',
        latex: String.raw`\int_{-2}^{1} (3x^2 + 2x - 1)\,dx`,
      },
    ],
    solution: [
      {
        type: 'text',
        text: String.raw`$\Delta x = \frac{3}{n}$, $x_i = -2 + \frac{3i}{n}$, dan`,
      },
      {
        type: 'math',
        latex: String.raw`f(x_i) = 3\left(4 - \tfrac{12i}{n} + \tfrac{9i^2}{n^2}\right) + 2\left(-2 + \tfrac{3i}{n}\right) - 1 = 7 - \frac{30i}{n} + \frac{27i^2}{n^2}.`,
      },
      {
        type: 'math',
        latex: String.raw`\sum_{i=1}^{n} f(x_i)\Delta x = 21 - \frac{90}{n^2}\cdot\frac{n(n+1)}{2} + \frac{81}{n^3}\cdot\frac{n(n+1)(2n+1)}{6} = 21 - 45\left(1 + \tfrac{1}{n}\right) + \tfrac{27}{2}\left(2 + \tfrac{3}{n} + \tfrac{1}{n^2}\right).`,
      },
      {
        type: 'text',
        text: String.raw`Untuk $n \to \infty$: $21 - 45 + 27 = 3$. Jadi integralnya bernilai $3$.`,
      },
    ],
  },
  {
    id: 'q-7-4',
    code: '7.4',
    materiId: 7,
    source: 'UAS Genap 20/21 No. 7A dan 7B',
    points: 5,
    prompt: [
      {
        type: 'text',
        text: 'Dengan menggunakan definisi integral tentu, hitunglah integrasi berikut.',
      },
      {
        type: 'parts',
        items: [
          {
            label: 'A:',
            blocks: [{ type: 'math', latex: String.raw`\int_0^2 4x^3\,dx` }],
          },
          {
            label: 'B:',
            blocks: [{ type: 'math', latex: String.raw`\int_0^4 2x^3\,dx` }],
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
                text: String.raw`$\Delta x = \frac{2}{n}$, $x_i = \frac{2i}{n}$, $f(x_i) = \frac{32i^3}{n^3}$.`,
              },
              {
                type: 'math',
                latex: String.raw`\sum_{i=1}^{n} f(x_i)\Delta x = \frac{64}{n^4}\left[\frac{n(n+1)}{2}\right]^2 = 16\left(1 + \frac{1}{n}\right)^2 \to 16.`,
              },
            ],
          },
          {
            label: 'B:',
            blocks: [
              {
                type: 'text',
                text: String.raw`$\Delta x = \frac{4}{n}$, $x_i = \frac{4i}{n}$, $f(x_i) = \frac{128i^3}{n^3}$.`,
              },
              {
                type: 'math',
                latex: String.raw`\sum_{i=1}^{n} f(x_i)\Delta x = \frac{512}{n^4}\left[\frac{n(n+1)}{2}\right]^2 = 128\left(1 + \frac{1}{n}\right)^2 \to 128.`,
              },
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // 8. Teorema Dasar Kalkulus dan sifat integral tentu
  // =========================================================================
  {
    id: 'q-8-1',
    code: '8.1',
    materiId: 8,
    source: 'Kuis 8, 15 Nov 2024, No. 3',
    points: 35,
    prompt: [
      { type: 'text', text: 'Hitung integral berikut.' },
      {
        type: 'math',
        latex: String.raw`\int_0^1 y^3(1 + y^4)^3\,dy`,
      },
    ],
    solution: [
      {
        type: 'text',
        text: String.raw`Misalkan $u = 1 + y^4$, $du = 4y^3\,dy$; batas $y = 0 \to u = 1$, $y = 1 \to u = 2$:`,
      },
      {
        type: 'math',
        latex: String.raw`\int_1^2 \frac{1}{4}u^3\,du = \left[\frac{u^4}{16}\right]_1^2 = \frac{16 - 1}{16} = \frac{15}{16}.`,
      },
    ],
  },
  {
    id: 'q-8-2',
    code: '8.2',
    materiId: 8,
    source: 'Kuis 7, 14 Nov 2025, No. 2',
    points: 25,
    prompt: [
      { type: 'text', text: 'Tentukan nilai dari' },
      {
        type: 'math',
        latex: String.raw`\int_1^{e^2} \frac{(\ln x)^2}{x}\,dx.`,
      },
    ],
    solution: [
      {
        type: 'text',
        text: String.raw`Misalkan $u = \ln x$, $du = \frac{dx}{x}$; batas $x = 1 \to u = 0$, $x = e^2 \to u = 2$:`,
      },
      {
        type: 'math',
        latex: String.raw`\int_0^2 u^2\,du = \left[\frac{u^3}{3}\right]_0^2 = \frac{8}{3}.`,
      },
    ],
  },
  {
    id: 'q-8-3',
    code: '8.3',
    materiId: 8,
    source: 'Kuis 7, 14 Nov 2025, No. 3',
    points: 40,
    prompt: [
      {
        type: 'text',
        text: String.raw`Hitung $\int_{-2}^{2} f(x)\,dx$ jika diketahui`,
      },
      {
        type: 'math',
        latex: String.raw`f(x) = \begin{cases} (x + 2)e^{x+2}, & x \le 0, \\[4pt] \dfrac{1}{\sqrt{16 - x^2}}, & x > 0. \end{cases}`,
      },
    ],
    solution: [
      {
        type: 'text',
        text: String.raw`Pecah di $x = 0$: $\int_{-2}^{2} f = \int_{-2}^{0} (x + 2)e^{x+2}\,dx + \int_{0}^{2} \frac{dx}{\sqrt{16 - x^2}}$.`,
      },
      {
        type: 'text',
        text: String.raw`Kiri: dengan $p = x + 2$ (batas $0$ sampai $2$) lalu parsial $u = p$, $dv = e^p\,dp$:`,
      },
      {
        type: 'math',
        latex: String.raw`\int_0^2 p e^p\,dp = \left[p e^p - e^p\right]_0^2 = (2e^2 - e^2) - (0 - 1) = e^2 + 1.`,
      },
      {
        type: 'text',
        text: String.raw`Kanan: dari tabel (atau $x = 4\sin t$),`,
      },
      {
        type: 'math',
        latex: String.raw`\int_0^2 \frac{dx}{\sqrt{16 - x^2}} = \left[\arcsin\frac{x}{4}\right]_0^2 = \arcsin\frac{1}{2} = \frac{\pi}{6}.`,
      },
      {
        type: 'text',
        text: String.raw`Jadi $\int_{-2}^{2} f(x)\,dx = e^2 + 1 + \frac{\pi}{6}$.`,
      },
    ],
  },
  {
    id: 'q-8-4',
    code: '8.4',
    materiId: 8,
    source: 'Kuis 7, 20 Nov 2026, No. 2',
    points: 30,
    prompt: [
      {
        type: 'text',
        text: 'Evaluasi integral tentu berikut berdasarkan Teorema Dasar Kalkulus 2. Anda dapat menggunakan teknik integral yang sudah dipelajari sebelumnya.',
      },
      {
        type: 'math',
        latex: String.raw`\int_0^{\sqrt{3}} \frac{x^3}{\sqrt{1 + x^2}}\,dx`,
      },
    ],
    solution: [
      {
        type: 'text',
        text: String.raw`Misalkan $u = 1 + x^2$, $du = 2x\,dx$, dan $x^2 = u - 1$; batas $0 \to 1$, $\sqrt{3} \to 4$:`,
      },
      {
        type: 'math',
        latex: String.raw`\int_0^{\sqrt{3}} \frac{x^2 \cdot x\,dx}{\sqrt{1 + x^2}} = \frac{1}{2}\int_1^4 \frac{u - 1}{\sqrt{u}}\,du = \frac{1}{2}\left[\frac{2}{3}u^{3/2} - 2u^{1/2}\right]_1^4 = \frac{1}{2}\left[\left(\frac{16}{3} - 4\right) - \left(\frac{2}{3} - 2\right)\right] = \frac{4}{3}.`,
      },
    ],
  },
  {
    id: 'q-8-5',
    code: '8.5',
    materiId: 8,
    source: 'Kuis 8, 15 Nov 2024, No. 2',
    points: 30,
    prompt: [
      { type: 'text', text: 'Hitung integral berikut.' },
      {
        type: 'math',
        latex: String.raw`\int_{-4}^{4} \left(|x| + 2^2\right) dx`,
      },
    ],
    solution: [
      { type: 'text', text: '$|x| + 4$ fungsi genap, jadi' },
      {
        type: 'math',
        latex: String.raw`\int_{-4}^{4} (|x| + 4)\,dx = 2\int_0^4 (x + 4)\,dx = 2\left[\frac{x^2}{2} + 4x\right]_0^4 = 2(8 + 16) = 48.`,
      },
    ],
  },
  {
    id: 'q-8-6',
    code: '8.6',
    materiId: 8,
    source: 'UAS Gasal 22/23 No. 5, disesuaikan',
    points: 20,
    prompt: [
      { type: 'text', text: 'Didefinisikan' },
      {
        type: 'math',
        latex: String.raw`f(x) = \frac{\sin x + |x|\sin^2 x\cos^2 x}{|x|}, \qquad x \neq 0.`,
      },
      {
        type: 'parts',
        items: [
          {
            label: '(a)',
            blocks: [
              {
                type: 'text',
                text: String.raw`(15 poin) Hitunglah $\int_{-\pi}^{\pi} f(x)\,dx$. Petunjuk: ingat kembali fungsi genap dan fungsi ganjil.`,
              },
            ],
          },
          {
            label: '(b)',
            blocks: [
              {
                type: 'text',
                text: String.raw`(5 poin) Jelaskan apakah nilai integral pada (a) menyatakan luas daerah yang dibatasi kurva $f$ dan sumbu $x$ pada interval $(-\pi, \pi)$. Jika tidak, apa yang dinyatakan oleh nilai integral tersebut? Petunjuk: ingat kembali definisi integral tentu.`,
              },
            ],
          },
        ],
      },
    ],
    solution: [
      {
        type: 'text',
        text: String.raw`Untuk $x \neq 0$, $f(x) = \frac{\sin x}{|x|} + \sin^2 x\cos^2 x$.`,
      },
      {
        type: 'parts',
        items: [
          {
            label: '(a)',
            blocks: [
              {
                type: 'text',
                text: String.raw`$\frac{\sin x}{|x|}$ fungsi ganjil (pembilang ganjil, penyebut genap), jadi integralnya pada $[-\pi, \pi]$ nol. Suku kedua genap, dan $\sin^2 x\cos^2 x = \frac{1}{4}\sin^2 2x = \frac{1 - \cos 4x}{8}$:`,
              },
              {
                type: 'math',
                latex: String.raw`\int_{-\pi}^{\pi} f(x)\,dx = 0 + \int_{-\pi}^{\pi} \frac{1 - \cos 4x}{8}\,dx = \frac{2\pi}{8} = \frac{\pi}{4}.`,
              },
            ],
          },
          {
            label: '(b)',
            blocks: [
              {
                type: 'text',
                text: String.raw`Tidak. Di dekat $0$ dari kiri, $\frac{\sin x}{|x|} \to -1$ sedangkan $\sin^2 x\cos^2 x \le \frac{1}{4}$, jadi $f$ bernilai negatif di sebagian interval. Integral tentu menghitung luas bertanda: luas di atas sumbu $x$ dikurangi luas di bawah sumbu $x$. Luas sebenarnya adalah $\int_{-\pi}^{\pi} |f(x)|\,dx$, yang lebih besar dari $\frac{\pi}{4}$.`,
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'q-8-7',
    code: '8.7',
    materiId: 8,
    source: 'UAS Genap 23/24 No. 4',
    points: 25,
    prompt: [
      {
        type: 'text',
        text: 'Tentukanlah nilai $a$ yang memenuhi persamaan di bawah ini jika diketahui $a$ adalah suatu bilangan riil positif.',
      },
      {
        type: 'math',
        latex: String.raw`\int_{-a}^{a} \sqrt{a^2 - x^2}\,dx + \int_{-a}^{a} \sin(x)\ln(x^2 + 1)\,dx = 1`,
      },
      {
        type: 'text',
        text: 'Petunjuk: ingat kembali materi mengenai fungsi genap dan fungsi ganjil.',
        muted: true,
      },
    ],
    solution: [
      {
        type: 'text',
        text: String.raw`Integral pertama adalah luas setengah lingkaran berjari-jari $a$, yaitu $\frac{\pi a^2}{2}$ (atau hitung dengan $x = a\sin t$). Integran kedua ganjil karena $\sin(-x) = -\sin x$ dan $\ln(x^2 + 1)$ genap, jadi integralnya nol.`,
      },
      {
        type: 'math',
        latex: String.raw`\frac{\pi a^2}{2} + 0 = 1 \Rightarrow a^2 = \frac{2}{\pi} \Rightarrow a = \sqrt{\frac{2}{\pi}} \quad (a > 0).`,
      },
    ],
  },
  {
    id: 'q-8-8',
    code: '8.8',
    materiId: 8,
    source: 'UAS Gasal 25/26 No. 7, bonus, disesuaikan',
    points: 5,
    prompt: [
      { type: 'text', text: 'Hitung integral tentu berikut.' },
      {
        type: 'math',
        latex: String.raw`\int_{-\pi}^{\pi} \left(5 + \sin x + \sin^3 x + \sin^5 x + \sin^7 x + \cdots + \sin^{99} x\right) dx`,
      },
    ],
    solution: [
      {
        type: 'text',
        text: String.raw`Setiap $\sin^k x$ dengan $k$ ganjil adalah fungsi ganjil, sehingga integralnya pada $[-\pi, \pi]$ nol. Yang tersisa hanya konstanta:`,
      },
      {
        type: 'math',
        latex: String.raw`\int_{-\pi}^{\pi} 5\,dx = 10\pi.`,
      },
    ],
  },

  // =========================================================================
  // 9. Nilai rata-rata dan TNR untuk integral
  // =========================================================================
  {
    id: 'q-9-1',
    code: '9.1',
    materiId: 9,
    source: 'UAS Gasal 25/26 No. 2, disesuaikan',
    points: 20,
    prompt: [
      {
        type: 'text',
        text: 'Diketahui fungsi $f(x) = x^2 + 2$ terdefinisi pada interval $[1, 4]$, dan terdapat sebuah persegi panjang dengan panjang alas berimpit pada interval tersebut di sumbu $x$. Panjang persegi panjang ($p$) terletak di sepanjang sumbu $x$ dan lebarnya ($l$) adalah tingginya. Jika luas persegi panjang tersebut sama dengan luas area di bawah kurva $f(x)$, tentukan:',
      },
      {
        type: 'parts',
        items: [
          {
            label: '(a)',
            blocks: [
              {
                type: 'text',
                text: String.raw`(8 poin) nilai $\int_1^4 f(x)\,dx$ menggunakan definisi integral tentu (integral Riemann);`,
              },
            ],
          },
          {
            label: '(b)',
            blocks: [
              {
                type: 'text',
                text: '(4 poin) panjang ($p$) dan lebar ($l$) persegi panjang tersebut;',
              },
            ],
          },
          {
            label: '(c)',
            blocks: [
              {
                type: 'text',
                text: '(4 poin) nilai $x$ ketika tinggi kurva $f(x)$ sama dengan lebar ($l$) persegi panjang, yaitu $f(x) = l$;',
              },
            ],
          },
          {
            label: '(d)',
            blocks: [
              {
                type: 'text',
                text: '(4 poin) kaitan jawaban (b) sampai (c) dengan teorema nilai rata-rata untuk integral.',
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
                text: String.raw`$\Delta x = \frac{3}{n}$, $x_i = 1 + \frac{3i}{n}$, $f(x_i) = 3 + \frac{6i}{n} + \frac{9i^2}{n^2}$.`,
              },
              {
                type: 'math',
                latex: String.raw`\sum_{i=1}^{n} f(x_i)\Delta x = 9 + \frac{18}{n^2}\cdot\frac{n(n+1)}{2} + \frac{27}{n^3}\cdot\frac{n(n+1)(2n+1)}{6} \to 9 + 9 + 9 = 27.`,
              },
            ],
          },
          {
            label: '(b)',
            blocks: [
              {
                type: 'text',
                text: '$p = 4 - 1 = 3$. Luas persegi panjang sama dengan luas di bawah kurva: $3l = 27$, jadi $l = 9$.',
              },
            ],
          },
          {
            label: '(c)',
            blocks: [
              {
                type: 'text',
                text: String.raw`$x^2 + 2 = 9 \Rightarrow x = \pm\sqrt{7}$. Yang berada di $[1, 4]$ adalah $x = \sqrt{7}$.`,
              },
            ],
          },
          {
            label: '(d)',
            blocks: [
              {
                type: 'text',
                text: String.raw`Lebar $l = \frac{1}{4 - 1}\int_1^4 f(x)\,dx = 9$ adalah nilai rata-rata $f$ pada $[1, 4]$. TNR untuk integral menjamin ada $c \in [1, 4]$ dengan $f(c)$ sama dengan nilai rata-rata itu; titik tersebut adalah $c = \sqrt{7}$ dari bagian (c).`,
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'q-9-2',
    code: '9.2',
    materiId: 9,
    source: 'Kuis 8, 21 Nov 2025, No. 1',
    points: 25,
    prompt: [
      {
        type: 'text',
        text: 'Tentukan nilai $c$ pada interval $[0, 2]$ yang memenuhi teorema nilai rata-rata untuk integral pada fungsi berikut.',
      },
      {
        type: 'math',
        latex: String.raw`f(x) = x^3 - 3x^2 + 2x`,
      },
    ],
    solution: [
      {
        type: 'math',
        latex: String.raw`f_{\text{rata}} = \frac{1}{2}\int_0^2 (x^3 - 3x^2 + 2x)\,dx = \frac{1}{2}\left[\frac{x^4}{4} - x^3 + x^2\right]_0^2 = \frac{1}{2}(4 - 8 + 4) = 0.`,
      },
      {
        type: 'text',
        text: '$f(c) = c(c - 1)(c - 2) = 0$, jadi $c = 0$, $c = 1$, atau $c = 2$, dan ketiganya berada di $[0, 2]$.',
      },
    ],
  },
  {
    id: 'q-9-3',
    code: '9.3',
    materiId: 9,
    source: 'Kuis 7, 20 Nov 2026, No. 3',
    points: 30,
    prompt: [
      {
        type: 'text',
        text: 'Diberikan fungsi $f(x) = 3x^2 - 2x$ yang kontinu pada interval $[1, 3]$.',
      },
      {
        type: 'parts',
        items: [
          {
            label: '(a)',
            blocks: [{ type: 'text', text: 'Tentukan nilai rata-rata $f$ pada interval tersebut.' }],
          },
          {
            label: '(b)',
            blocks: [
              {
                type: 'text',
                text: 'Tentukan nilai $c$ yang memenuhi teorema nilai rata-rata untuk integral.',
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
                text: String.raw`$f_{\text{rata}} = \frac{1}{2}\int_1^3 (3x^2 - 2x)\,dx = \frac{1}{2}\left[x^3 - x^2\right]_1^3 = \frac{1}{2}(18 - 0) = 9$.`,
              },
            ],
          },
          {
            label: '(b)',
            blocks: [
              {
                type: 'text',
                text: String.raw`$3c^2 - 2c = 9 \Rightarrow 3c^2 - 2c - 9 = 0 \Rightarrow c = \frac{1 \pm 2\sqrt{7}}{3}$. Hanya $c = \frac{1 + 2\sqrt{7}}{3} \approx 2{,}10$ yang berada di $[1, 3]$.`,
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'q-9-4',
    code: '9.4',
    materiId: 9,
    source: 'UAS Genap 20/21 No. 8A dan 8B',
    points: 5,
    prompt: [
      {
        type: 'text',
        text: 'Tentukan semua nilai $c$ yang memenuhi teorema nilai rata-rata untuk integral fungsi berikut pada interval $[0, 3]$.',
      },
      {
        type: 'parts',
        items: [
          {
            label: 'A:',
            blocks: [{ type: 'text', text: '$f(x) = x^2 - 6x + 9$' }],
          },
          {
            label: 'B:',
            blocks: [{ type: 'text', text: '$f(x) = x^2 - 6x + 7$' }],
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
                text: String.raw`$f(x) = (x - 3)^2$. $f_{\text{rata}} = \frac{1}{3}\int_0^3 (x - 3)^2\,dx = \frac{1}{3}\cdot 9 = 3$. Dari $(c - 3)^2 = 3$: $c = 3 \pm \sqrt{3}$; yang di $[0, 3]$ adalah $c = 3 - \sqrt{3}$.`,
              },
            ],
          },
          {
            label: 'B:',
            blocks: [
              {
                type: 'text',
                text: String.raw`$f(x) = (x - 3)^2 - 2$. $f_{\text{rata}} = 3 - 2 = 1$. Dari $(c - 3)^2 - 2 = 1$: $c = 3 - \sqrt{3}$ (akar lainnya di luar interval).`,
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'q-9-5',
    code: '9.5',
    materiId: 9,
    source: 'UAS Gasal 23/24 No. 5',
    points: 15,
    prompt: [
      {
        type: 'text',
        text: 'Tentukanlah nilai rata-rata dari fungsi berikut pada interval $[-1, 1]$.',
      },
      {
        type: 'math',
        latex: String.raw`f(x) = x^2\sin(2x) + \frac{x^2 + 2x + 4}{x^2 + 2x + 2}`,
      },
      {
        type: 'text',
        text: 'Petunjuk: ingat kembali sifat fungsi ganjil dan fungsi genap.',
        muted: true,
      },
    ],
    solution: [
      {
        type: 'text',
        text: String.raw`$x^2\sin 2x$ fungsi ganjil, jadi integralnya pada $[-1, 1]$ nol. Untuk suku kedua, $\frac{x^2 + 2x + 4}{x^2 + 2x + 2} = 1 + \frac{2}{(x + 1)^2 + 1}$:`,
      },
      {
        type: 'math',
        latex: String.raw`\int_{-1}^{1} \left(1 + \frac{2}{(x + 1)^2 + 1}\right) dx = 2 + 2\left[\arctan(x + 1)\right]_{-1}^{1} = 2 + 2\arctan 2.`,
      },
      {
        type: 'math',
        latex: String.raw`f_{\text{rata}} = \frac{1}{2}\left(0 + 2 + 2\arctan 2\right) = 1 + \arctan 2.`,
      },
    ],
  },
  {
    id: 'q-9-6',
    code: '9.6',
    materiId: 9,
    source: 'UAS Genap 23/24 No. 5',
    points: 20,
    prompt: [
      {
        type: 'text',
        text: String.raw`Tentukanlah nilai rata-rata fungsi berikut pada interval $[0, \pi/6]$.`,
      },
      {
        type: 'math',
        latex: String.raw`f(x) = \pi\sin^{2/3}(3x)\cos^5(3x)`,
      },
    ],
    solution: [
      {
        type: 'math',
        latex: String.raw`f_{\text{rata}} = \frac{1}{\pi/6}\int_0^{\pi/6} \pi\sin^{2/3}(3x)\cos^5(3x)\,dx = 6\int_0^{\pi/6} \sin^{2/3}(3x)\cos^4(3x)\cos(3x)\,dx.`,
      },
      {
        type: 'text',
        text: String.raw`Dengan $u = \sin 3x$, $du = 3\cos 3x\,dx$, batas $0 \to 0$ dan $\frac{\pi}{6} \to 1$:`,
      },
      {
        type: 'math',
        latex: String.raw`6\cdot\frac{1}{3}\int_0^1 u^{2/3}(1 - u^2)^2\,du = 2\int_0^1 \left(u^{2/3} - 2u^{8/3} + u^{14/3}\right) du = 2\left(\frac{3}{5} - \frac{6}{11} + \frac{3}{17}\right) = 2\cdot\frac{216}{935} = \frac{432}{935}.`,
      },
    ],
  },
  {
    id: 'q-9-7',
    code: '9.7',
    materiId: 9,
    source: 'UAS Gasal 22/23 No. 4',
    points: 15,
    prompt: [
      {
        type: 'text',
        text: String.raw`Diberikan fungsi $f(x) = \sin(\ln x)$ yang kontinu pada interval $[a, b]$. Gunakanlah teorema nilai rata-rata pada integral untuk menentukan nilai rata-rata dari fungsi $f$.`,
      },
    ],
    solution: [
      {
        type: 'text',
        text: String.raw`Hitung $\int \sin(\ln x)\,dx$ dengan parsial dua kali ($u = \sin(\ln x)$ lalu $u = \cos(\ln x)$, keduanya dengan $dv = dx$):`,
      },
      {
        type: 'math',
        latex: String.raw`I = x\sin(\ln x) - \int \cos(\ln x)\,dx = x\sin(\ln x) - x\cos(\ln x) - I \Rightarrow I = \frac{x}{2}\bigl(\sin(\ln x) - \cos(\ln x)\bigr) + C.`,
      },
      {
        type: 'text',
        text: String.raw`Dengan $0 < a < b$ (agar $\ln x$ terdefinisi),`,
      },
      {
        type: 'math',
        latex: String.raw`f_{\text{rata}} = \frac{1}{b - a}\left[\frac{x}{2}\bigl(\sin(\ln x) - \cos(\ln x)\bigr)\right]_a^b = \frac{b\bigl(\sin\ln b - \cos\ln b\bigr) - a\bigl(\sin\ln a - \cos\ln a\bigr)}{2(b - a)}.`,
      },
      {
        type: 'text',
        text: String.raw`Karena $f$ kontinu di $[a, b]$, TNR untuk integral menjamin ada $c \in [a, b]$ dengan $\sin(\ln c) = f_{\text{rata}}$.`,
      },
    ],
  },
  {
    id: 'q-9-8',
    code: '9.8',
    materiId: 9,
    source: 'Kuis 9, 22 Nov 2024, No. 1',
    points: 35,
    prompt: [
      {
        type: 'text',
        text: 'Tentukan nilai rata-rata fungsi berikut pada interval $[1, 2]$.',
      },
      {
        type: 'math',
        latex: String.raw`f(t) = 2t\,e^{-t}`,
      },
    ],
    solution: [
      {
        type: 'math',
        latex: String.raw`f_{\text{rata}} = \frac{1}{2 - 1}\int_1^2 2t e^{-t}\,dt.`,
      },
      {
        type: 'text',
        text: String.raw`Parsial dengan $u = t$, $dv = e^{-t}\,dt$: $\int t e^{-t}\,dt = -t e^{-t} - e^{-t} = -(t + 1)e^{-t}$.`,
      },
      {
        type: 'math',
        latex: String.raw`f_{\text{rata}} = 2\left[-(t + 1)e^{-t}\right]_1^2 = 2\left(-3e^{-2} + 2e^{-1}\right) = \frac{4e - 6}{e^2}.`,
      },
    ],
  },
  {
    id: 'q-9-9',
    code: '9.9',
    materiId: 9,
    source: 'Kuis 9, 22 Nov 2024, No. 2',
    points: 35,
    prompt: [
      {
        type: 'text',
        text: 'Tentukan nilai $c$ di dalam interval $[0, 4]$ yang memenuhi teorema nilai rata-rata pada integral untuk fungsi berikut.',
      },
      {
        type: 'math',
        latex: String.raw`f(x) = \frac{6x}{\sqrt{x^2 + 9}}`,
      },
    ],
    solution: [
      {
        type: 'text',
        text: 'Dengan $u = x^2 + 9$ (batas $9$ sampai $25$):',
      },
      {
        type: 'math',
        latex: String.raw`f_{\text{rata}} = \frac{1}{4}\int_0^4 \frac{6x}{\sqrt{x^2 + 9}}\,dx = \frac{3}{4}\int_9^{25} u^{-1/2}\,du = \frac{3}{4}\cdot 2(5 - 3) = 3.`,
      },
      {
        type: 'text',
        text: String.raw`$\frac{6c}{\sqrt{c^2 + 9}} = 3 \Rightarrow 2c = \sqrt{c^2 + 9} \Rightarrow 3c^2 = 9 \Rightarrow c = \pm\sqrt{3}$. Yang berada di $[0, 4]$ adalah $c = \sqrt{3}$.`,
      },
    ],
  },

  // =========================================================================
  // 10. Integral tak wajar
  // =========================================================================
  {
    id: 'q-10-1',
    code: '10.1',
    materiId: 10,
    source: 'UAS Gasal 23/24 No. 3a',
    points: 10,
    prompt: [
      { type: 'text', text: 'Hitunglah' },
      {
        type: 'math',
        latex: String.raw`\int_1^{\infty} \frac{-2}{x\left(\ln(x^2) + 1\right)^2}\,dx.`,
      },
    ],
    solution: [
      {
        type: 'text',
        text: String.raw`$\ln(x^2) + 1 = 2\ln x + 1$. Misalkan $u = 2\ln x + 1$, $du = \frac{2}{x}\,dx$, sehingga antiturunannya $\int \frac{-2\,dx}{x(2\ln x + 1)^2} = -\int \frac{du}{u^2} = \frac{1}{2\ln x + 1}$.`,
      },
      {
        type: 'math',
        latex: String.raw`\int_1^{\infty} = \lim_{b\to\infty}\left[\frac{1}{2\ln x + 1}\right]_1^b = \lim_{b\to\infty}\frac{1}{2\ln b + 1} - 1 = 0 - 1 = -1.`,
      },
      { type: 'text', text: 'Integral konvergen ke $-1$.' },
    ],
  },
  {
    id: 'q-10-2',
    code: '10.2',
    materiId: 10,
    source: 'UAS Gasal 23/24 No. 3b',
    points: 10,
    prompt: [
      { type: 'text', text: 'Hitunglah' },
      {
        type: 'math',
        latex: String.raw`\int_0^1 \frac{2x}{\sqrt{4 - (x^2 - 2)^2}}\,dx.`,
      },
    ],
    solution: [
      {
        type: 'text',
        text: String.raw`Di $x = 0$ penyebutnya $\sqrt{4 - 4} = 0$, jadi ini integral tak wajar di batas bawah. Misalkan $u = x^2 - 2$, $du = 2x\,dx$, batas $x = 0 \to u = -2$, $x = 1 \to u = -1$:`,
      },
      {
        type: 'math',
        latex: String.raw`\int_{-2}^{-1} \frac{du}{\sqrt{4 - u^2}} = \lim_{s\to -2^+}\left[\arcsin\frac{u}{2}\right]_s^{-1} = \arcsin\left(-\tfrac{1}{2}\right) - \arcsin(-1) = -\frac{\pi}{6} + \frac{\pi}{2} = \frac{\pi}{3}.`,
      },
    ],
  },
  {
    id: 'q-10-3',
    code: '10.3',
    materiId: 10,
    source: 'UAS Genap 23/24 No. 3',
    points: 20,
    prompt: [
      {
        type: 'text',
        text: 'Tentukanlah apakah integral berikut konvergen atau divergen. Bila konvergen, tentukanlah nilainya.',
      },
      {
        type: 'parts',
        items: [
          {
            label: '(a)',
            blocks: [
              {
                type: 'text',
                text: String.raw`(7 poin) $\displaystyle \int_{\ln 2}^{\infty} \frac{e^x}{(2e^x - 3)^3}\,dx$`,
              },
            ],
          },
          {
            label: '(b)',
            blocks: [
              {
                type: 'text',
                text: String.raw`(7 poin) $\displaystyle \int_0^{\pi/4} \frac{\sec^2 x}{\sqrt{1 - \tan^2 x}}\,dx$`,
              },
            ],
          },
          {
            label: '(c)',
            blocks: [
              {
                type: 'text',
                text: String.raw`(6 poin) $\displaystyle \int_0^3 \frac{2x + 1}{x^2 + x - 6}\,dx$`,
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
                text: String.raw`Misalkan $u = 2e^x - 3$, $du = 2e^x\,dx$; $x = \ln 2 \to u = 1$, $x \to \infty \Rightarrow u \to \infty$:`,
              },
              {
                type: 'math',
                latex: String.raw`\frac{1}{2}\int_1^{\infty} u^{-3}\,du = \frac{1}{2}\lim_{b\to\infty}\left[-\frac{1}{2u^2}\right]_1^b = \frac{1}{2}\cdot\frac{1}{2} = \frac{1}{4}. \quad \text{Konvergen.}`,
              },
            ],
          },
          {
            label: '(b)',
            blocks: [
              {
                type: 'text',
                text: String.raw`Di $x = \frac{\pi}{4}$, $\tan^2 x = 1$ sehingga penyebut nol. Dengan $u = \tan x$, $du = \sec^2 x\,dx$ (batas $0$ sampai $1$):`,
              },
              {
                type: 'math',
                latex: String.raw`\lim_{b\to 1^-}\int_0^b \frac{du}{\sqrt{1 - u^2}} = \lim_{b\to 1^-}\arcsin b = \frac{\pi}{2}. \quad \text{Konvergen.}`,
              },
            ],
          },
          {
            label: '(c)',
            blocks: [
              {
                type: 'text',
                text: String.raw`$x^2 + x - 6 = (x + 3)(x - 2)$ bernilai nol di $x = 2 \in [0, 3]$. Antiturunannya $\ln|x^2 + x - 6|$ (karena pembilang adalah turunan penyebut). Pada bagian $[0, 2]$:`,
              },
              {
                type: 'math',
                latex: String.raw`\lim_{b\to 2^-}\left[\ln|x^2 + x - 6|\right]_0^b = \lim_{b\to 2^-}\ln|b^2 + b - 6| - \ln 6 = -\infty.`,
              },
              {
                type: 'text',
                text: 'Satu bagian sudah divergen, jadi integralnya divergen.',
              },
            ],
          },
        ],
      },
    ],
  },
];
