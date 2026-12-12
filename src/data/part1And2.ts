import type { TopicEntry } from '../types/calculus';

export const PART_1_AND_2_TOPICS: TopicEntry[] = [
  // =========================================================================
  // BAGIAN 1: INTEGRAL DASAR & MANIPULASI ALJABAR
  // =========================================================================
  {
    id: 'rumus-dasar',
    code: '1.1',
    partId: 'bagian-1',
    title: 'Tabel Rumus Integral Dasar',
    shortSubtitle: 'Cek bentuk baku sebelum memakai teknik lanjutan',
    patternCue: 'Bentuk sudah cocok langsung dengan polinom $x^n$, eksponen, $\\frac{1}{x}$, trig dasar, atau invers trig.',
    canonicalLatex: '\\int x^n\\,dx = \\frac{x^{n+1}}{n+1} + C \\quad (n \\neq -1)',
    keywords: [
      'dasar',
      'tabel',
      'polinom',
      'eksponen',
      'ln',
      'arctan',
      'arcsin',
      'sec^2',
      'trigonometri dasar',
      'invers trig',
    ],
    recognitionCues: [
      'Fungsi terdiri dari penjumlahan atau pengurangan suku-suku baku (sifat linearitas integral).',
      'Pangkat berbentuk $x^n$ dengan $n \\neq -1$; khusus $x^{-1} = \\frac{1}{x}$ hasilnya selalu $\\ln|x|$.',
      'Muncul pecahan khas turunan invers trigonometri seperti $\\frac{1}{1+x^2}$ atau $\\frac{1}{\\sqrt{1-x^2}}$.',
    ],
    classifications: [
      {
        caseLabel: 'Polinom & $\\frac{1}{x}$',
        conditionLatex: '\\int x^n\\,dx \\;\\text{dan}\\; \\int \\frac{1}{x}\\,dx',
        actionLatex: '\\frac{x^{n+1}}{n+1}+C \\quad|\\quad \\ln|x|+C',
        actionText: 'Naikkan pangkat $1$ lalu bagi dengan pangkat baru. Khusus pangkat $-1$ selalu menghasilkan $\\ln|x|$.',
      },
      {
        caseLabel: 'Eksponensial',
        conditionLatex: '\\int e^x\\,dx \\;\\text{dan}\\; \\int a^x\\,dx',
        actionLatex: 'e^x + C \\quad|\\quad \\frac{a^x}{\\ln a} + C',
        actionText: 'Eksponen basis $e$ tetap; basis konstanta $a > 0$ dibagi $\\ln a$.',
      },
      {
        caseLabel: 'Trigonometri Dasar',
        conditionLatex: '\\sin x,\\; \\cos x,\\; \\sec^2 x,\\; \\sec x\\tan x',
        actionLatex: '-\\cos x,\\; \\sin x,\\; \\tan x,\\; \\sec x',
        actionText: 'Perhatikan tanda minus pada integral $\\sin x$, $\\csc^2 x$ ($-\\cot x$), dan $\\csc x\\cot x$ ($-\\csc x$).',
      },
      {
        caseLabel: 'Invers Trigonometri',
        conditionLatex: '\\int \\frac{dx}{a^2+x^2} \\;\\text{dan}\\; \\int \\frac{dx}{\\sqrt{a^2-x^2}}',
        actionLatex: '\\frac{1}{a}\\arctan\\left(\\frac{x}{a}\\right)+C \\quad|\\quad \\arcsin\\left(\\frac{x}{a}\\right)+C',
        actionText: 'Versi umum dengan konstanta $a$ sangat sering muncul di pecahan parsial dan substitusi.',
      },
    ],
    examTip: 'Jangan pernah lupa $+C$ pada integral tak tentu, dan tanda mutlak $|x|$ pada $\\ln|x|$.',
    examples: [
      {
        id: 'ex-dasar-1',
        label: 'Kombinasi Suku Baku',
        problemLatex: '\\int \\left(3x^2 - \\frac{4}{x} + \\frac{2}{1+x^2}\\right)\\,dx',
        answerLatex: 'x^3 - 4\\ln|x| + 2\\arctan x + C',
        summaryHint: 'Pecah per suku dengan sifat linearitas lalu cocokkan ke tabel dasar.',
        steps: [
          {
            id: 'ex-dasar-1-s1',
            title: 'Pisahkan setiap suku dan keluarkan konstanta',
            math: '3\\int x^2\\,dx - 4\\int \\frac{1}{x}\\,dx + 2\\int \\frac{1}{1+x^2}\\,dx',
            why: 'Integral bersifat linear: integral dari penjumlahan sama dengan jumlah dari masing-masing integralnya.',
            breakdown: [
              { label: 'Sifat linearitas', math: '\\int [a f(x) + b g(x)]\\,dx = a\\int f(x)\\,dx + b\\int g(x)\\,dx' },
              { label: 'Cek bentuk', note: 'Ketiga integral kini murni berbentuk rumus tabel dasar tanpa substitusi.' },
            ],
          },
          {
            id: 'ex-dasar-1-s2',
            title: 'Integralkan tiap suku menggunakan tabel dasar',
            math: '3\\left(\\frac{x^3}{3}\\right) - 4\\ln|x| + 2\\arctan x + C = x^3 - 4\\ln|x| + 2\\arctan x + C',
            why: 'Masing-masing suku memiliki antiturunan langsung yang sudah baku.',
            breakdown: [
              { label: 'Suku polinom', math: '3 \\cdot \\frac{x^{2+1}}{2+1} = 3 \\cdot \\frac{x^3}{3} = x^3' },
              { label: 'Suku $\\frac{1}{x}$', math: '-4 \\int \\frac{1}{x}\\,dx = -4\\ln|x|' },
              { label: 'Suku invers trig', math: '2 \\int \\frac{1}{1+x^2}\\,dx = 2\\arctan x' },
            ],
            pitfall: 'Kesalahan umum: mengintegralkan $\\frac{1}{x}$ dengan aturan pangkat $\\frac{x^0}{0}$ (tak terdefinisi). Ingat $\\frac{1}{x}$ selalu menghasilkan $\\ln|x|$.',
          },
        ],
      },
    ],
  },
  {
    id: 'manipulasi-aljabar',
    code: '1.2',
    partId: 'bagian-1',
    title: 'Manipulasi Aljabar & Identitas Awal',
    shortSubtitle: 'Sederhanakan dulu sebelum memilih teknik rumit',
    patternCue: 'Belum langsung masuk tabel, tetapi bisa dikali masuk, dipecah pembilang, atau diubah identitas trig.',
    canonicalLatex: '\\int \\frac{x^3 + 2x - 1}{x}\\,dx = \\int \\left(x^2 + 2 - \\frac{1}{x}\\right)\\,dx',
    keywords: ['aljabar', 'kali pelangi', 'pecah pembilang', 'identitas', 'tan^2', 'sederhanakan'],
    recognitionCues: [
      'Perkalian polinom berpangkat kecil seperti $x(x^2 + 3)^2$ dapat dijabarkan terlebih dahulu ("kali pelangi").',
      'Pecahan dengan penyebut suku tunggal (monomial) seperti $x$ atau $\\sqrt{x}$ bisa dibagi rata ke tiap suku pembilang.',
      'Fungsi trigonometri kuadrat seperti $\\tan^2 x$ atau $\\cot^2 x$ langsung berubah memakai identitas Pythagoras.',
    ],
    classifications: [
      {
        caseLabel: 'Kali Masuk (Jabarkan)',
        conditionLatex: '\\int x(x^2+3)^2\\,dx',
        actionLatex: '\\int (x^5 + 6x^3 + 9x)\\,dx',
        actionText: 'Jabarkan pangkat aljabar kecil menjadi deretan suku $x^n$ biasa.',
      },
      {
        caseLabel: 'Pecah Pembilang',
        conditionLatex: '\\int \\frac{A + B}{C}\\,dx',
        actionLatex: '\\int \\left(\\frac{A}{C} + \\frac{B}{C}\\right)\\,dx',
        actionText: 'Hanya berlaku bila penyebut $C$ satu suku tunggal (atau setelah faktorisasi dicoret).',
      },
      {
        caseLabel: 'Identitas Trig Dasar',
        conditionLatex: '\\tan^2 x \\;\\text{atau}\\; \\cot^2 x',
        actionLatex: '\\sec^2 x - 1 \\quad|\\quad \\csc^2 x - 1',
        actionText: 'Ubah ke $\\sec^2 x$ atau $\\csc^2 x$ karena keduanya punya rumus integral langsung.',
      },
    ],
    examTip: 'Jangan pernah memecah PENYEBUT: $\\frac{1}{x+2} \\neq \\frac{1}{x} + \\frac{1}{2}$. Hanya pembilang yang boleh dipecah.',
    examples: [
      {
        id: 'ex-aljabar-1',
        label: 'Pecah Pembilang Suku Tunggal',
        problemLatex: '\\int \\frac{x^3 + 2x - 1}{x}\\,dx',
        answerLatex: '\\frac{1}{3}x^3 + 2x - \\ln|x| + C',
        summaryHint: 'Bagi setiap suku di pembilang dengan $x$ agar menjadi suku dasar.',
        steps: [
          {
            id: 'ex-aljabar-1-s1',
            title: 'Bagi tiap suku pembilang dengan penyebut $x$',
            math: '\\int \\left(\\frac{x^3}{x} + \\frac{2x}{x} - \\frac{1}{x}\\right)\\,dx = \\int \\left(x^2 + 2 - \\frac{1}{x}\\right)\\,dx',
            why: 'Integral tidak memiliki aturan pembagian langsung seperti turunan, sehingga bentuk pecahan harus diuraikan dulu.',
            breakdown: [
              { label: 'Aturan eksponen', math: '\\frac{x^3}{x^1} = x^{3-1} = x^2' },
              { label: 'Penyederhanaan suku tengah', math: '\\frac{2x}{x} = 2' },
            ],
          },
          {
            id: 'ex-aljabar-1-s2',
            title: 'Integralkan setiap suku secara langsung',
            math: '\\frac{1}{3}x^3 + 2x - \\ln|x| + C',
            why: 'Seluruh suku sudah berbentuk polinom dan $\\frac{1}{x}$ yang ada di tabel dasar.',
            breakdown: [
              { label: 'Polinom & konstanta', math: '\\int x^2\\,dx = \\frac{1}{3}x^3,\\quad \\int 2\\,dx = 2x' },
              { label: 'Logaritma natural', math: '-\\int \\frac{1}{x}\\,dx = -\\ln|x|' },
            ],
          },
        ],
      },
      {
        id: 'ex-aljabar-2',
        label: 'Identitas Trigonometri Dasar',
        problemLatex: '\\int \\tan^2 x\\,dx',
        answerLatex: '\\tan x - x + C',
        summaryHint: 'Ganti $\\tan^2 x$ dengan $\\sec^2 x - 1$ agar langsung terintegralkan.',
        steps: [
          {
            id: 'ex-aljabar-2-s1',
            title: 'Substitusi identitas Pythagoras $\\tan^2 x = \\sec^2 x - 1$',
            math: '\\int (\\sec^2 x - 1)\\,dx',
            why: '$\\tan^2 x$ tidak memiliki antiturunan langsung di tabel, sedangkan turunan $\\tan x$ adalah $\\sec^2 x$.',
            breakdown: [
              { label: 'Asal identitas', math: '\\sin^2 x + \\cos^2 x = 1 \\xrightarrow{\\div \\cos^2 x} \\tan^2 x + 1 = \\sec^2 x' },
              { label: 'Pindah ruas', math: '\\tan^2 x = \\sec^2 x - 1' },
            ],
          },
          {
            id: 'ex-aljabar-2-s2',
            title: 'Evaluasi kedua suku integral',
            math: '\\tan x - x + C',
            why: 'Integral $\\sec^2 x$ adalah $\\tan x$ dan integral $1$ adalah $x$.',
            breakdown: [
              { label: 'Verifikasi turunan', math: '\\frac{d}{dx}(\\tan x - x) = \\sec^2 x - 1 = \\tan^2 x' },
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // BAGIAN 2: KLASIFIKASI 6 TEKNIK PENGINTEGRALAN UTAMA
  // =========================================================================
  {
    id: 'substitusi-u',
    code: '2.1',
    partId: 'bagian-2',
    title: 'Metode Substitusi Biasa (u-Substitution)',
    shortSubtitle: 'Kebalikan dari Aturan Rantai (Chain Rule)',
    patternCue: 'Ada fungsi komposisi $f(g(x))$ DAN turunan fungsi dalamnya $g\'(x)$ ikut muncul (beda konstanta tak masalah).',
    canonicalLatex: '\\int f(g(x))\\,g\'(x)\\,dx = \\int f(u)\\,du',
    keywords: ['substitusi', 'u-sub', 'komposisi', 'turunan dalam', 'substitusi cerdik', 'ln'],
    recognitionCues: [
      'Terlihat "fungsi di dalam fungsi" (di dalam akar, pangkat tinggi, $\\sin/\\cos$, eksponen, atau penyebut).',
      'Turunan fungsi dalamnya ikut muncul di luar sebagai pengali — beda konstanta angka mudah disesuaikan.',
      'Pecahan berbentuk $\\frac{f\'(x)}{f(x)}$: turunan penyebut muncul di pembilang $\\to$ hasil pasti $\\ln|f(x)| + C$.',
    ],
    classifications: [
      {
        caseLabel: 'Komposisi Standar',
        conditionLatex: '\\int x\\cos(x^2)\\,dx',
        actionLatex: 'u = x^2 \\implies du = 2x\\,dx',
        actionText: 'Misalkan $u$ sebagai isi fungsi. Sesuaikan konstanta: $x\\,dx = \\frac{1}{2}\\,du$.',
      },
      {
        caseLabel: 'Bentuk Logaritma',
        conditionLatex: '\\int \\frac{x}{x^2+5}\\,dx',
        actionLatex: 'u = x^2+5 \\implies \\frac{1}{2}\\ln(x^2+5)+C',
        actionText: 'Jika pembilang adalah kelipatan turunan penyebut, langsung arahkan ke $\\int \\frac{du}{u} = \\ln|u|$.',
      },
      {
        caseLabel: 'Varian Substitusi Cerdik',
        conditionLatex: '\\int x\\sqrt{x+2}\\,dx',
        actionLatex: 'u = x+2 \\implies x = u - 2',
        actionText: 'Sisa variabel $x$ di luar yang tidak tercoret oleh $du$ diubah ke dalam $u$ memakai persamaan substitusi.',
      },
    ],
    examTip: 'Seluruh variabel $x$ (termasuk $dx$) harus bersih berubah menjadi $u$ dan $du$ sebelum mulai mengintegralkan.',
    examples: [
      {
        id: 'ex-usub-1',
        label: 'Substitusi Komposisi Standar',
        problemLatex: '\\int x \\cos(x^2)\\,dx',
        answerLatex: '\\frac{1}{2}\\sin(x^2) + C',
        summaryHint: 'Turunan $x^2$ adalah $2x$, sedangkan $x$ ada di luar — cocok untuk $u$-sub.',
        steps: [
          {
            id: 'ex-usub-1-s1',
            title: 'Tetapkan $u = x^2$ dan hitung diferensial $du$',
            math: 'u = x^2 \\implies du = 2x\\,dx \\implies x\\,dx = \\frac{1}{2}\\,du',
            why: '$x^2$ adalah fungsi bagian dalam $\\cos(x^2)$, dan turunannya ($2x$) cocok dengan faktor $x$ di luar.',
            breakdown: [
              { label: 'Turunkan kedua ruas', math: '\\frac{du}{dx} = 2x \\implies du = 2x\\,dx' },
              { label: 'Isolasi faktor di soal', math: 'x\\,dx = \\frac{1}{2}\\,du' },
            ],
          },
          {
            id: 'ex-usub-1-s2',
            title: 'Substitusi ke integral lalu integralkan terhadap $u$',
            math: '\\int \\cos(u)\\cdot \\frac{1}{2}\\,du = \\frac{1}{2}\\sin(u) + C',
            why: 'Semua $x$ sudah hilang sehingga integral menyusut menjadi rumus dasar $\\int \\cos u\\,du$.',
            breakdown: [
              { label: 'Keluarkan konstanta $\\frac{1}{2}$', math: '\\frac{1}{2}\\int \\cos u\\,du = \\frac{1}{2}\\sin u + C' },
            ],
          },
          {
            id: 'ex-usub-1-s3',
            title: 'Kembalikan $u$ menjadi variabel awal $x$',
            math: '\\frac{1}{2}\\sin(x^2) + C',
            why: 'Untuk integral tak tentu, jawaban akhir wajib dinyatakan kembali dalam variabel soal ($x$).',
            breakdown: [
              { label: 'Substitusi balik', math: 'u = x^2 \\implies \\frac{1}{2}\\sin(x^2) + C' },
            ],
            pitfall: 'Sering lupa mengembalikan $u$ ke $x$ setelah selesai mengintegralkan.',
          },
        ],
      },
      {
        id: 'ex-usub-2',
        label: 'Varian Substitusi Cerdik',
        problemLatex: '\\int x\\sqrt{x+2}\\,dx',
        answerLatex: '\\frac{2}{5}(x+2)^{5/2} - \\frac{4}{3}(x+2)^{3/2} + C',
        summaryHint: 'Misalkan $u = x+2$, lalu ganti $x$ di luar menjadi $u - 2$.',
        steps: [
          {
            id: 'ex-usub-2-s1',
            title: 'Misalkan $u = x + 2$ dan nyatakan $x$ dalam $u$',
            math: 'u = x+2 \\implies x = u - 2, \\quad dx = du',
            why: 'Menghilangkan penjumlahan di dalam akar membuat pangkat pecahan mudah dikalikan masuk.',
            breakdown: [
              { label: 'Diferensial', math: 'du = 1\\,dx \\implies dx = du' },
              { label: 'Ubah $x$ tersisa', math: 'u = x + 2 \\implies x = u - 2' },
            ],
          },
          {
            id: 'ex-usub-2-s2',
            title: 'Ubah integral ke $u$ dan kalikan masuk',
            math: '\\int (u - 2)u^{1/2}\\,du = \\int \\left(u^{3/2} - 2u^{1/2}\\right)\\,du',
            why: 'Bentuk akar di luar tanda kurung tunggal kini dapat didistribusikan menjadi dua suku pangkat biasa.',
            breakdown: [
              { label: 'Perkalian eksponen', math: 'u^1 \\cdot u^{1/2} = u^{1+1/2} = u^{3/2}' },
            ],
          },
          {
            id: 'ex-usub-2-s3',
            title: 'Integralkan lalu kembalikan $u = x + 2$',
            math: '\\frac{2}{5}u^{5/2} - \\frac{4}{3}u^{3/2} + C = \\frac{2}{5}(x+2)^{5/2} - \\frac{4}{3}(x+2)^{3/2} + C',
            why: 'Terapkan aturan pangkat pecahan: membagi dengan $\\frac{5}{2}$ sama dengan mengali $\\frac{2}{5}$.',
            breakdown: [
              { label: 'Suku pertama', math: '\\frac{u^{3/2+1}}{3/2+1} = \\frac{u^{5/2}}{5/2} = \\frac{2}{5}u^{5/2}' },
              { label: 'Suku kedua', math: '-2\\cdot\\frac{u^{1/2+1}}{1/2+1} = -2\\cdot\\frac{2}{3}u^{3/2} = -\\frac{4}{3}u^{3/2}' },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'integral-parsial',
    code: '2.2',
    partId: 'bagian-2',
    title: 'Metode Integral Parsial (LIATE)',
    shortSubtitle: 'Kebalikan dari Aturan Perkalian (Product Rule)',
    patternCue: 'Perkalian dua jenis fungsi berbeda (tak bisa $u$-sub), atau fungsi tunggal $\\ln x$, $\\arctan x$, $\\arcsin x$.',
    canonicalLatex: '\\int u\\,dv = u\\,v - \\int v\\,du',
    keywords: ['parsial', 'liate', 'ilate', 'tabulasi', 'tanzalin', 'siklik', 'ln x', 'arctan', 'e^x sin x'],
    recognitionCues: [
      'Perkalian dua kelas fungsi berbeda: misal polinom $\\times$ eksponen, polinom $\\times$ trig, atau eksponen $\\times$ trig.',
      'Fungsi tunggal yang tidak ada di tabel dasar seperti $\\int \\ln x\\,dx$, $\\int \\arctan x\\,dx$, atau $\\int \\arcsin x\\,dx$ (jadikan $dv = dx$).',
      'Urutan prioritas memilih $u$ mengikuti akronim LIATE: Logaritma $\\to$ Invers Trig $\\to$ Aljabar $\\to$ Trigonometri $\\to$ Eksponensial.',
    ],
    classifications: [
      {
        caseLabel: 'Prioritas LIATE',
        conditionLatex: '\\text{L} \\succ \\text{I} \\succ \\text{A} \\succ \\text{T} \\succ \\text{E}',
        actionLatex: 'u = \\text{yang lebih dulu di LIATE}',
        actionText: 'Logaritma ($\\ln x$) · Invers Trig ($\\arctan x$) · Aljabar ($x^n$) · Trig ($\\sin x$) · Eksponen ($e^x$). Sisanya jadi $dv$.',
      },
      {
        caseLabel: 'Fungsi Tunggal Khusus',
        conditionLatex: '\\int \\ln x\\,dx,\\; \\int \\arctan x\\,dx',
        actionLatex: 'u = \\ln x,\\quad dv = 1\\,dx',
        actionText: 'Pilih fungsinya sebagai $u$ (karena turunannya jadi aljabar sederhana) dan $dv = dx$.',
      },
      {
        caseLabel: 'Parsial Berulang (Tabulasi / Tanzalin)',
        conditionLatex: '\\int x^3 e^{2x}\\,dx',
        actionLatex: '\\text{Kolom } D \\;(u \\to 0) \\;\\times\\; \\text{Kolom } I \\;(dv)',
        actionText: 'Cepat untuk Polinom pangkat tinggi $\\times$ Eksponen/Trig. Kalikan diagonal dengan tanda selang-seling ($+, -, +, -$).',
      },
      {
        caseLabel: 'Parsial Siklik (Berputar)',
        conditionLatex: '\\int e^x \\sin x\\,dx',
        actionLatex: 'I = \\dots - I \\implies 2I = \\dots',
        actionText: 'Lakukan parsial 2 kali (konsisten pilih $u$!) hingga muncul soal awal $I$ di ruas kanan, lalu pindah ruas.',
      },
    ],
    examTip: 'Pada parsial siklik, JANGAN menukar jenis pilihan $u$ pada putaran kedua — jika putaran 1 $u =$ trig, putaran 2 wajib $u =$ trig lagi, kalau tidak integral kembali ke $0 = 0$.',
    examples: [
      {
        id: 'ex-parsial-1',
        label: 'Fungsi Tunggal ($\\ln x$)',
        problemLatex: '\\int \\ln x\\,dx',
        answerLatex: 'x\\ln x - x + C',
        summaryHint: 'Gunakan LIATE: pilih $u = \\ln x$ dan $dv = dx$.',
        steps: [
          {
            id: 'ex-parsial-1-s1',
            title: 'Tentukan $u$, $dv$, $du$, dan $v$',
            math: 'u = \\ln x \\implies du = \\frac{1}{x}\\,dx, \\qquad dv = dx \\implies v = x',
            why: 'Logaritma berada di urutan paling atas LIATE dan turunannya ($\\frac{1}{x}$) meniadakan $v = x$.',
            breakdown: [
              { label: 'Turunan $u$', math: '\\frac{d}{dx}(\\ln x) = \\frac{1}{x}' },
              { label: 'Integral $dv$', math: 'v = \\int 1\\,dx = x' },
            ],
          },
          {
            id: 'ex-parsial-1-s2',
            title: 'Masukkan ke rumus $uv - \\int v\\,du$ dan selesaikan',
            math: 'x\\ln x - \\int x \\cdot \\frac{1}{x}\\,dx = x\\ln x - \\int 1\\,dx = x\\ln x - x + C',
            why: 'Faktor $x$ dan $\\frac{1}{x}$ saling mencoret sehingga integral sisanya tinggal $\\int 1\\,dx$.',
            breakdown: [
              { label: 'Sederhanakan integrand baru', math: 'x \\cdot \\frac{1}{x} = 1' },
              { label: 'Hasil akhir', math: 'x\\ln x - x + C' },
            ],
          },
        ],
      },
      {
        id: 'ex-parsial-2',
        label: 'Parsial Siklik',
        problemLatex: 'I = \\int e^x \\sin x\\,dx',
        answerLatex: '\\frac{e^x(\\sin x - \\cos x)}{2} + C',
        summaryHint: 'Lakukan parsial 2 kali secara konsisten, lalu pindahkan $I$ ke ruas kiri.',
        steps: [
          {
            id: 'ex-parsial-2-s1',
            title: 'Parsial pertama: $u = \\sin x$, $dv = e^x\\,dx$',
            math: 'I = e^x \\sin x - \\int e^x \\cos x\\,dx',
            why: 'Menurut LIATE, Trigonometri (T) mendahului Eksponensial (E).',
            breakdown: [
              { label: 'Komponen putaran 1', math: 'u = \\sin x \\Rightarrow du = \\cos x\\,dx;\\quad dv = e^x\\,dx \\Rightarrow v = e^x' },
              { label: 'Rumus $uv - \\int v\\,du$', math: 'e^x\\sin x - \\int e^x\\cos x\\,dx' },
            ],
          },
          {
            id: 'ex-parsial-2-s2',
            title: 'Parsial kedua pada $\\int e^x \\cos x\\,dx$ (tetap $u =$ trig)',
            math: '\\int e^x \\cos x\\,dx = e^x \\cos x + \\int e^x \\sin x\\,dx = e^x \\cos x + I',
            why: 'Konsisten memilih $u = \\cos x$ memunculkan kembali bentuk soal awal $I = \\int e^x \\sin x\\,dx$.',
            breakdown: [
              { label: 'Komponen putaran 2', math: 'u = \\cos x \\Rightarrow du = -\\sin x\\,dx;\\quad dv = e^x\\,dx \\Rightarrow v = e^x' },
              { label: 'Tanda minus ganda', math: 'e^x\\cos x - \\int e^x(-\\sin x)\\,dx = e^x\\cos x + \\int e^x\\sin x\\,dx' },
            ],
          },
          {
            id: 'ex-parsial-2-s3',
            title: 'Substitusi kembali, pindah ruas, dan bagi $2$',
            math: 'I = e^x\\sin x - (e^x\\cos x + I) \\implies 2I = e^x(\\sin x - \\cos x) \\implies I = \\frac{e^x(\\sin x - \\cos x)}{2} + C',
            why: 'Integral kini selesai secara aljabar tanpa perlu mengulang parsial selamanya.',
            breakdown: [
              { label: 'Buka tanda kurung', math: 'I = e^x\\sin x - e^x\\cos x - I' },
              { label: 'Jumlahkan $I$ di kedua ruas', math: 'I + I = 2I = e^x(\\sin x - \\cos x)' },
            ],
            pitfall: 'Hati-hati dengan tanda minus di depan kurung $-(e^x \\cos x + I)$. Jika lupa tanda kurung, $-I$ jadi $+I$ dan langsung saling habis!',
          },
        ],
      },
      {
        id: 'ex-parsial-3',
        label: 'Tabulasi / Tanzalin',
        problemLatex: '\\int x^2 e^{2x}\\,dx',
        answerLatex: '\\frac{1}{2}x^2 e^{2x} - \\frac{1}{2}x e^{2x} + \\frac{1}{4}e^{2x} + C',
        summaryHint: 'Turunkan $x^2$ sampai $0$, integralkan $e^{2x}$ sejajar, lalu kalikan diagonal ($+, -, +$).',
        steps: [
          {
            id: 'ex-parsial-3-s1',
            title: 'Susun kolom Turunan ($D$) hingga $0$ dan Integral ($I$)',
            math: 'D:\\; x^2 \\to 2x \\to 2 \\to 0 \\qquad|\\qquad I:\\; e^{2x} \\to \\frac{1}{2}e^{2x} \\to \\frac{1}{4}e^{2x} \\to \\frac{1}{8}e^{2x}',
            why: 'Karena polinom $x^2$ habis diturunkan dalam 3 langkah, tabel Tanzalin menghemat 2 kali proses parsial manual.',
            breakdown: [
              { label: 'Aturan cepat $\\int e^{kx}\\,dx$', math: '\\int e^{2x}\\,dx = \\frac{1}{2}e^{2x},\\; \\text{ulang lagi } \\frac{1}{4}e^{2x},\\; \\frac{1}{8}e^{2x}' },
            ],
          },
          {
            id: 'ex-parsial-3-s2',
            title: 'Kalikan diagonal ke kanan-bawah dengan tanda $+, -, +$',
            math: '+(x^2)\\left(\\frac{1}{2}e^{2x}\\right) - (2x)\\left(\\frac{1}{4}e^{2x}\\right) + (2)\\left(\\frac{1}{8}e^{2x}\\right) + C',
            why: 'Setiap baris diagonal mewakili satu putaran $uv - \\int v\\,du$.',
            breakdown: [
              { label: 'Sederhanakan koefisien', math: '\\frac{1}{2}x^2 e^{2x} - \\frac{1}{2}x e^{2x} + \\frac{1}{4}e^{2x} + C' },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'integral-trigonometri',
    code: '2.3',
    partId: 'bagian-2',
    title: 'Integral Fungsi Trigonometri',
    shortSubtitle: 'Tipe A (sin–cos), Tipe B (tan–sec), Tipe C (beda sudut)',
    patternCue: 'Perkalian atau pangkat fungsi trigonometri — strategi ditentukan oleh pangkat ganjil/genap atau beda sudut.',
    canonicalLatex: '\\int \\sin^m x \\cos^n x\\,dx \\quad|\\quad \\int \\tan^m x \\sec^n x\\,dx',
    keywords: ['trigonometri', 'sin', 'cos', 'tan', 'sec', 'ganjil', 'genap', 'setengah sudut', 'beda sudut'],
    recognitionCues: [
      'Tipe A ($\\sin^m x \\cos^n x$): cek apakah ada pangkat ganjil positif (sisihkan satu faktor untuk $du$) atau keduanya genap (pakai rumus setengah sudut).',
      'Tipe B ($\\tan^m x \\sec^n x$, identik untuk $\\cot$–$\\csc$): cek pangkat $\\sec x$ genap (sisihkan $\\sec^2 x\\,dx$) atau pangkat $\\tan x$ ganjil (sisihkan $\\sec x \\tan x\\,dx$).',
      'Tipe C (beda sudut seperti $\\sin(mx)\\cos(nx)$): wajib ubah memakai identitas perkalian ke penjumlahan.',
    ],
    classifications: [
      {
        caseLabel: 'Tipe A1 — Pangkat $\\sin$/$\\cos$ GANJIL',
        conditionLatex: 'm \\text{ atau } n \\text{ ganjil positif}',
        actionLatex: '\\sin^2 x + \\cos^2 x = 1',
        actionText: 'Sisihkan $1$ faktor dari yang berpangkat ganjil sebagai $du$, ubah sisa genapnya ke pasangan fungsi lain, lalu $u$-sub.',
      },
      {
        caseLabel: 'Tipe A2 — Keduanya GENAP',
        conditionLatex: 'm \\text{ dan } n \\text{ genap (mis. } \\sin^2 x)',
        actionLatex: '\\sin^2 x = \\frac{1-\\cos 2x}{2},\\; \\cos^2 x = \\frac{1+\\cos 2x}{2}',
        actionText: 'Wajib pakai identitas penurun pangkat (setengah sudut).',
      },
      {
        caseLabel: 'Tipe B1 — Pangkat $\\sec$ GENAP',
        conditionLatex: '\\int \\tan^m x \\sec^{2k} x\\,dx',
        actionLatex: 'u = \\tan x,\\; du = \\sec^2 x\\,dx',
        actionText: 'Pisahkan $\\sec^2 x\\,dx$ untuk $du$; ubah sisa $\\sec^2 x$ menjadi $1 + \\tan^2 x$.',
      },
      {
        caseLabel: 'Tipe B2 — Pangkat $\\tan$ GANJIL',
        conditionLatex: '\\int \\tan^{2k+1} x \\sec^n x\\,dx',
        actionLatex: 'u = \\sec x,\\; du = \\sec x\\tan x\\,dx',
        actionText: 'Pisahkan $\\sec x\\tan x\\,dx$ untuk $du$; ubah sisa $\\tan^2 x$ menjadi $\\sec^2 x - 1$.',
      },
      {
        caseLabel: 'Tipe B3 — $\\tan$ GENAP & $\\sec$ GANJIL',
        conditionLatex: '\\text{Misal } \\int \\sec^3 x\\,dx',
        actionLatex: '\\text{Ubah ke } \\sec x \\to \\text{Parsial Siklik}',
        actionText: 'Tulis $\\sec^3 x = \\sec x \\cdot \\sec^2 x$, lalu selesaikan memakai Integral Parsial Siklik.',
      },
      {
        caseLabel: 'Tipe C — Beda Sudut ($mx$, $nx$)',
        conditionLatex: '\\sin(mx)\\cos(nx),\\; \\sin(mx)\\sin(nx),\\; \\cos(mx)\\cos(nx)',
        actionLatex: '\\sin A\\cos B = \\frac{1}{2}[\\sin(A+B)+\\sin(A-B)]',
        actionText: 'Gunakan identitas perkalian ke penjumlahan: $\\sin A\\sin B = \\frac{1}{2}[\\cos(A-B)-\\cos(A+B)]$, $\\cos A\\cos B = \\frac{1}{2}[\\cos(A-B)+\\cos(A+B)]$.',
      },
    ],
    examTip: 'Hafalkan hasil klasik $\\int \\sec x\\,dx = \\ln|\\sec x + \\tan x| + C$, sering muncul di akhir Tipe B3 dan Substitusi Trigonometri.',
    examples: [
      {
        id: 'ex-trig-1',
        label: 'Tipe A1 — Pangkat Ganjil',
        problemLatex: '\\int \\sin^3 x \\cos^2 x\\,dx',
        answerLatex: '-\\frac{1}{3}\\cos^3 x + \\frac{1}{5}\\cos^5 x + C',
        summaryHint: 'Pangkat $\\sin$ ganjil ($3$): sisihkan satu $\\sin x$ untuk $du$, ubah $\\sin^2 x$ menjadi $1 - \\cos^2 x$.',
        steps: [
          {
            id: 'ex-trig-1-s1',
            title: 'Sisihkan satu $\\sin x$ dan ubah $\\sin^2 x = 1 - \\cos^2 x$',
            math: '\\int (1 - \\cos^2 x)\\cos^2 x \\cdot \\sin x\\,dx',
            why: 'Menyisihkan $\\sin x$ menyediakan faktor untuk $du$ saat kita memilih $u = \\cos x$.',
            breakdown: [
              { label: 'Pecah pangkat', math: '\\sin^3 x = \\sin^2 x \\cdot \\sin x = (1 - \\cos^2 x)\\sin x' },
            ],
          },
          {
            id: 'ex-trig-1-s2',
            title: 'Substitusi $u = \\cos x$, $du = -\\sin x\\,dx$',
            math: '-\\int (1 - u^2)u^2\\,du = -\\int (u^2 - u^4)\\,du',
            why: 'Semua fungsi trigonometri kini berubah menjadi polinom biasa dalam $u$.',
            breakdown: [
              { label: 'Tanda minus $du$', math: 'du = -\\sin x\\,dx \\implies \\sin x\\,dx = -du' },
              { label: 'Kali masuk', math: '(1-u^2)u^2 = u^2 - u^4' },
            ],
          },
          {
            id: 'ex-trig-1-s3',
            title: 'Integralkan dan kembalikan $u = \\cos x$',
            math: '-\\left(\\frac{u^3}{3} - \\frac{u^5}{5}\\right) + C = -\\frac{1}{3}\\cos^3 x + \\frac{1}{5}\\cos^5 x + C',
            why: 'Distribusikan tanda minus ke kedua suku lalu kembalikan ke variabel $x$.',
            breakdown: [
              { label: 'Distribusi tanda minus', math: '-\\frac{u^3}{3} + \\frac{u^5}{5}' },
            ],
          },
        ],
      },
      {
        id: 'ex-trig-2',
        label: 'Tipe A2 — Pangkat Genap',
        problemLatex: '\\int \\sin^2 x\\,dx',
        answerLatex: '\\frac{x}{2} - \\frac{\\sin 2x}{4} + C',
        summaryHint: 'Tidak ada pangkat ganjil — turunkan pangkat dengan rumus setengah sudut.',
        steps: [
          {
            id: 'ex-trig-2-s1',
            title: 'Gunakan identitas setengah sudut',
            math: '\\int \\frac{1 - \\cos 2x}{2}\\,dx = \\frac{1}{2}\\int (1 - \\cos 2x)\\,dx',
            why: 'Mengubah kuadrat menjadi $\\cos 2x$ berpangkat satu yang bisa diintegralkan langsung.',
            breakdown: [
              { label: 'Identitas', math: '\\sin^2 x = \\frac{1 - \\cos 2x}{2}' },
            ],
          },
          {
            id: 'ex-trig-2-s2',
            title: 'Integralkan suku demi suku',
            math: '\\frac{1}{2}\\left(x - \\frac{\\sin 2x}{2}\\right) + C = \\frac{x}{2} - \\frac{\\sin 2x}{4} + C',
            why: 'Integral $\\cos(2x)$ menghasilkan $\\frac{1}{2}\\sin(2x)$ karena faktor koefisien sudut $2$.',
            breakdown: [
              { label: 'Substitusi kecil', math: '\\int \\cos(2x)\\,dx = \\frac{1}{2}\\sin(2x)' },
            ],
          },
        ],
      },
      {
        id: 'ex-trig-3',
        label: 'Tipe B1 — Pangkat $\\sec$ Genap',
        problemLatex: '\\int \\tan^3 x \\sec^4 x\\,dx',
        answerLatex: '\\frac{1}{4}\\tan^4 x + \\frac{1}{6}\\tan^6 x + C',
        summaryHint: 'Pangkat $\\sec$ genap ($4$): simpan $\\sec^2 x\\,dx$ untuk $du$, ubah $\\sec^2 x$ sisanya ke $\\tan x$.',
        steps: [
          {
            id: 'ex-trig-3-s1',
            title: 'Pisahkan $\\sec^2 x$ dan ubah $\\sec^2 x$ sisanya menjadi $1 + \\tan^2 x$',
            math: '\\int \\tan^3 x (1 + \\tan^2 x)\\sec^2 x\\,dx',
            why: 'Karena turunan $\\tan x$ adalah $\\sec^2 x$, memisahkan $\\sec^2 x\\,dx$ membuka jalan bagi $u = \\tan x$.',
            breakdown: [
              { label: 'Pecah $\\sec^4 x$', math: '\\sec^4 x = \\sec^2 x \\cdot \\sec^2 x = (1 + \\tan^2 x)\\sec^2 x' },
            ],
          },
          {
            id: 'ex-trig-3-s2',
            title: 'Substitusi $u = \\tan x$, $du = \\sec^2 x\\,dx$ lalu integralkan',
            math: '\\int (u^3 + u^5)\\,du = \\frac{1}{4}u^4 + \\frac{1}{6}u^6 + C = \\frac{1}{4}\\tan^4 x + \\frac{1}{6}\\tan^6 x + C',
            why: 'Integrand menjadi polinom sederhana $u^3 + u^5$.',
            breakdown: [
              { label: 'Kali masuk', math: 'u^3(1 + u^2) = u^3 + u^5' },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'substitusi-trigonometri',
    code: '2.4',
    partId: 'bagian-2',
    title: 'Metode Substitusi Trigonometri',
    shortSubtitle: 'Menghilangkan bentuk akar kuadrat lewat segitiga siku-siku',
    patternCue: 'Mengandung bentuk $\\sqrt{a^2-x^2}$, $\\sqrt{a^2+x^2}$, $\\sqrt{x^2-a^2}$, atau pangkat $\\frac{3}{2}$ yang tak bisa $u$-sub biasa.',
    canonicalLatex: '\\sqrt{a^2 - x^2},\\; \\sqrt{a^2 + x^2},\\; \\sqrt{x^2 - a^2}',
    keywords: ['substitusi trigonometri', 'akar', 'segitiga', 'kuadrat sempurna', 'a^2-x^2', 'a^2+x^2', 'x^2-a^2'],
    recognitionCues: [
      'Muncul akar kuadrat atau pangkat pecahan $(\\dots)^{3/2}$ berisi jumlah atau selisih dua kuadrat tanpa faktor $x$ di luar untuk $u$-sub.',
      'Jika di dalam akar ada bentuk kuadrat lengkap seperti $\\sqrt{x^2 + 4x + 8}$, lengkapi kuadrat sempurna dulu menjadi $\\sqrt{(x+2)^2 + 2^2}$.',
      'Setelah selesai mengintegralkan dalam $\\theta$, gambar segitiga siku-siku untuk mengembalikan hasil ke $x$.',
    ],
    classifications: [
      {
        caseLabel: 'Bentuk 1: $\\sqrt{a^2 - x^2}$',
        conditionLatex: '\\sqrt{a^2 - x^2}',
        actionLatex: 'x = a\\sin\\theta,\\; dx = a\\cos\\theta\\,d\\theta',
        actionText: 'Akar menyederhana menjadi $a\\cos\\theta$ (pakai $1 - \\sin^2\\theta = \\cos^2\\theta$).',
      },
      {
        caseLabel: 'Bentuk 2: $\\sqrt{a^2 + x^2}$',
        conditionLatex: '\\sqrt{a^2 + x^2}',
        actionLatex: 'x = a\\tan\\theta,\\; dx = a\\sec^2\\theta\\,d\\theta',
        actionText: 'Akar menyederhana menjadi $a\\sec\\theta$ (pakai $1 + \\tan^2\\theta = \\sec^2\\theta$).',
      },
      {
        caseLabel: 'Bentuk 3: $\\sqrt{x^2 - a^2}$',
        conditionLatex: '\\sqrt{x^2 - a^2}',
        actionLatex: 'x = a\\sec\\theta,\\; dx = a\\sec\\theta\\tan\\theta\\,d\\theta',
        actionText: 'Akar menyederhana menjadi $a\\tan\\theta$ (pakai $\\sec^2\\theta - 1 = \\tan^2\\theta$).',
      },
      {
        caseLabel: 'Trik Kuadrat Sempurna',
        conditionLatex: '\\sqrt{x^2 + 4x + 8}',
        actionLatex: '\\sqrt{(x+2)^2 + 2^2} \\implies x+2 = 2\\tan\\theta',
        actionText: 'Tarik setengah koefisien $x$ untuk membentuk $(x + p)^2 \\pm q^2$ sebelum memilih substitusi.',
      },
    ],
    diagram: 'trig-triangles',
    examTip: 'Jangan lupa mengganti $dx$! Banyak yang sudah mengganti $x$ tetapi lupa mengalikan dengan $dx = a\\cos\\theta\\,d\\theta$ atau $a\\sec^2\\theta\\,d\\theta$.',
    examples: [
      {
        id: 'ex-trigsub-1',
        label: 'Bentuk $(x^2 + a^2)^{3/2}$ & Segitiga Siku-Siku',
        problemLatex: '\\int \\frac{dx}{(x^2 + 4)^{3/2}}',
        answerLatex: '\\frac{x}{4\\sqrt{x^2 + 4}} + C',
        summaryHint: 'Bentuk $x^2 + 2^2$ memakai $x = 2\\tan\\theta$, lalu kembalikan $\\sin\\theta$ lewat segitiga siku-siku.',
        steps: [
          {
            id: 'ex-trigsub-1-s1',
            title: 'Tetapkan substitusi $x = 2\\tan\\theta$ dan cari $dx$ serta $(x^2+4)^{3/2}$',
            math: 'x = 2\\tan\\theta,\\quad dx = 2\\sec^2\\theta\\,d\\theta,\\quad (x^2+4)^{3/2} = 8\\sec^3\\theta',
            why: 'Karena berbentuk $x^2 + a^2$ dengan $a = 2$, substitusi $\\tan\\theta$ menghilangkan pangkat pecahan.',
            breakdown: [
              { label: 'Bentuk dalam kurung', math: 'x^2 + 4 = 4\\tan^2\\theta + 4 = 4(1 + \\tan^2\\theta) = 4\\sec^2\\theta' },
              { label: 'Pangkatkan $\\frac{3}{2}$', math: '(4\\sec^2\\theta)^{3/2} = (2\\sec\\theta)^3 = 8\\sec^3\\theta' },
            ],
          },
          {
            id: 'ex-trigsub-1-s2',
            title: 'Substitusi ke integral dan sederhanakan',
            math: '\\int \\frac{2\\sec^2\\theta\\,d\\theta}{8\\sec^3\\theta} = \\frac{1}{4}\\int \\frac{1}{\\sec\\theta}\\,d\\theta = \\frac{1}{4}\\int \\cos\\theta\\,d\\theta',
            why: '$\\sec^2\\theta$ di pembilang mencoret $\\sec^3\\theta$ di penyebut menyisakan $\\frac{1}{\\sec\\theta} = \\cos\\theta$.',
            breakdown: [
              { label: 'Konstanta', math: '\\frac{2}{8} = \\frac{1}{4}' },
              { label: 'Identitas resiprokal', math: '\\frac{1}{\\sec\\theta} = \\cos\\theta' },
            ],
          },
          {
            id: 'ex-trigsub-1-s3',
            title: 'Integralkan dalam $\\theta$ lalu kembalikan ke $x$ dengan segitiga',
            math: '\\frac{1}{4}\\sin\\theta + C = \\frac{1}{4}\\cdot \\frac{x}{\\sqrt{x^2+4}} + C = \\frac{x}{4\\sqrt{x^2+4}} + C',
            why: 'Dari $\\tan\\theta = \\frac{x}{2}$, sisi depan $= x$, sisi samping $= 2$, maka sisi miring $= \\sqrt{x^2+4}$.',
            breakdown: [
              { label: 'Integral $\\cos\\theta$', math: '\\frac{1}{4}\\int \\cos\\theta\\,d\\theta = \\frac{1}{4}\\sin\\theta + C' },
              { label: 'Baca rasio $\\sin\\theta$ dari segitiga', math: '\\sin\\theta = \\frac{\\text{depan}}{\\text{miring}} = \\frac{x}{\\sqrt{x^2+4}}' },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'pecahan-parsial',
    code: '2.5',
    partId: 'bagian-2',
    title: 'Integral Fungsi Rasional (Pecahan Parsial)',
    shortSubtitle: 'Dekomposisi pecahan dua polinomial P(x)/Q(x)',
    patternCue: 'Pecahan dua polinomial $\\frac{P(x)}{Q(x)}$. Wajib cek derajat dulu, lalu faktorkan penyebut $Q(x)$.',
    canonicalLatex: '\\int \\frac{P(x)}{Q(x)}\\,dx \\quad (\\deg P < \\deg Q)',
    keywords: ['pecahan parsial', 'rasional', 'polinomial', 'porogapit', 'faktor linear', 'kuadrat tak tereduksi'],
    recognitionCues: [
      'Pembilang $P(x)$ dan penyebut $Q(x)$ sama-sama polinomial murni tanpa akar maupun trigonometri.',
      'Langkah Wajib #1: jika $\\deg P \\ge \\deg Q$, lakukan pembagian polinomial (porogapit) terlebih dahulu.',
      'Langkah Wajib #2: faktorkan penyebut $Q(x)$ lalu cocokkan ke 4 kasus dekomposisi pecahan parsial.',
    ],
    classifications: [
      {
        caseLabel: 'Kasus 1 — Linear Berbeda',
        conditionLatex: '(ax+b)',
        actionLatex: '\\frac{A}{ax+b}',
        actionText: 'Satu konstanta di pembilang untuk tiap faktor linear unik. Hasil integralnya berbentuk $\\ln|ax+b|$.',
      },
      {
        caseLabel: 'Kasus 2 — Linear Berulang',
        conditionLatex: '(ax+b)^k',
        actionLatex: '\\frac{A_1}{ax+b} + \\frac{A_2}{(ax+b)^2} + \\dots + \\frac{A_k}{(ax+b)^k}',
        actionText: 'Wajib tulis semua pangkat dari $1$ sampai $k$.',
      },
      {
        caseLabel: 'Kasus 3 — Kuadrat Tak Tereduksi ($D < 0$)',
        conditionLatex: '(ax^2+bx+c)',
        actionLatex: '\\frac{Ax + B}{ax^2+bx+c}',
        actionText: 'Pembilang berupa linear $Ax + B$. Nanti dipecah menjadi bagian turunan penyebut ($\\to \\ln$) dan konstanta ($\\to \\arctan$).',
      },
      {
        caseLabel: 'Kasus 4 — Kuadrat Berulang',
        conditionLatex: '(ax^2+bx+c)^k',
        actionLatex: '\\frac{A_1x+B_1}{ax^2+bx+c} + \\dots + \\frac{A_kx+B_k}{(ax^2+bx+c)^k}',
        actionText: 'Gabungan aturan berulang dengan pembilang linear pada setiap pangkat.',
      },
    ],
    examTip: 'Gunakan metode "tutup jari" (Heaviside / substitusi akar pembuat nol) untuk mencari $A, B$ jauh lebih cepat daripada menyamakan koefisien SPL.',
    examples: [
      {
        id: 'ex-pp-1',
        label: 'Faktor Linear Berbeda',
        problemLatex: '\\int \\frac{5x - 3}{x^2 - 2x - 3}\\,dx',
        answerLatex: '3\\ln|x - 3| + 2\\ln|x + 1| + C',
        summaryHint: 'Derajat $1 < 2$ (aman), faktorkan penyebut menjadi $(x-3)(x+1)$, lalu cari $A$ dan $B$.',
        steps: [
          {
            id: 'ex-pp-1-s1',
            title: 'Cek derajat & faktorkan penyebut menjadi pecahan parsial',
            math: '\\frac{5x - 3}{(x - 3)(x + 1)} = \\frac{A}{x - 3} + \\frac{B}{x + 1}',
            why: 'Derajat pembilang ($1$) lebih kecil dari penyebut ($2$), jadi tidak perlu porogapit. Penyebut pecah menjadi dua faktor linear berbeda.',
            breakdown: [
              { label: 'Faktorisasi', math: 'x^2 - 2x - 3 = (x - 3)(x + 1)' },
              { label: 'Samakan penyebut', math: '5x - 3 = A(x + 1) + B(x - 3)' },
            ],
          },
          {
            id: 'ex-pp-1-s2',
            title: 'Cari nilai $A$ dan $B$ dengan substitusi pembuat nol',
            math: 'x = 3 \\implies A = 3, \\qquad x = -1 \\implies B = 2',
            why: 'Memilih nilai $x$ pembuat nol langsung menghilangkan salah satu konstanta sehingga tidak perlu eliminasi SPL.',
            breakdown: [
              { label: 'Masukkan $x = 3$', math: '5(3) - 3 = A(3+1) + B(0) \\implies 12 = 4A \\implies A = 3' },
              { label: 'Masukkan $x = -1$', math: '5(-1) - 3 = A(0) + B(-1-3) \\implies -8 = -4B \\implies B = 2' },
            ],
          },
          {
            id: 'ex-pp-1-s3',
            title: 'Integralkan kedua pecahan sederhana',
            math: '\\int \\left(\\frac{3}{x - 3} + \\frac{2}{x + 1}\\right)\\,dx = 3\\ln|x - 3| + 2\\ln|x + 1| + C',
            why: 'Masing-masing pecahan berbentuk $\\frac{k}{x - c}$ yang antiturunannya langsung $k\\ln|x - c|$.',
            breakdown: [
              { label: 'Cek ulang aljabar', math: '\\frac{3(x+1)+2(x-3)}{(x-3)(x+1)} = \\frac{5x-3}{x^2-2x-3} \\;\\checkmark' },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'substitusi-merasionalkan',
    code: '2.6',
    partId: 'bagian-2',
    title: 'Substitusi Merasionalkan & Weierstrass',
    shortSubtitle: 'Tipe khusus akar pangkat n dan rasional sin/cos',
    patternCue: 'Memuat akar pangkat $n$ seperti $\\sqrt[n]{ax+b}$, atau pecahan rasional $\\frac{1}{a + b\\sin x + c\\cos x}$.',
    canonicalLatex: 'u = \\sqrt[n]{ax+b} \\quad|\\quad t = \\tan\\left(\\frac{x}{2}\\right)',
    keywords: ['merasionalkan', 'weierstrass', 'akar pangkat n', 'tan(x/2)', 'rasional sin cos'],
    recognitionCues: [
      'Akar pangkat $n$ dari fungsi linear: ubah $u = \\sqrt[n]{ax+b} \\implies u^n = ax + b$ agar seluruh akar lenyap dan berubah menjadi pecahan polinomial.',
      'Pecahan fungsi trigonometri yang tak bisa dipecah biasa seperti $\\int \\frac{dx}{1 + \\sin x + \\cos x}$: pakai Substitusi Weierstrass $t = \\tan\\left(\\frac{x}{2}\\right)$.',
    ],
    classifications: [
      {
        caseLabel: 'Akar Pangkat $n$',
        conditionLatex: '\\int \\frac{dx}{x - \\sqrt{x+2}}',
        actionLatex: 'u = \\sqrt[n]{ax+b} \\implies u^n = ax+b',
        actionText: 'Nyatakan $x$ dan $dx$ dalam $u$; soal selalu berubah menjadi integral pecahan polinomial (lanjut ke Pecahan Parsial).',
      },
      {
        caseLabel: 'Substitusi Weierstrass',
        conditionLatex: '\\int \\frac{dx}{1 + \\sin x + \\cos x}',
        actionLatex: 't = \\tan\\frac{x}{2},\\; \\sin x = \\frac{2t}{1+t^2},\\; \\cos x = \\frac{1-t^2}{1+t^2},\\; dx = \\frac{2\\,dt}{1+t^2}',
        actionText: 'Mengubah semua fungsi rasional $\\sin x$ dan $\\cos x$ menjadi fungsi rasional murni dalam $t$.',
      },
    ],
    examTip: 'Bila ada dua akar berbeda pangkat dari linear yang sama (misal $\\sqrt{x}$ dan $\\sqrt[3]{x}$), pilih $u = x^{1/\\text{KPK}}$, yaitu $u = \\sqrt[6]{x}$.',
    examples: [
      {
        id: 'ex-ras-1',
        label: 'Merasionalkan Akar Linear',
        problemLatex: '\\int \\frac{dx}{x - \\sqrt{x+2}}',
        answerLatex: '\\frac{4}{3}\\ln|\\sqrt{x+2}-2| + \\frac{2}{3}\\ln|\\sqrt{x+2}+1| + C',
        summaryHint: 'Hilangkan akar dengan $u = \\sqrt{x+2}$, lalu selesaikan pecahan rasionalnya.',
        steps: [
          {
            id: 'ex-ras-1-s1',
            title: 'Misalkan $u = \\sqrt{x+2}$, nyatakan $x$ dan $dx$ dalam $u$',
            math: 'u^2 = x + 2 \\implies x = u^2 - 2,\\quad dx = 2u\\,du',
            why: 'Mengkuadratkan kedua ruas sebelum menurunkan jauh lebih bersih dibanding menurunkan akar langsung.',
            breakdown: [
              { label: 'Diferensiasi implisit', math: '2u\\,du = dx' },
              { label: 'Penyebut baru', math: 'x - \\sqrt{x+2} = (u^2 - 2) - u = u^2 - u - 2' },
            ],
          },
          {
            id: 'ex-ras-1-s2',
            title: 'Faktorkan penyebut & pecah dengan Pecahan Parsial',
            math: '\\int \\frac{2u}{(u-2)(u+1)}\\,du = \\int \\left(\\frac{4/3}{u-2} + \\frac{2/3}{u+1}\\right)\\,du',
            why: 'Soal kini murni pecahan polinomial Kasus 1 (faktor linear berbeda).',
            breakdown: [
              { label: 'Persamaan pembilang', math: '2u = A(u+1) + B(u-2)' },
              { label: 'Cari $A$ & $B$', math: 'u=2 \\Rightarrow 4=3A \\Rightarrow A=\\frac{4}{3};\\quad u=-1 \\Rightarrow -2=-3B \\Rightarrow B=\\frac{2}{3}' },
            ],
          },
          {
            id: 'ex-ras-1-s3',
            title: 'Integralkan dan kembalikan $u = \\sqrt{x+2}$',
            math: '\\frac{4}{3}\\ln|\\sqrt{x+2} - 2| + \\frac{2}{3}\\ln|\\sqrt{x+2} + 1| + C',
            why: 'Integralkan ke bentuk $\\ln$ lalu substitusi balik $u$ ke $x$.',
            breakdown: [
              { label: 'Antiturunan dalam $u$', math: '\\frac{4}{3}\\ln|u-2| + \\frac{2}{3}\\ln|u+1| + C' },
            ],
          },
        ],
      },
    ],
  },
];
