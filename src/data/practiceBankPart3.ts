import type { PracticeQuestion } from '../types/practice';

/**
 * Materi 11–15 (27 soal verbatim dari Bank Soal UAS Kalkulus 1 · ALz)
 */
export const PRACTICE_QUESTIONS_PART_3: PracticeQuestion[] = [
  // =========================================================================
  // 11. Luas daerah bidang
  // =========================================================================
  {
    id: 'q-11-1',
    code: '11.1',
    materiId: 11,
    source: 'UAS Genap 20/21 No. 9A dan 9B',
    points: 10,
    prompt: [
      {
        type: 'text',
        text: 'Tentukan luas daerah tertutup yang dibatasi oleh kurva berikut.',
      },
      {
        type: 'parts',
        items: [
          {
            label: 'A:',
            blocks: [{ type: 'text', text: '$y = x^2 - 2x$ dan $y = -x^2$' }],
          },
          {
            label: 'B:',
            blocks: [{ type: 'text', text: '$y = x^2$ dan $y = 2x - x^2$' }],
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
                text: String.raw`Titik potong: $x^2 - 2x = -x^2 \Rightarrow 2x(x - 1) = 0 \Rightarrow x = 0, 1$. Pada $[0, 1]$, $-x^2 \ge x^2 - 2x$:`,
              },
              {
                type: 'math',
                latex: String.raw`L = \int_0^1 \bigl(-x^2 - (x^2 - 2x)\bigr)\,dx = \int_0^1 (2x - 2x^2)\,dx = 1 - \frac{2}{3} = \frac{1}{3}.`,
              },
            ],
          },
          {
            label: 'B:',
            blocks: [
              {
                type: 'text',
                text: String.raw`Titik potong: $x^2 = 2x - x^2 \Rightarrow x = 0, 1$. Pada $[0, 1]$, $2x - x^2 \ge x^2$:`,
              },
              {
                type: 'math',
                latex: String.raw`L = \int_0^1 (2x - 2x^2)\,dx = \frac{1}{3}.`,
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'q-11-2',
    code: '11.2',
    materiId: 11,
    source: 'Kuis 8, 21 Nov 2025, No. 2',
    points: 35,
    prompt: [
      {
        type: 'text',
        text: String.raw`Hitunglah luas daerah yang dibatasi oleh kurva $f(x) = (2x - 4)\,e^{x^2 - 4x}$ dan sumbu $x$ pada interval $[1, 4]$.`,
      },
      {
        type: 'parts',
        items: [
          {
            label: '(a)',
            blocks: [
              {
                type: 'text',
                text: 'Tentukan pada interval mana fungsi $f(x)$ bernilai positif dan pada interval mana bernilai negatif.',
              },
            ],
          },
          {
            label: '(b)',
            blocks: [
              {
                type: 'text',
                text: 'Berdasarkan jawaban (a), hitung luas daerah yang dibatasi oleh grafik fungsi tersebut dan sumbu $x$.',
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
                text: '$e^{x^2 - 4x} > 0$, jadi tanda $f$ ditentukan oleh $2x - 4$: negatif pada $[1, 2)$, nol di $x = 2$, positif pada $(2, 4]$. (Cek: $f(1) = -2e^{-3} < 0$, $f(3) = 2e^{-3} > 0$.)',
              },
            ],
          },
          {
            label: '(b)',
            blocks: [
              {
                type: 'text',
                text: 'Dengan $u = x^2 - 4x$, $du = (2x - 4)\,dx$, antiturunannya $e^{x^2 - 4x}$. Bagian negatif dikali $-1$:',
              },
              {
                type: 'math',
                latex: String.raw`L = -\left[e^{x^2 - 4x}\right]_1^2 + \left[e^{x^2 - 4x}\right]_2^4 = -(e^{-4} - e^{-3}) + (e^0 - e^{-4}) = 1 + e^{-3} - 2e^{-4}.`,
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'q-11-3',
    code: '11.3',
    materiId: 11,
    source: 'Kuis 8, 27 Nov 2026, No. 1',
    points: 30,
    prompt: [
      {
        type: 'text',
        text: String.raw`Daerah $R$ dibatasi oleh kurva $f(x) = \frac{\pi}{2}x$ dan $g(x) = \arcsin(x)$ dalam interval $0 \le x \le 1$, di mana $f(x) > g(x)$ di sepanjang interval tersebut. Hitunglah luas daerah $R$.`,
      },
    ],
    solution: [
      {
        type: 'math',
        latex: String.raw`L = \int_0^1 \left(\frac{\pi}{2}x - \arcsin x\right) dx = \frac{\pi}{4} - \int_0^1 \arcsin x\,dx.`,
      },
      {
        type: 'text',
        text: String.raw`Parsial ($u = \arcsin x$, $dv = dx$): $\int \arcsin x\,dx = x\arcsin x + \sqrt{1 - x^2}$, sehingga $\int_0^1 \arcsin x\,dx = \frac{\pi}{2} - 1$.`,
      },
      {
        type: 'math',
        latex: String.raw`L = \frac{\pi}{4} - \frac{\pi}{2} + 1 = 1 - \frac{\pi}{4}.`,
      },
    ],
  },
  {
    id: 'q-11-4',
    code: '11.4',
    materiId: 11,
    source: 'Kuis 8, 27 Nov 2026, No. 2',
    points: 40,
    prompt: [
      {
        type: 'text',
        text: String.raw`Diberikan kurva $y = 3\sin x + 4\cos x$ dan sumbu $x$ pada interval $[0, 2\pi]$. Hitunglah total luas daerah yang dibatasi oleh kurva dan sumbu $x$ tersebut.`,
      },
    ],
    solution: [
      {
        type: 'text',
        text: String.raw`Titik nol: $3\sin x + 4\cos x = 0 \Rightarrow \tan x = -\frac{4}{3}$, yaitu $x_1 = \pi - \alpha$ dan $x_2 = 2\pi - \alpha$ dengan $\alpha = \arctan\frac{4}{3}$ (jadi $\sin\alpha = \frac{4}{5}$, $\cos\alpha = \frac{3}{5}$). Kurva positif pada $[0, x_1)$, negatif pada $(x_1, x_2)$, positif pada $(x_2, 2\pi]$.`,
      },
      {
        type: 'text',
        text: String.raw`Antiturunan: $F(x) = -3\cos x + 4\sin x$. Nilainya: $F(0) = F(2\pi) = -3$, $F(x_1) = 3\cdot\frac{3}{5} + 4\cdot\frac{4}{5} = 5$, $F(x_2) = -3\cdot\frac{3}{5} - 4\cdot\frac{4}{5} = -5$.`,
      },
      {
        type: 'math',
        latex: String.raw`L = \bigl[F(x_1) - F(0)\bigr] - \bigl[F(x_2) - F(x_1)\bigr] + \bigl[F(2\pi) - F(x_2)\bigr] = 8 + 10 + 2 = 20.`,
      },
      {
        type: 'text',
        text: String.raw`Cara cepat: $3\sin x + 4\cos x = 5\sin(x + \alpha)$, dan luas $|\sin|$ selama satu periode penuh adalah $4$, jadi $L = 5\cdot 4 = 20$.`,
      },
    ],
  },
  {
    id: 'q-11-5',
    code: '11.5',
    materiId: 11,
    source: 'UAS Gasal 25/26 No. 4',
    points: 15,
    prompt: [
      {
        type: 'text',
        text: String.raw`Hitunglah luas daerah di antara kurva $y = x\ln(x + 1)$, garis $x = 3$, dan sumbu $x$.`,
      },
    ],
    solution: [
      {
        type: 'text',
        text: String.raw`$y = x\ln(x + 1) = 0$ di $x = 0$ dan $y \ge 0$ pada $[0, 3]$, jadi $L = \int_0^3 x\ln(x + 1)\,dx$. Parsial dengan $u = \ln(x + 1)$, $dv = x\,dx$:`,
      },
      {
        type: 'math',
        latex: String.raw`\int x\ln(x + 1)\,dx = \frac{x^2}{2}\ln(x + 1) - \frac{1}{2}\int \frac{x^2}{x + 1}\,dx, \qquad \frac{x^2}{x + 1} = x - 1 + \frac{1}{x + 1}.`,
      },
      {
        type: 'math',
        latex: String.raw`L = \left[\frac{x^2}{2}\ln(x + 1) - \frac{1}{2}\left(\frac{x^2}{2} - x + \ln(x + 1)\right)\right]_0^3 = \frac{9}{2}\ln 4 - \frac{3}{4} - \frac{1}{2}\ln 4 = 8\ln 2 - \frac{3}{4}.`,
      },
    ],
  },
  {
    id: 'q-11-6',
    code: '11.6',
    materiId: 11,
    source: 'UAS Gasal 25/26 No. 3',
    points: 15,
    prompt: [
      {
        type: 'text',
        text: String.raw`Hitung luas daerah yang diapit oleh kurva $y = \frac{25}{4} - x^2$ dan $y = |2x| - 5$. (Pada gambar asli, kedua kurva berpotongan di dua titik pada sumbu $x$.)`,
      },
    ],
    solution: [
      {
        type: 'text',
        text: String.raw`Untuk $x \ge 0$: $\frac{25}{4} - x^2 = 2x - 5 \Rightarrow x^2 + 2x - \frac{45}{4} = 0 \Rightarrow x = \frac{5}{2}$. Kedua kurva simetris terhadap sumbu $y$, jadi titik potongnya $x = \pm\frac{5}{2}$ dan parabola berada di atas.`,
      },
      {
        type: 'math',
        latex: String.raw`L = 2\int_0^{5/2} \left(\frac{25}{4} - x^2 - 2x + 5\right) dx = 2\left[\frac{45x}{4} - \frac{x^3}{3} - x^2\right]_0^{5/2} = 2\left(\frac{225}{8} - \frac{125}{24} - \frac{25}{4}\right) = \frac{100}{3}.`,
      },
    ],
  },
  {
    id: 'q-11-7',
    code: '11.7',
    materiId: 11,
    source: 'UAS Gasal 22/23 No. 1',
    points: 20,
    prompt: [
      { type: 'text', text: 'Didefinisikan' },
      {
        type: 'math',
        latex: String.raw`f(x) = \frac{13}{(x^2 + 2x + 5)(x - 2)}.`,
      },
      {
        type: 'text',
        text: 'Misalkan $R$ adalah daerah yang berada di antara kurva $f$, $x = 0$, $x = 1$, dan sumbu $x$. Tentukanlah luas daerah $R$.',
      },
    ],
    solution: [
      {
        type: 'text',
        text: String.raw`Pada $[0, 1]$, $x - 2 < 0$ sehingga $f(x) < 0$; luasnya $L = -\int_0^1 f(x)\,dx$. Dekomposisi:`,
      },
      {
        type: 'math',
        latex: String.raw`\frac{13}{(x^2 + 2x + 5)(x - 2)} = \frac{A}{x - 2} + \frac{Bx + C}{x^2 + 2x + 5}, \qquad A = \frac{13}{13} = 1, \quad B = -1, \quad C = -4.`,
      },
      {
        type: 'text',
        text: String.raw`Tulis $x + 4 = \frac{1}{2}(2x + 2) + 3$ dan $x^2 + 2x + 5 = (x + 1)^2 + 4$:`,
      },
      {
        type: 'math',
        latex: String.raw`L = \int_0^1 \left(\frac{x + 4}{x^2 + 2x + 5} - \frac{1}{x - 2}\right) dx = \left[\frac{1}{2}\ln(x^2 + 2x + 5) + \frac{3}{2}\arctan\frac{x + 1}{2} - \ln|x - 2|\right]_0^1.`,
      },
      {
        type: 'math',
        latex: String.raw`L = \frac{1}{2}\ln\frac{8}{5} + \frac{3}{2}\left(\frac{\pi}{4} - \arctan\frac{1}{2}\right) + \ln 2 = \frac{1}{2}\ln\frac{32}{5} + \frac{3}{2}\arctan\frac{1}{3} \approx 1{,}411.`,
      },
      {
        type: 'text',
        text: String.raw`(Memakai $\frac{\pi}{4} - \arctan\frac{1}{2} = \arctan\frac{1}{3}$.)`,
        muted: true,
      },
    ],
  },
  {
    id: 'q-11-8',
    code: '11.8',
    materiId: 11,
    source: 'UAS Gasal 23/24 No. 1',
    points: 25,
    prompt: [
      { type: 'text', text: 'Area $K$ dibatasi oleh kurva-kurva berikut.' },
      {
        type: 'math',
        latex: String.raw`f(x) = (x + 1)e^{-x}, \qquad g(x) = x^4 - 2x^2, \qquad x = 0, \qquad x = 1`,
      },
      {
        type: 'text',
        text: String.raw`(Pada gambar asli, $K$ terletak di antara $f$ di atas dan $g$ di bawah pada $0 \le x \le 1$.)`,
        muted: true,
      },
      {
        type: 'parts',
        items: [
          {
            label: '(a)',
            blocks: [{ type: 'text', text: '(10 poin) Tentukan luas area $K$.' }],
          },
          {
            label: '(b)',
            blocks: [
              {
                type: 'text',
                text: '(15 poin) Tentukan volume benda hasil putaran area $K$ mengelilingi sumbu $y$ menggunakan metode shell.',
              },
            ],
          },
        ],
      },
    ],
    solution: [
      {
        type: 'text',
        text: String.raw`Pada $[0, 1]$, $f(x) > 0 \ge g(x)$, jadi $f$ di atas.`,
      },
      {
        type: 'parts',
        items: [
          {
            label: '(a)',
            blocks: [
              {
                type: 'text',
                text: String.raw`Parsial: $\int (x + 1)e^{-x}\,dx = -(x + 2)e^{-x}$.`,
              },
              {
                type: 'math',
                latex: String.raw`L = \left[-(x + 2)e^{-x}\right]_0^1 - \int_0^1 (x^4 - 2x^2)\,dx = \left(2 - \frac{3}{e}\right) - \left(\frac{1}{5} - \frac{2}{3}\right) = \frac{37}{15} - \frac{3}{e}.`,
              },
            ],
          },
          {
            label: '(b)',
            blocks: [
              {
                type: 'text',
                text: String.raw`Metode shell terhadap sumbu $y$: $V = 2\pi\int_0^1 x\bigl(f(x) - g(x)\bigr)\,dx$. Parsial dua kali memberi $\int (x^2 + x)e^{-x}\,dx = -(x^2 + 3x + 3)e^{-x}$.`,
              },
              {
                type: 'math',
                latex: String.raw`V = 2\pi\left(\left[-(x^2 + 3x + 3)e^{-x}\right]_0^1 + \int_0^1 (2x^3 - x^5)\,dx\right) = 2\pi\left(3 - \frac{7}{e} + \frac{1}{3}\right) = 2\pi\left(\frac{10}{3} - \frac{7}{e}\right).`,
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'q-11-9',
    code: '11.9',
    materiId: 11,
    source: 'UAS Genap 23/24 No. 1',
    points: 25,
    prompt: [
      { type: 'text', text: 'Definisikan $A$ adalah suatu daerah yang dibatasi oleh' },
      {
        type: 'math',
        latex: String.raw`y = x\sqrt{x + 1}, \qquad y = 5x, \qquad y = 1.`,
      },
      {
        type: 'text',
        text: String.raw`(Pada gambar asli, $M$ adalah titik potong $y = 5x$ dengan $y = 1$, $N$ adalah titik potong $y = x\sqrt{x + 1}$ dengan $y = 1$, dan $A$ adalah daerah di kuadran I di antara kedua kurva, di bawah $y = 1$.)`,
        muted: true,
      },
      {
        type: 'parts',
        items: [
          {
            label: '(a)',
            blocks: [{ type: 'text', text: '(3 poin) Tentukan koordinat titik $M$ dan $N$.' }],
          },
          {
            label: '(b)',
            blocks: [{ type: 'text', text: '(10 poin) Tentukan luas daerah $A$.' }],
          },
          {
            label: '(c)',
            blocks: [
              {
                type: 'text',
                text: '(12 poin) Jika daerah $A$ diputar mengelilingi sumbu $x$, tentukanlah volume benda putar yang terbentuk.',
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
                text: String.raw`$M$: $5x = 1 \Rightarrow M = \left(\frac{1}{5}, 1\right)$. $N$: $x\sqrt{x + 1} = 1 \Rightarrow x^3 + x^2 - 1 = 0$. Persamaan ini tidak punya akar rasional (uji $\pm 1$ gagal), jadi sebut akar riilnya $r$, dengan $r \approx 0{,}7549$. Maka $N = (r, 1)$. Identitas yang berguna: $r^2(r + 1) = 1$, sehingga $\sqrt{r + 1} = \frac{1}{r}$.`,
              },
            ],
          },
          {
            label: '(b)',
            blocks: [
              {
                type: 'text',
                text: String.raw`Pada $\left[0, \frac{1}{5}\right]$ batas atasnya $y = 5x$, pada $\left[\frac{1}{5}, r\right]$ batas atasnya $y = 1$; batas bawahnya selalu $y = x\sqrt{x + 1}$. Dengan $w = x + 1$: $\int x\sqrt{x + 1}\,dx = \frac{2}{5}(x + 1)^{5/2} - \frac{2}{3}(x + 1)^{3/2}$.`,
              },
              {
                type: 'math',
                latex: String.raw`L = \int_0^{1/5} 5x\,dx + \left(r - \frac{1}{5}\right) - \int_0^r x\sqrt{x + 1}\,dx = r - \frac{1}{10} - \left[\frac{2}{5}(r + 1)^{5/2} - \frac{2}{3}(r + 1)^{3/2} + \frac{4}{15}\right].`,
              },
              {
                type: 'text',
                text: String.raw`Dengan $\sqrt{r + 1} = \frac{1}{r}$ dan $r + 1 = \frac{1}{r^2}$: $(r + 1)^{3/2} = \frac{1}{r^3}$, $(r + 1)^{5/2} = \frac{1}{r^5}$, sehingga`,
              },
              {
                type: 'math',
                latex: String.raw`L = r - \frac{11}{30} - \frac{2}{5r^5} + \frac{2}{3r^3} \approx 0{,}306.`,
              },
            ],
          },
          {
            label: '(c)',
            blocks: [
              { type: 'text', text: 'Metode cincin terhadap sumbu $x$:' },
              {
                type: 'math',
                latex: String.raw`V = \pi\left[\int_0^{1/5} \bigl(25x^2 - x^2(x + 1)\bigr)\,dx + \int_{1/5}^r \bigl(1 - x^2(x + 1)\bigr)\,dx\right] = \pi\left[\frac{1}{15} + r - \frac{1}{5} - \frac{r^4}{4} - \frac{r^3}{3}\right].`,
              },
              {
                type: 'text',
                text: 'Dengan $r^3 = 1 - r^2$ dan $r^4 = r + r^2 - 1$:',
              },
              {
                type: 'math',
                latex: String.raw`V = \pi\left(\frac{3r}{4} + \frac{r^2}{12} - \frac{13}{60}\right) \approx 1{,}247.`,
              },
            ],
          },
        ],
      },
      {
        type: 'text',
        text: 'Catatan: titik $N$ memang tidak rasional pada soal aslinya, jadi jawaban eksak dinyatakan dalam $r$.',
        muted: true,
      },
    ],
  },
  {
    id: 'q-11-10',
    code: '11.10',
    materiId: 11,
    source: 'Kuis 9, 22 Nov 2024, No. 3',
    points: 30,
    prompt: [
      {
        type: 'text',
        text: 'Hitung luas daerah yang dibatasi oleh kurva-kurva fungsi $y = x^2 - 2$ dan $y = 4 - |x|$.',
      },
    ],
    solution: [
      {
        type: 'text',
        text: String.raw`Untuk $x \ge 0$: $x^2 - 2 = 4 - x \Rightarrow (x - 2)(x + 3) = 0 \Rightarrow x = 2$. Kedua fungsi genap, jadi titik potong lainnya $x = -2$ dan`,
      },
      {
        type: 'math',
        latex: String.raw`L = 2\int_0^2 \bigl((4 - x) - (x^2 - 2)\bigr)\,dx = 2\left[6x - \frac{x^2}{2} - \frac{x^3}{3}\right]_0^2 = 2\left(12 - 2 - \frac{8}{3}\right) = \frac{44}{3}.`,
      },
    ],
  },

  // =========================================================================
  // 12. Luas daerah polar
  // =========================================================================
  {
    id: 'q-12-1',
    code: '12.1',
    materiId: 12,
    source: 'UAS Gasal 23/24 No. 4',
    points: 15,
    prompt: [
      {
        type: 'text',
        text: 'Tentukanlah luas daerah yang dibatasi oleh kurva yang diberikan oleh persamaan polar',
      },
      {
        type: 'math',
        latex: String.raw`r = 2\cos(2\theta), \qquad \frac{\pi}{4} \le \theta \le \frac{3\pi}{4}.`,
      },
      {
        type: 'text',
        text: '(Pada gambar asli, kurva berupa satu kelopak yang menggantung dari titik asal ke bawah sampai titik $(0, -2)$.)',
        muted: true,
      },
    ],
    solution: [
      {
        type: 'math',
        latex: String.raw`A = \frac{1}{2}\int_{\pi/4}^{3\pi/4} 4\cos^2 2\theta\,d\theta = \int_{\pi/4}^{3\pi/4} (1 + \cos 4\theta)\,d\theta = \left[\theta + \frac{\sin 4\theta}{4}\right]_{\pi/4}^{3\pi/4} = \frac{\pi}{2} + \frac{\sin 3\pi - \sin\pi}{4} = \frac{\pi}{2}.`,
      },
    ],
  },

  // =========================================================================
  // 13. Volume benda putar
  // =========================================================================
  {
    id: 'q-13-1',
    code: '13.1',
    materiId: 13,
    source: 'Kuis 10, 29 Nov 2024, No. 1',
    points: 35,
    prompt: [
      {
        type: 'text',
        text: String.raw`Sebuah benda pejal setengah bola dibentuk dengan memutar kurva $y = \cos x$ untuk $0 \le x \le \pi/2$ terhadap sumbu $x$. Hitunglah volume setengah bola tersebut.`,
      },
    ],
    solution: [
      { type: 'text', text: 'Metode cakram:' },
      {
        type: 'math',
        latex: String.raw`V = \pi\int_0^{\pi/2} \cos^2 x\,dx = \frac{\pi}{2}\left[x + \frac{\sin 2x}{2}\right]_0^{\pi/2} = \frac{\pi}{2}\cdot\frac{\pi}{2} = \frac{\pi^2}{4}.`,
      },
    ],
  },
  {
    id: 'q-13-2',
    code: '13.2',
    materiId: 13,
    source: 'Kuis 8, 21 Nov 2025, No. 3',
    points: 40,
    prompt: [
      {
        type: 'text',
        text: 'Tentukan volume benda putar yang terbentuk jika luasan tertutup yang dibatasi oleh dua kurva $y = x^2 + 1$ dan $y = 3x + 1$ memutari sumbu $y$. Buatlah sketsa terlebih dahulu yang menunjukkan kedua grafik fungsi dan luasan yang dimaksud.',
      },
    ],
    solution: [
      {
        type: 'text',
        text: String.raw`Titik potong: $x^2 + 1 = 3x + 1 \Rightarrow x = 0, 3$, yaitu $(0, 1)$ dan $(3, 10)$. Sketsa: daerah berada di antara garis (di atas) dan parabola (di bawah) pada $0 \le x \le 3$.`,
      },
      {
        type: 'text',
        text: String.raw`Metode cincin terhadap sumbu $y$, dengan $y \in [1, 10]$: jari-jari luar $x = \sqrt{y - 1}$ (parabola), jari-jari dalam $x = \frac{y - 1}{3}$ (garis). Dengan $u = y - 1$:`,
      },
      {
        type: 'math',
        latex: String.raw`V = \pi\int_0^9 \left(u - \frac{u^2}{9}\right) du = \pi\left[\frac{u^2}{2} - \frac{u^3}{27}\right]_0^9 = \pi\left(\frac{81}{2} - 27\right) = \frac{27\pi}{2}.`,
      },
      {
        type: 'text',
        text: String.raw`(Metode shell memberi hasil yang sama: $2\pi\int_0^3 x(3x - x^2)\,dx = \frac{27\pi}{2}$.)`,
        muted: true,
      },
    ],
  },
  {
    id: 'q-13-3',
    code: '13.3',
    materiId: 13,
    source: 'Kuis 9, 28 Nov 2025, No. 1',
    points: 40,
    prompt: [
      { type: 'text', text: 'Diberikan fungsi-fungsi berikut:' },
      {
        type: 'math',
        latex: String.raw`y = \tfrac{1}{3}x^2, \qquad y = -x^2 + 4x, \qquad y = 0.`,
      },
      {
        type: 'parts',
        items: [
          {
            label: '(a)',
            blocks: [
              {
                type: 'text',
                text: 'Gambarkan sketsa daerah yang dibatasi fungsi-fungsi tersebut. Jelaskan bagaimana memperoleh titik potong kurva-kurvanya.',
              },
            ],
          },
          {
            label: '(b)',
            blocks: [
              {
                type: 'text',
                text: 'Hitung volume benda putar dari daerah tersebut jika diputar terhadap sumbu $y$ dengan metode shell.',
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
                text: String.raw`$\frac{1}{3}x^2 = -x^2 + 4x \Rightarrow x = 0, 3$, titik $(0, 0)$ dan $(3, 3)$. $\frac{1}{3}x^2 = 0 \Rightarrow (0, 0)$. $-x^2 + 4x = 0 \Rightarrow (0, 0)$ dan $(4, 0)$. Daerahnya dibatasi parabola $\frac{1}{3}x^2$ dari $(0, 0)$ ke $(3, 3)$, lalu parabola $-x^2 + 4x$ turun dari $(3, 3)$ ke $(4, 0)$, dan sumbu $x$ dari $(4, 0)$ kembali ke $(0, 0)$.`,
              },
            ],
          },
          {
            label: '(b)',
            blocks: [
              {
                type: 'text',
                text: String.raw`Tinggi shell: $\frac{1}{3}x^2$ pada $[0, 3]$ dan $-x^2 + 4x$ pada $[3, 4]$.`,
              },
              {
                type: 'math',
                latex: String.raw`V = 2\pi\int_0^3 \frac{x^3}{3}\,dx + 2\pi\int_3^4 (-x^3 + 4x^2)\,dx = 2\pi\cdot\frac{27}{4} + 2\pi\cdot\frac{67}{12} = \frac{27\pi}{2} + \frac{67\pi}{6} = \frac{74\pi}{3}.`,
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'q-13-4',
    code: '13.4',
    materiId: 13,
    source: 'Kuis 9, 28 Nov 2025, bonus',
    points: 5,
    prompt: [
      {
        type: 'text',
        text: String.raw`Sebuah laboratorium fisika merancang kumparan konduktor berbentuk simetris untuk eksperimen medan magnet. Bentuk kumparan diperoleh dengan memutar daerah pada kuadran I yang dibatasi oleh $y = 4x^2$ dan $y = 4x$ (dalam meter) mengelilingi sumbu $y$. Ruang di dalam kumparan akan diisi material feromagnetik. Jika biaya mold material adalah Rp4.000.000 per $1\text{ m}^3$, tentukan total biaya mold material yang dibutuhkan untuk mengisi ruang kumparan tersebut.`,
      },
    ],
    solution: [
      {
        type: 'text',
        text: String.raw`Dalam $y$: $x = \frac{\sqrt{y}}{2}$ (parabola, lebih jauh dari sumbu $y$) dan $x = \frac{y}{4}$ (garis). Titik potong: $\frac{\sqrt{y}}{2} = \frac{y}{4} \Rightarrow y = 0, 4$. Metode cincin:`,
      },
      {
        type: 'math',
        latex: String.raw`V = \pi\int_0^4 \left(\frac{y}{4} - \frac{y^2}{16}\right) dy = \pi\left[\frac{y^2}{8} - \frac{y^3}{48}\right]_0^4 = \pi\left(2 - \frac{4}{3}\right) = \frac{2\pi}{3}\text{ m}^3.`,
      },
      {
        type: 'text',
        text: String.raw`Biaya: $\frac{2\pi}{3} \times \text{Rp}4.000.000 = \text{Rp}\frac{8.000.000\,\pi}{3} \approx \text{Rp}8{,}38\text{ juta}$.`,
      },
    ],
  },
  {
    id: 'q-13-5',
    code: '13.5',
    materiId: 13,
    source: 'Kuis 8, 27 Nov 2026, No. 3',
    points: 30,
    prompt: [
      {
        type: 'text',
        text: String.raw`Diberikan daerah $R$ yang dibatasi oleh kurva $y = \ln(x)$, sumbu $x$, dan garis vertikal $x = e$. Daerah $R$ diputar terhadap sumbu $y$. Hitung volume benda putar tersebut.`,
      },
    ],
    solution: [
      {
        type: 'text',
        text: String.raw`Daerah $R$ terletak pada $1 \le x \le e$ (karena $\ln x = 0$ di $x = 1$). Metode shell:`,
      },
      {
        type: 'math',
        latex: String.raw`V = 2\pi\int_1^e x\ln x\,dx = 2\pi\left[\frac{x^2}{2}\ln x - \frac{x^2}{4}\right]_1^e = 2\pi\left(\frac{e^2}{4} + \frac{1}{4}\right) = \frac{\pi(e^2 + 1)}{2}.`,
      },
    ],
  },
  {
    id: 'q-13-6',
    code: '13.6',
    materiId: 13,
    source: 'UAS Gasal 22/23 No. 2',
    points: 20,
    prompt: [
      {
        type: 'text',
        text: 'Didefinisikan $f(x) = x e^x$. Misalkan $R$ adalah daerah yang berada di antara kurva $f$, $x = 0$, $x = 1$, dan sumbu $x$. Tentukanlah volume benda yang dibentuk dari pemutaran daerah $R$ mengelilingi garis $y = -2$.',
      },
    ],
    solution: [
      {
        type: 'text',
        text: 'Sumbu putar $y = -2$ berada di bawah daerah. Metode cincin: jari-jari luar $x e^x + 2$, jari-jari dalam $2$.',
      },
      {
        type: 'math',
        latex: String.raw`V = \pi\int_0^1 \left[(x e^x + 2)^2 - 4\right] dx = \pi\int_0^1 \left(x^2 e^{2x} + 4x e^x\right) dx.`,
      },
      {
        type: 'text',
        text: String.raw`Parsial: $\int x^2 e^{2x}\,dx = e^{2x}\left(\frac{x^2}{2} - \frac{x}{2} + \frac{1}{4}\right)$ dan $\int x e^x\,dx = (x - 1)e^x$.`,
      },
      {
        type: 'math',
        latex: String.raw`V = \pi\left(\frac{e^2 - 1}{4} + 4\right) = \frac{\pi(e^2 + 15)}{4}.`,
      },
    ],
  },
  {
    id: 'q-13-7',
    code: '13.7',
    materiId: 13,
    source: 'UAS Genap 20/21 No. 10A dan 10B',
    points: 15,
    prompt: [
      {
        type: 'text',
        text: 'Tentukan volume benda putar yang terbentuk oleh dua kurva berikut, yang diputar mengelilingi garis yang diberikan.',
      },
      {
        type: 'parts',
        items: [
          {
            label: 'A:',
            blocks: [
              {
                type: 'text',
                text: '$y = x$ dan $y = x^2 - 2x$, diputar mengelilingi garis $y = 4$.',
              },
            ],
          },
          {
            label: 'B:',
            blocks: [
              {
                type: 'text',
                text: String.raw`$y = x - 1$ dan $y = 2\sqrt{x - 1}$, diputar mengelilingi garis $x = -1$.`,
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
                text: String.raw`Titik potong: $x = x^2 - 2x \Rightarrow x = 0, 3$. Pada $[0, 3]$ garis di atas parabola, dan keduanya di bawah $y = 4$. Jari-jari luar $4 - (x^2 - 2x)$, jari-jari dalam $4 - x$:`,
              },
              {
                type: 'math',
                latex: String.raw`V = \pi\int_0^3 \left[(4 + 2x - x^2)^2 - (4 - x)^2\right] dx = \pi\int_0^3 \left(x^4 - 4x^3 - 5x^2 + 24x\right) dx = \frac{153\pi}{5}.`,
              },
            ],
          },
          {
            label: 'B:',
            blocks: [
              {
                type: 'text',
                text: String.raw`Titik potong: $(x - 1)^2 = 4(x - 1) \Rightarrow x = 1, 5$; di antaranya $2\sqrt{x - 1} \ge x - 1$. Metode shell terhadap $x = -1$, jari-jari $x + 1$:`,
              },
              {
                type: 'math',
                latex: String.raw`V = 2\pi\int_1^5 (x + 1)\left(2\sqrt{x - 1} - x + 1\right) dx.`,
              },
              {
                type: 'text',
                text: String.raw`Dengan $w = x - 1$ (batas $0$ sampai $4$): $V = 2\pi\int_0^4 (w + 2)(2w^{1/2} - w)\,dw = 2\pi\int_0^4 \left(2w^{3/2} + 4w^{1/2} - w^2 - 2w\right) dw = 2\pi\left(\frac{128}{5} + \frac{64}{3} - \frac{64}{3} - 16\right) = \frac{96\pi}{5}$.`,
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'q-13-8',
    code: '13.8',
    materiId: 13,
    source: 'UAS Gasal 25/26 No. 5, disesuaikan',
    points: 15,
    prompt: [
      {
        type: 'text',
        text: 'Diketahui $R$ adalah daerah yang diapit oleh sumbu $x$ dan kurva',
      },
      {
        type: 'math',
        latex: String.raw`y = \sin^2(2x)\cos^{3/2}(2x), \qquad 0 \le x \le \frac{\pi}{4}.`,
      },
      {
        type: 'parts',
        items: [
          {
            label: '(a)',
            blocks: [
              {
                type: 'text',
                text: 'Bila $R$ diputar mengelilingi sumbu $x$, berapa volume benda solid tersebut?',
              },
            ],
          },
          {
            label: '(b)',
            blocks: [
              {
                type: 'text',
                text: 'Tentukan rumus integral volume benda solid yang dihasilkan ketika $R$ diputar mengelilingi sumbu $y$. Rumus integral cukup ditulis, tidak untuk dievaluasi.',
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
                text: String.raw`Metode cakram: $V = \pi\int_0^{\pi/4} \sin^4(2x)\cos^3(2x)\,dx$. Dengan $u = \sin 2x$, $du = 2\cos 2x\,dx$ (batas $0$ sampai $1$):`,
              },
              {
                type: 'math',
                latex: String.raw`V = \frac{\pi}{2}\int_0^1 u^4(1 - u^2)\,du = \frac{\pi}{2}\left(\frac{1}{5} - \frac{1}{7}\right) = \frac{\pi}{35}.`,
              },
            ],
          },
          {
            label: '(b)',
            blocks: [
              { type: 'text', text: 'Metode shell terhadap sumbu $y$:' },
              {
                type: 'math',
                latex: String.raw`V = 2\pi\int_0^{\pi/4} x\sin^2(2x)\cos^{3/2}(2x)\,dx.`,
              },
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // 14. Panjang kurva
  // =========================================================================
  {
    id: 'q-14-1',
    code: '14.1',
    materiId: 14,
    source: 'Kuis 9, 28 Nov 2025, No. 2',
    points: 30,
    prompt: [
      {
        type: 'text',
        text: String.raw`Hitunglah panjang busur kurva berikut pada $1 \le x \le 2$.`,
      },
      {
        type: 'math',
        latex: String.raw`y = \frac{x^4}{8} + \frac{1}{4x^2}`,
      },
    ],
    solution: [
      {
        type: 'text',
        text: String.raw`$y' = \frac{x^3}{2} - \frac{1}{2x^3}$, sehingga $1 + (y')^2 = \frac{x^6}{4} + \frac{1}{2} + \frac{1}{4x^6} = \left(\frac{x^3}{2} + \frac{1}{2x^3}\right)^2$.`,
      },
      {
        type: 'math',
        latex: String.raw`L = \int_1^2 \left(\frac{x^3}{2} + \frac{1}{2x^3}\right) dx = \left[\frac{x^4}{8} - \frac{1}{4x^2}\right]_1^2 = \left(2 - \frac{1}{16}\right) - \left(\frac{1}{8} - \frac{1}{4}\right) = \frac{33}{16}.`,
      },
    ],
  },
  {
    id: 'q-14-2',
    code: '14.2',
    materiId: 14,
    source: 'Kuis 10, 29 Nov 2024, No. 2',
    points: 30,
    prompt: [
      {
        type: 'text',
        text: 'Tunjukkan bahwa panjang kurva yang terbentuk oleh dua persamaan parametrik berikut sama dengan keliling sebuah lingkaran dengan jari-jari $1$ (unit circle).',
      },
      {
        type: 'math',
        latex: String.raw`x = \sin\theta, \qquad y = \cos\theta, \qquad 0 \le \theta \le 2\pi`,
      },
    ],
    solution: [
      {
        type: 'text',
        text: String.raw`$\frac{dx}{d\theta} = \cos\theta$, $\frac{dy}{d\theta} = -\sin\theta$:`,
      },
      {
        type: 'math',
        latex: String.raw`L = \int_0^{2\pi} \sqrt{\cos^2\theta + \sin^2\theta}\,d\theta = \int_0^{2\pi} d\theta = 2\pi,`,
      },
      {
        type: 'text',
        text: String.raw`sama dengan keliling lingkaran berjari-jari $1$, yaitu $2\pi \cdot 1$.`,
      },
    ],
  },
  {
    id: 'q-14-3',
    code: '14.3',
    materiId: 14,
    source: 'Kuis 10, 29 Nov 2024, No. 3',
    points: 35,
    prompt: [
      {
        type: 'text',
        text: String.raw`Hitung panjang kurva berikut pada interval tertutup $[1, \sqrt{2}]$. Perhatikan bahwa kurva memiliki garis singgung vertikal di $x = 1$.`,
      },
      {
        type: 'math',
        latex: String.raw`y = f(x) = \ln\left(x + \sqrt{x^2 - 1}\right)`,
      },
    ],
    solution: [
      {
        type: 'text',
        text: String.raw`Cara langsung: $f'(x) = \frac{1}{\sqrt{x^2 - 1}}$, sehingga $\sqrt{1 + f'(x)^2} = \frac{x}{\sqrt{x^2 - 1}}$. Integran tak terdefinisi di $x = 1$ (garis singgung vertikal), jadi integralnya tak wajar:`,
      },
      {
        type: 'math',
        latex: String.raw`L = \lim_{a\to 1^+}\int_a^{\sqrt{2}} \frac{x}{\sqrt{x^2 - 1}}\,dx = \lim_{a\to 1^+}\left[\sqrt{x^2 - 1}\right]_a^{\sqrt{2}} = 1.`,
      },
      {
        type: 'text',
        text: String.raw`Cara terhadap $y$: dari $e^y = x + \sqrt{x^2 - 1}$ diperoleh $x = \frac{e^y + e^{-y}}{2} = \cosh y$, dengan $y$ dari $0$ sampai $\ln(\sqrt{2} + 1)$. Maka $\sqrt{1 + (x')^2} = \sqrt{1 + \sinh^2 y} = \cosh y$ dan`,
      },
      {
        type: 'math',
        latex: String.raw`L = \left[\sinh y\right]_0^{\ln(\sqrt{2}+1)} = \frac{(\sqrt{2} + 1) - (\sqrt{2} - 1)}{2} = 1.`,
      },
    ],
  },
  {
    id: 'q-14-4',
    code: '14.4',
    materiId: 14,
    source: 'UAS Gasal 23/24 No. 2',
    points: 25,
    prompt: [
      { type: 'text', text: String.raw`Diberikan kurva $\alpha$ sebagai berikut:` },
      {
        type: 'math',
        latex: String.raw`x = 8\cos^3 t, \qquad y = 8\sin^3 t, \qquad 0 \le t \le \frac{\pi}{2}.`,
      },
      {
        type: 'parts',
        items: [
          {
            label: '(a)',
            blocks: [{ type: 'text', text: String.raw`(10 poin) Tentukan panjang kurva $\alpha$ tersebut.` }],
          },
          {
            label: '(b)',
            blocks: [
              {
                type: 'text',
                text: String.raw`(15 poin) Jika kurva $\alpha$ diputar mengelilingi sumbu $x$, tentukan luas permukaan benda putar yang terbentuk.`,
              },
            ],
          },
        ],
      },
    ],
    solution: [
      {
        type: 'text',
        text: String.raw`$\frac{dx}{dt} = -24\cos^2 t\sin t$, $\frac{dy}{dt} = 24\sin^2 t\cos t$, sehingga $\frac{ds}{dt} = 24\sin t\cos t$ (positif di $\left[0, \frac{\pi}{2}\right]$).`,
      },
      {
        type: 'parts',
        items: [
          {
            label: '(a)',
            blocks: [
              {
                type: 'text',
                text: String.raw`$L = 24\int_0^{\pi/2} \sin t\cos t\,dt = 24\cdot\frac{1}{2} = 12$.`,
              },
            ],
          },
          {
            label: '(b)',
            blocks: [
              { type: 'text', text: String.raw`$y \ge 0$ pada interval ini.` },
              {
                type: 'math',
                latex: String.raw`S = 2\pi\int_0^{\pi/2} 8\sin^3 t \cdot 24\sin t\cos t\,dt = 384\pi\int_0^{\pi/2} \sin^4 t\cos t\,dt = 384\pi\cdot\frac{1}{5} = \frac{384\pi}{5}.`,
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'q-14-5',
    code: '14.5',
    materiId: 14,
    source: 'UAS Genap 23/24 No. 2',
    points: 15,
    prompt: [
      {
        type: 'text',
        text: 'Diberikan kurva yang dinyatakan sebagai persamaan parametrik berikut:',
      },
      {
        type: 'math',
        latex: String.raw`x = 3t^2 + 4, \qquad y = 3t^2 - 4.`,
      },
      {
        type: 'parts',
        items: [
          {
            label: '(a)',
            blocks: [
              {
                type: 'text',
                text: String.raw`(7 poin) Tentukan panjang kurva tersebut pada interval $1 \le t \le 4$.`,
              },
            ],
          },
          {
            label: '(b)',
            blocks: [
              {
                type: 'text',
                text: '(8 poin) Jika kurva pada (a) diputar mengelilingi sumbu $x$, tentukan luas permukaan benda putar yang terbentuk.',
              },
            ],
          },
        ],
      },
    ],
    solution: [
      {
        type: 'text',
        text: String.raw`$\frac{dx}{dt} = \frac{dy}{dt} = 6t$, sehingga $\frac{ds}{dt} = 6\sqrt{2}\,t$ untuk $t > 0$.`,
      },
      {
        type: 'parts',
        items: [
          {
            label: '(a)',
            blocks: [
              {
                type: 'text',
                text: String.raw`$L = 6\sqrt{2}\int_1^4 t\,dt = 6\sqrt{2}\cdot\frac{15}{2} = 45\sqrt{2}$.`,
              },
            ],
          },
          {
            label: '(b)',
            blocks: [
              {
                type: 'text',
                text: String.raw`Hati-hati: $y = 3t^2 - 4 < 0$ untuk $1 \le t < \frac{2}{\sqrt{3}}$, jadi jari-jarinya $|y|$. Dengan $G(t) = \frac{3}{4}t^4 - 2t^2$ (antiturunan $(3t^2 - 4)t$): $G(1) = -\frac{5}{4}$, $G\left(\frac{2}{\sqrt{3}}\right) = -\frac{4}{3}$, $G(4) = 160$.`,
              },
              {
                type: 'math',
                latex: String.raw`\int_1^4 |3t^2 - 4|\,t\,dt = -\left(-\frac{4}{3} + \frac{5}{4}\right) + \left(160 + \frac{4}{3}\right) = \frac{1937}{12}.`,
              },
              {
                type: 'math',
                latex: String.raw`S = 2\pi \cdot 6\sqrt{2} \cdot \frac{1937}{12} = 1937\sqrt{2}\,\pi.`,
              },
              {
                type: 'text',
                text: String.raw`(Tanpa nilai mutlak hasilnya $1935\sqrt{2}\,\pi$, yang keliru karena bagian di bawah sumbu $x$ ikut mengurangi.)`,
                muted: true,
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'q-14-6',
    code: '14.6',
    materiId: 14,
    source: 'UAS Gasal 22/23 No. 3, disesuaikan',
    points: 25,
    prompt: [
      { type: 'text', text: 'Diberikan kurva' },
      {
        type: 'math',
        latex: String.raw`x^{2/3} + y^{2/3} = 1.`,
      },
      {
        type: 'parts',
        items: [
          {
            label: '(a)',
            blocks: [
              {
                type: 'text',
                text: String.raw`(15 poin) Tentukan panjang kurva tersebut di atas sumbu $x$ pada interval $0 \le x \le 1$.`,
              },
            ],
          },
          {
            label: '(b)',
            blocks: [
              {
                type: 'text',
                text: String.raw`(10 poin) Tentukan luas permukaan benda yang dihasilkan dari pemutaran kurva tersebut mengelilingi sumbu $x$ pada interval $0 \le x \le 1$.`,
              },
            ],
          },
        ],
      },
      {
        type: 'text',
        text: 'Petunjuk: ubah persamaan kurva ke dalam persamaan parametrik terlebih dahulu.',
        muted: true,
      },
    ],
    solution: [
      {
        type: 'text',
        text: String.raw`Parametrisasi: $x = \cos^3 t$, $y = \sin^3 t$, $0 \le t \le \frac{\pi}{2}$ (ini bagian di atas sumbu $x$ dengan $0 \le x \le 1$). Maka $\frac{ds}{dt} = 3\sin t\cos t$.`,
      },
      {
        type: 'parts',
        items: [
          {
            label: '(a)',
            blocks: [
              {
                type: 'text',
                text: String.raw`$L = 3\int_0^{\pi/2} \sin t\cos t\,dt = \frac{3}{2}$.`,
              },
            ],
          },
          {
            label: '(b)',
            blocks: [
              {
                type: 'text',
                text: String.raw`$S = 2\pi\int_0^{\pi/2} \sin^3 t \cdot 3\sin t\cos t\,dt = 6\pi\int_0^{\pi/2} \sin^4 t\cos t\,dt = \frac{6\pi}{5}$.`,
              },
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // 15. Luas permukaan benda putar
  // =========================================================================
  {
    id: 'q-15-1',
    code: '15.1',
    materiId: 15,
    source: 'Kuis 9, 28 Nov 2025, No. 3',
    points: 30,
    prompt: [
      {
        type: 'text',
        text: String.raw`Hitunglah luas permukaan benda putar yang terbentuk ketika kurva berikut diputar mengelilingi sumbu $y$ pada $2 \le x \le 3$.`,
      },
      {
        type: 'math',
        latex: String.raw`y = \tfrac{1}{2}x^2 - 1`,
      },
    ],
    solution: [
      {
        type: 'text',
        text: String.raw`Diputar terhadap sumbu $y$, jadi jari-jarinya $x$: $S = 2\pi\int_2^3 x\sqrt{1 + (y')^2}\,dx$ dengan $y' = x$.`,
      },
      {
        type: 'math',
        latex: String.raw`S = 2\pi\int_2^3 x\sqrt{1 + x^2}\,dx = \pi\int_5^{10} u^{1/2}\,du = \frac{2\pi}{3}\left(10^{3/2} - 5^{3/2}\right) = \frac{2\pi}{3}\left(10\sqrt{10} - 5\sqrt{5}\right).`,
      },
      {
        type: 'text',
        text: '(Substitusi $u = 1 + x^2$.)',
        muted: true,
      },
    ],
  },
  {
    id: 'q-15-2',
    code: '15.2',
    materiId: 15,
    source: 'UAS Gasal 25/26 No. 6',
    points: 20,
    prompt: [
      {
        type: 'text',
        text: String.raw`Penampang sebuah donat berbentuk lingkaran kecil dengan jari-jari $r = 2\text{ cm}$. Donat dibentuk dengan memutar lingkaran kecil ini terhadap sumbu $y$. Jarak antara titik pusat lingkaran kecil dengan sumbu adalah $8\text{ cm}$. Lingkaran kecil sebelum diputar dapat dinyatakan dengan persamaan`,
      },
      {
        type: 'math',
        latex: String.raw`(x - 8)^2 + y^2 = 4.`,
      },
      { type: 'text', text: 'Tentukanlah luas permukaan donat ini.' },
    ],
    solution: [
      {
        type: 'text',
        text: String.raw`Parametrisasi lingkaran kecil: $x = 8 + 2\cos t$, $y = 2\sin t$, $0 \le t \le 2\pi$, sehingga $\frac{ds}{dt} = 2$. Diputar terhadap sumbu $y$, jari-jarinya $x$:`,
      },
      {
        type: 'math',
        latex: String.raw`S = 2\pi\int_0^{2\pi} (8 + 2\cos t)\cdot 2\,dt = 4\pi\left[8t + 2\sin t\right]_0^{2\pi} = 4\pi \cdot 16\pi = 64\pi^2\text{ cm}^2.`,
      },
      {
        type: 'text',
        text: String.raw`(Cek dengan Teorema Pappus: keliling lingkaran kecil $\times$ jarak tempuh pusatnya $= 4\pi \cdot 16\pi = 64\pi^2$.)`,
        muted: true,
      },
    ],
  },
];
