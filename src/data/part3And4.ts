import type { TopicEntry } from '../types/calculus';

export const PART_3_AND_4_TOPICS: TopicEntry[] = [
  // =========================================================================
  // BAGIAN 3: INTEGRAL TENTU & SIFAT-SIFAT KHUSUSNYA
  // =========================================================================
  {
    id: 'jumlah-riemann',
    code: '3.1',
    partId: 'bagian-3',
    title: 'Jumlah Riemann (Definisi Integral Tentu)',
    shortSubtitle: 'Taksiran persegi panjang & konversi limit sigma ke integral',
    patternCue: 'Menaksir luas pakai $n$ persegi panjang atau mengubah $\\lim_{n\\to\\infty}\\sum f(x_i)\\Delta x$ menjadi integral tentu.',
    canonicalLatex: '\\int_a^b f(x)\\,dx = \\lim_{n\\to\\infty} \\sum_{i=1}^n f(x_i)\\,\\Delta x',
    keywords: ['riemann', 'sigma', 'limit', 'partisi', 'titik tengah', 'definisi integral'],
    recognitionCues: [
      'Diminta menaksir luas dengan titik ujung kiri, titik ujung kanan, atau titik tengah (Midpoint Rule).',
      'Diberikan bentuk limit tak hingga dari notasi sigma $\\sum$ lalu diminta mengubahnya ke $\\int_a^b f(x)\\,dx$ (atau sebaliknya).',
    ],
    classifications: [
      {
        caseLabel: 'Lebar Partisi $\\Delta x$',
        conditionLatex: '\\text{Interval } [a, b] \\text{ dibagi } n',
        actionLatex: '\\Delta x = \\frac{b - a}{n},\\quad x_i = a + i\\,\\Delta x',
        actionText: 'Titik ujung kanan pakai $x_i = a + i\\Delta x$; kiri pakai $x_{i-1}$; tengah pakai $\\bar{x}_i = \\frac{1}{2}(x_{i-1} + x_i)$.',
      },
      {
        caseLabel: 'Konversi Limit Sigma $\\to$ Integral',
        conditionLatex: '\\lim_{n\\to\\infty} \\sum_{i=1}^n \\frac{1}{n} f\\!\\left(\\frac{i}{n}\\right)',
        actionLatex: '\\int_0^1 f(x)\\,dx',
        actionText: 'Identifikasi $\\frac{1}{n}$ sebagai $dx$ dan $\\frac{i}{n}$ sebagai $x$ (dengan batas $i=1 \\to 0$ dan $i=n \\to 1$).',
      },
    ],
    examples: [
      {
        id: 'ex-riemann-1',
        label: 'Ubah Limit Sigma ke Integral Tentu',
        problemLatex: '\\lim_{n\\to\\infty} \\sum_{i=1}^n \\frac{2}{n}\\left(1 + \\frac{2i}{n}\\right)^3',
        answerLatex: '\\int_1^3 x^3\\,dx = 20',
        summaryHint: 'Cocokkan $\\Delta x = \\frac{2}{n}$ dan $x_i = 1 + \\frac{2i}{n}$ untuk membaca batas $[1, 3]$.',
        steps: [
          {
            id: 'ex-riemann-1-s1',
            title: 'Identifikasi $\\Delta x$, $x_i$, dan batas $[a, b]$',
            math: '\\Delta x = \\frac{2}{n},\\quad x_i = 1 + i\\cdot\\frac{2}{n} \\implies a = 1,\\; b = 1 + 2 = 3',
            why: 'Pola baku $x_i = a + i\\Delta x$ langsung menunjukkan batas bawah $a = 1$ dan panjang interval $b - a = 2$.',
            breakdown: [
              { label: 'Saat $i = 0$', math: 'x_0 = 1 + 0 = 1 \\;(\\text{batas bawah } a)' },
              { label: 'Saat $i = n$', math: 'x_n = 1 + \\frac{2n}{n} = 3 \\;(\\text{batas atas } b)' },
            ],
          },
          {
            id: 'ex-riemann-1-s2',
            title: 'Tulis sebagai integral tentu dan hitung nilainya',
            math: '\\int_1^3 x^3\\,dx = \\left[\\frac{x^4}{4}\\right]_1^3 = \\frac{81 - 1}{4} = 20',
            why: 'Mengganti $x_i$ menjadi $x$ dan $\\Delta x$ menjadi $dx$ mengubah limit sigma menjadi integral tentu biasa.',
            breakdown: [
              { label: 'Evaluasi batas', math: '\\frac{3^4}{4} - \\frac{1^4}{4} = \\frac{81}{4} - \\frac{1}{4} = \\frac{80}{4} = 20' },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'tdk-1',
    code: '3.2',
    partId: 'bagian-3',
    title: 'Teorema Dasar Kalkulus I (Aturan Leibniz)',
    shortSubtitle: 'Turunan dari fungsi berbentuk integral',
    patternCue: 'Diminta mencari turunan $F\'(x)$ dari fungsi integral dengan variabel $x$ pada batas atas/bawahnya.',
    canonicalLatex: '\\frac{d}{dx}\\int_{h(x)}^{g(x)} f(t)\\,dt = f(g(x))\\,g\'(x) - f(h(x))\\,h\'(x)',
    keywords: ['tdk 1', 'ftc', 'leibniz', 'turunan integral', 'batas x', 'aturan rantai'],
    recognitionCues: [
      'Diminta menentukan $F\'(x)$ dari $F(x) = \\int_{h(x)}^{g(x)} f(t)\\,dt$, dan $f(t)$ sering sengaja dibuat mustahil diintegralkan (seperti $e^{t^2}$ atau $\\sin(t^3)$).',
      'JANGAN diintegralkan! Langsung terapkan rumus Aturan Rantai (Leibniz).',
    ],
    classifications: [
      {
        caseLabel: 'Batas Atas $x$, Bawah Konstanta',
        conditionLatex: 'F(x) = \\int_a^x f(t)\\,dt',
        actionLatex: 'F\'(x) = f(x)',
        actionText: 'Cukup ganti variabel $t$ dengan $x$.',
      },
      {
        caseLabel: 'Batas Atas Fungsi $g(x)$',
        conditionLatex: 'F(x) = \\int_a^{g(x)} f(t)\\,dt',
        actionLatex: 'F\'(x) = f(g(x)) \\cdot g\'(x)',
        actionText: 'Ganti $t$ dengan $g(x)$ lalu wajib kalikan turunan $g\'(x)$.',
      },
      {
        caseLabel: 'Kedua Batas Memuat $x$',
        conditionLatex: 'F(x) = \\int_{h(x)}^{g(x)} f(t)\\,dt',
        actionLatex: 'F\'(x) = f(g(x))g\'(x) - f(h(x))h\'(x)',
        actionText: 'Evaluasi batas atas dikurangi batas bawah, masing-masing dikali turunannya.',
      },
    ],
    examTip: 'Jika $x$ ada di batas BAWAH dan konstanta di ATAS, balik batasnya terlebih dahulu dengan memberi tanda minus ($-$).',
    examples: [
      {
        id: 'ex-tdk1-1',
        label: 'Kedua Batas Fungsi dari $x$',
        problemLatex: 'F(x) = \\int_{x}^{x^3} \\sqrt{1 + t^4}\\,dt, \\quad \\text{cari } F\'(x)',
        answerLatex: '3x^2\\sqrt{1 + x^{12}} - \\sqrt{1 + x^4}',
        summaryHint: 'Integrand $\\sqrt{1+t^4}$ tak punya antiturunan elementer — langsung terapkan Leibniz.',
        steps: [
          {
            id: 'ex-tdk1-1-s1',
            title: 'Identifikasi $f(t)$, $g(x)$, $h(x)$ dan turunannya',
            math: 'g(x) = x^3 \\Rightarrow g\'(x) = 3x^2, \\qquad h(x) = x \\Rightarrow h\'(x) = 1',
            why: 'Rumus TDK I hanya membutuhkan fungsi integrand serta batas atas/bawah beserta turunannya.',
            breakdown: [
              { label: 'Integrand', math: 'f(t) = \\sqrt{1 + t^4}' },
            ],
          },
          {
            id: 'ex-tdk1-1-s2',
            title: 'Substitusi langsung ke rumus $f(g(x))g\'(x) - f(h(x))h\'(x)$',
            math: 'F\'(x) = \\sqrt{1 + (x^3)^4}\\cdot (3x^2) - \\sqrt{1 + x^4}\\cdot (1) = 3x^2\\sqrt{1 + x^{12}} - \\sqrt{1 + x^4}',
            why: 'Pangkat $(x^3)^4$ disederhanakan menjadi $x^{12}$.',
            breakdown: [
              { label: 'Aturan pangkat', math: '(x^3)^4 = x^{3\\times 4} = x^{12}' },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'tdk-2',
    code: '3.3',
    partId: 'bagian-3',
    title: 'Teorema Dasar Kalkulus II & Ubah Batas u',
    shortSubtitle: 'Evaluasi batas F(b) − F(a) dengan teknik substitusi batas',
    patternCue: 'Integral tentu biasa $[a, b]$. Saat memakai substitusi $u$, ikut ubah batas $a$ dan $b$ ke nilai $u$.',
    canonicalLatex: '\\int_a^b f(g(x))\\,g\'(x)\\,dx = \\int_{g(a)}^{g(b)} f(u)\\,du',
    keywords: ['tdk 2', 'evaluasi batas', 'ubah batas', 'integral tentu', 'F(b)-F(a)'],
    recognitionCues: [
      'Cari antiturunan $F(x)$, lalu hitung $F(b) - F(a)$ (tidak perlu $+C$ karena saling meniadakan).',
      'Saat menggunakan substitusi $u$ pada integral tentu, mengubah batas $a \\to g(a)$ dan $b \\to g(b)$ mencegah kesalahan lupa substitusi balik.',
    ],
    classifications: [
      {
        caseLabel: 'Evaluasi Langsung',
        conditionLatex: '\\int_a^b f(x)\\,dx',
        actionLatex: 'F(b) - F(a)',
        actionText: 'Masukkan batas atas dulu, baru dikurangi batas bawah.',
      },
      {
        caseLabel: 'Substitusi + Ubah Batas',
        conditionLatex: 'u = g(x)',
        actionLatex: 'x=a \\to u_1 = g(a),\\quad x=b \\to u_2 = g(b)',
        actionText: 'Setelah batas diubah ke $u$, langsung hitung $F(u_2) - F(u_1)$ tanpa kembali ke $x$.',
      },
    ],
    examples: [
      {
        id: 'ex-tdk2-1',
        label: 'Ubah Batas Langsung pada $u$-Sub',
        problemLatex: '\\int_0^1 \\frac{x}{(x^2 + 1)^2}\\,dx',
        answerLatex: '\\frac{1}{4}',
        summaryHint: 'Misalkan $u = x^2 + 1$ lalu ubah batas $x \\in [0, 1]$ menjadi $u \\in [1, 2]$.',
        steps: [
          {
            id: 'ex-tdk2-1-s1',
            title: 'Tetapkan $u = x^2 + 1$ dan ubah batas bawah & atas',
            math: 'u = x^2+1,\\; x\\,dx = \\frac{1}{2}\\,du \\quad|\\quad x=0 \\Rightarrow u=1,\\; x=1 \\Rightarrow u=2',
            why: 'Mengubah batas sekaligus menjamin notasi integral konsisten (variabel $u$ dengan batas $u$).',
            breakdown: [
              { label: 'Batas baru', math: 'u_{\\text{bawah}} = 0^2+1 = 1,\\quad u_{\\text{atas}} = 1^2+1 = 2' },
            ],
          },
          {
            id: 'ex-tdk2-1-s2',
            title: 'Integralkan dan evaluasi pada batas $[1, 2]$',
            math: '\\frac{1}{2}\\int_1^2 u^{-2}\\,du = \\frac{1}{2}\\left[-\\frac{1}{u}\\right]_1^2 = \\frac{1}{2}\\left(-\\frac{1}{2} - (-1)\\right) = \\frac{1}{4}',
            why: 'Tidak perlu lagi mengubah $\\frac{1}{u}$ kembali ke $\\frac{1}{x^2+1}$.',
            breakdown: [
              { label: 'Antiturunan $u^{-2}$', math: '\\frac{u^{-2+1}}{-2+1} = -u^{-1} = -\\frac{1}{u}' },
              { label: 'Hitung selisih', math: '\\frac{1}{2}\\left(-\\frac{1}{2} + 1\\right) = \\frac{1}{2}\\cdot\\frac{1}{2} = \\frac{1}{4}' },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'nilai-mutlak-piecewise',
    code: '3.4',
    partId: 'bagian-3',
    title: 'Integral Nilai Mutlak & Fungsi Sepenggal',
    shortSubtitle: 'Cari pembuat nol, lalu pecah interval integralnya',
    patternCue: 'Terdapat tanda nilai mutlak $|g(x)|$ atau definisi fungsi bercabang (piecewise) dalam interval $[a, b]$.',
    canonicalLatex: '\\int_a^c f(x)\\,dx = \\int_a^b f(x)\\,dx + \\int_b^c f(x)\\,dx',
    keywords: ['mutlak', 'absolut', 'piecewise', 'sepenggal', 'pecah interval', 'pembuat nol'],
    recognitionCues: [
      'Fungsi mutlak $|g(x)|$ berganti tanda setiap kali $g(x) = 0$ di dalam interval $[a, b]$.',
      'Pecah interval di setiap pembuat nol yang jatuh di dalam $(a, b)$: bagian positif tetap $g(x)$, bagian negatif berubah menjadi $-g(x)$.',
    ],
    classifications: [
      {
        caseLabel: 'Langkah 1: Pembuat Nol',
        conditionLatex: 'g(x) = 0',
        actionLatex: 'c \\in (a, b)',
        actionText: 'Cari semua akar $g(x) = 0$, ambil hanya yang berada di antara $a$ dan $b$.',
      },
      {
        caseLabel: 'Langkah 2: Uji Tanda & Pecah',
        conditionLatex: '|g(x)| = \\begin{cases} g(x), & g(x) \\ge 0 \\\\ -g(x), & g(x) < 0 \\end{cases}',
        actionLatex: '\\int_a^c (\\pm g) + \\int_c^b (\\mp g)',
        actionText: 'Uji satu titik di tiap sub-interval untuk menentukan tanda $+$ atau $-$ sebelum membuka mutlak.',
      },
    ],
    examples: [
      {
        id: 'ex-mutlak-1',
        label: 'Integral Nilai Mutlak Kuadrat',
        problemLatex: '\\int_{-1}^{3} |x^2 - 4|\\,dx',
        answerLatex: '\\frac{34}{3}',
        summaryHint: 'Pembuat nol $x^2 - 4 = 0$ adalah $x = \\pm 2$; hanya $x = 2$ yang berada dalam $(-1, 3)$.',
        steps: [
          {
            id: 'ex-mutlak-1-s1',
            title: 'Cari pembuat nol dan tentukan tanda pada $[-1, 2]$ dan $[2, 3]$',
            math: 'x^2 - 4 = 0 \\implies x = -2,\\; 2 \\quad\\text{(ambil } x = 2 \\in (-1, 3)\\text{)}',
            why: '$x = -2$ berada di luar interval $[-1, 3]$, jadi interval hanya dipecah di $x = 2$.',
            breakdown: [
              { label: 'Uji $x = 0$ di $[-1, 2]$', math: '0^2 - 4 = -4 < 0 \\implies |x^2-4| = -(x^2-4) = 4 - x^2' },
              { label: 'Uji $x = 2{,}5$ di $[2, 3]$', math: '2{,}5^2 - 4 = 2{,}25 > 0 \\implies |x^2-4| = x^2 - 4' },
            ],
          },
          {
            id: 'ex-mutlak-1-s2',
            title: 'Pecah menjadi dua integral tanpa tanda mutlak',
            math: '\\int_{-1}^{2} (4 - x^2)\\,dx + \\int_{2}^{3} (x^2 - 4)\\,dx',
            why: 'Setelah tanda mutlak dibuka sesuai tanda masing-masing daerah, integral menjadi polinom biasa.',
            breakdown: [
              { label: 'Integral bagian 1', math: '\\left[4x - \\frac{x^3}{3}\\right]_{-1}^{2} = \\left(8 - \\frac{8}{3}\\right) - \\left(-4 + \\frac{1}{3}\\right) = \\frac{16}{3} + \\frac{11}{3} = 9' },
              { label: 'Integral bagian 2', math: '\\left[\\frac{x^3}{3} - 4x\\right]_{2}^{3} = (9 - 12) - \\left(\\frac{8}{3} - 8\\right) = -3 + \\frac{16}{3} = \\frac{7}{3}' },
            ],
          },
          {
            id: 'ex-mutlak-1-s3',
            title: 'Jumlahkan kedua hasil',
            math: '9 + \\frac{7}{3} = \\frac{27 + 7}{3} = \\frac{34}{3}',
            why: 'Karena integrannya $|x^2 - 4| \\ge 0$, kedua bagian harus menghasilkan nilai positif.',
            breakdown: [
              { label: 'Verifikasi', note: 'Bagian 1 $= 9$ ($>0$) dan Bagian 2 $= \\frac{7}{3}$ ($>0$). Total $= \\frac{34}{3}$.' },
            ],
            pitfall: 'Jika salah satu sub-integral menghasilkan nilai negatif, berarti tanda saat membuka nilai mutlak terbalik!',
          },
        ],
      },
    ],
  },
  {
    id: 'simetri-genap-ganjil',
    code: '3.5',
    partId: 'bagian-3',
    title: 'Trik Simetri (Fungsi Genap & Ganjil)',
    shortSubtitle: 'Jalan pintas untuk batas simetris [-a, a]',
    patternCue: 'Batas integral simetris dari $-a$ sampai $a$, sering dengan fungsi yang terlihat mustahil diintegralkan.',
    canonicalLatex: '\\int_{-a}^{a} f_{\\text{ganjil}}(x)\\,dx = 0 \\quad|\\quad \\int_{-a}^{a} f_{\\text{genap}}(x)\\,dx = 2\\int_0^a f(x)\\,dx',
    keywords: ['simetri', 'genap', 'ganjil', '-a sampai a', 'langsung 0', 'f(-x)'],
    recognitionCues: [
      'Ciri nomor 1: batas bawah dan batas atas saling berlawanan tanda, misalnya $[-2, 2]$ atau $[-\\frac{\\pi}{2}, \\frac{\\pi}{2}]$.',
      'Substitusi $x$ dengan $-x$ untuk mengecek paritas $f(-x)$ sebelum menyentuh teknik pengintegralan apa pun.',
    ],
    classifications: [],
    lookupTables: [
      {
        id: 'tbl-simetri',
        title: 'Tabel Aturan Paritas & Simetri pada [-a, a]',
        subtitle: 'Cek f(-x) sebelum memulai teknik integrasi pada batas yang saling berlawanan tanda.',
        headers: ['Jenis & Uji Paritas', 'Hasil Integral [-a, a]', 'Contoh & Sifat Perkalian'],
        rows: [
          {
            id: 'f-sim-ganjil',
            label: 'Fungsi Ganjil',
            inputLatex: 'f(-x) = -f(x)',
            outputLatex: '\\int_{-a}^{a} f(x)\\,dx = 0',
            note: 'Contoh: $x, x^3, \\sin x, \\tan x, \\cot x, \\csc x$. Syarat: kontinu di $[-a, a]$.',
          },
          {
            id: 'f-sim-genap',
            label: 'Fungsi Genap',
            inputLatex: 'f(-x) = f(x)',
            outputLatex: '\\int_{-a}^{a} f(x)\\,dx = 2\\int_{0}^{a} f(x)\\,dx',
            note: 'Contoh: konstanta, $x^2, x^4, \\cos x, \\sec x, |x|$. Batas bawah menjadi $0$.',
          },
          {
            id: 'f-sim-kali',
            label: 'Aturan Perkalian Paritas',
            inputLatex: 'f(x) \\cdot g(x)',
            outputLatex: '\\text{Genap} \\times \\text{Ganjil} = \\text{Ganjil}',
            note: 'Sedangkan $\\text{Genap} \\times \\text{Genap} = \\text{Genap}$ dan $\\text{Ganjil} \\times \\text{Ganjil} = \\text{Genap}$.',
          },
        ],
      },
    ],
    examTip: 'Pastikan $f(x)$ kontinu di $[-a, a]$! Misalnya $\\int_{-1}^{1} \\frac{1}{x}\\,dx$ BUKAN $0$, melainkan divergen (Integral Tak Wajar) karena tak terdefinisi di $x = 0$.',
    examples: [
      {
        id: 'ex-simetri-1',
        label: 'Fungsi Menyeramkan pada Batas Simetris',
        problemLatex: '\\int_{-2}^{2} x^3 \\sqrt{x^4 + \\cos x}\\,dx',
        answerLatex: '0',
        summaryHint: 'Batas $[-2, 2]$ simetris — uji $f(-x)$, ternyata fungsi ganjil!',
        steps: [
          {
            id: 'ex-simetri-1-s1',
            title: 'Uji $f(-x)$ dan periksa kekontinuan di $[-2, 2]$',
            math: 'f(-x) = (-x)^3 \\sqrt{(-x)^4 + \\cos(-x)} = -x^3 \\sqrt{x^4 + \\cos x} = -f(x)',
            why: '$(-x)^3 = -x^3$ (ganjil), sedangkan $x^4$ dan $\\cos x$ adalah fungsi genap sehingga isi akar tak berubah.',
            breakdown: [
              { label: 'Paritas $\\cos(-x)$', math: '\\cos(-x) = \\cos x \\;(\\text{genap})' },
              { label: 'Cek domain akar', note: 'Pada $[-2, 2]$, nilai $x^4 + \\cos x > 0$ selalu terpenuhi sehingga $f(x)$ kontinu di seluruh interval.' },
            ],
          },
          {
            id: 'ex-simetri-1-s2',
            title: 'Simpulkan hasil langsung $= 0$',
            math: '\\int_{-2}^{2} x^3 \\sqrt{x^4 + \\cos x}\\,dx = 0',
            why: 'Luas bertanda di sisi kiri $[-2, 0]$ tepat meniadakan sisi kanan $[0, 2]$.',
            breakdown: [
              { label: 'Teorema Simetri', math: 'f \\text{ ganjil dan kontinu di } [-a, a] \\implies \\int_{-a}^a f(x)\\,dx = 0' },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'integral-tak-wajar',
    code: '3.6',
    partId: 'bagian-3',
    title: 'Integral Tak Wajar (Improper Integrals)',
    shortSubtitle: 'Batas tak hingga atau asimtot tegak (Transisi Kalkulus 2)',
    patternCue: 'Batas mengandung $\\infty$ / $-\\infty$, ATAU fungsi punya asimtot tegak (penyebut $= 0$) di ujung/dalam interval.',
    canonicalLatex: '\\int_a^{\\infty} f(x)\\,dx = \\lim_{t\\to\\infty} \\int_a^t f(x)\\,dx',
    keywords: ['tak wajar', 'improper', 'tak hingga', 'asimtot', 'konvergen', 'divergen', 'limit'],
    recognitionCues: [
      'Tipe 1 (Batas Tak Hingga): salah satu atau kedua batas integral bernilai $\\pm\\infty$.',
      'Tipe 2 (Diskontinuitas Tak Hingga): penyebut menjadi nol di titik ujung atau di tengah interval $[a, b]$.',
      'Jika hasil limit berupa bilangan berhingga $\\to$ Konvergen; jika $\\pm\\infty$ atau tak ada $\\to$ Divergen.',
    ],
    classifications: [],
    lookupTables: [
      {
        id: 'tbl-tak-wajar',
        title: 'Tabel Definisi Limit & Uji Cepat p-Integral',
        subtitle: 'Jika hasil limit berupa bilangan berhingga maka Konvergen; jika tak hingga atau tak ada maka Divergen.',
        headers: ['Jenis / Bentuk', 'Definisi Limit / Syarat', 'Status & Catatan'],
        rows: [
          {
            id: 'f-imp-tipe1',
            label: 'Tipe 1 — Batas Tak Hingga',
            inputLatex: '\\int_a^{\\infty} f(x)\\,dx',
            outputLatex: '\\lim_{t\\to\\infty} \\int_a^t f(x)\\,dx',
            note: 'Untuk $(-\\infty, \\infty)$, pecah di titik bebas (mis. $0$): $\\int_{-\\infty}^0 + \\int_0^{\\infty}$.',
          },
          {
            id: 'f-imp-tipe2',
            label: 'Tipe 2 — Asimtot di c ∈ (a, b)',
            inputLatex: '\\lim_{x\\to c} |f(x)| = \\infty',
            outputLatex: '\\lim_{t\\to c^-} \\int_a^t f + \\lim_{s\\to c^+} \\int_s^b f',
            note: 'WAJIB pecah di titik $c$; kedua potongan harus konvergen agar totalnya konvergen.',
          },
          {
            id: 'f-imp-p-inf',
            label: 'Uji p-Integral di [1, ∞)',
            inputLatex: '\\int_1^{\\infty} \\frac{dx}{x^p}',
            outputLatex: '\\text{Konvergen} \\iff p > 1',
            note: 'Divergen jika $p \\le 1$ (termasuk $\\frac{1}{x}$). Nilai konvergennya $= \\frac{1}{p-1}$.',
          },
          {
            id: 'f-imp-p-zero',
            label: 'Uji p-Integral di (0, 1]',
            inputLatex: '\\int_0^1 \\frac{dx}{x^p}',
            outputLatex: '\\text{Konvergen} \\iff p < 1',
            note: 'Kebalikan dari $[1, \\infty)$! Divergen jika $p \\ge 1$. Nilai konvergennya $= \\frac{1}{1-p}$.',
          },
        ],
      },
    ],
    examTip: 'Jebakan paling sering: tidak menyadari adanya titik diskontinuitas di TENGAH interval (seperti $\\int_{-1}^1 \\frac{dx}{x^2}$ yang sebenarnya divergen, bukan $-2$).',
    examples: [
      {
        id: 'ex-improper-1',
        label: 'Integral Tak Wajar Tipe 1',
        problemLatex: '\\int_1^{\\infty} \\frac{1}{x^2}\\,dx',
        answerLatex: '1 \\;(\\text{Konvergen})',
        summaryHint: 'Ganti $\\infty$ dengan $t$, evaluasi integral tentu, lalu tarik limit $t \\to \\infty$.',
        steps: [
          {
            id: 'ex-improper-1-s1',
            title: 'Ubah batas $\\infty$ menjadi limit $t \\to \\infty$',
            math: '\\lim_{t\\to\\infty} \\int_1^t x^{-2}\\,dx',
            why: '$\\infty$ bukan bilangan riil sehingga tidak bisa langsung dimasukkan ke TDK II tanpa limit.',
            breakdown: [
              { label: 'Bentuk pangkat', math: '\\frac{1}{x^2} = x^{-2}' },
            ],
          },
          {
            id: 'ex-improper-1-s2',
            title: 'Hitung integral tentu lalu evaluasi limitnya',
            math: '\\lim_{t\\to\\infty} \\left[-\\frac{1}{x}\\right]_1^t = \\lim_{t\\to\\infty} \\left(-\\frac{1}{t} + 1\\right) = 0 + 1 = 1',
            why: 'Saat $t \\to \\infty$, nilai $\\frac{1}{t}$ menuju $0$ sehingga limit bernilai hingga ($1 \\to$ Konvergen).',
            breakdown: [
              { label: 'Substitusi batas', math: '\\left(-\\frac{1}{t}\\right) - \\left(-\\frac{1}{1}\\right) = 1 - \\frac{1}{t}' },
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // BAGIAN 4: APLIKASI INTEGRAL TENTU
  // =========================================================================
  {
    id: 'luas-daerah',
    code: '4.1',
    partId: 'bagian-4',
    title: 'Luas Daerah Bidang Datar',
    shortSubtitle: 'Pilih irisan vertikal (dx) atau horizontal (dy)',
    patternCue: 'Luas di antara dua kurva — gambar sketsa, cari titik potong, lalu tentukan irisan $dx$ atau $dy$.',
    canonicalLatex: 'L = \\int_a^b (y_{\\text{atas}} - y_{\\text{bawah}})\\,dx \\quad|\\quad L = \\int_c^d (x_{\\text{kanan}} - x_{\\text{kiri}})\\,dy',
    keywords: ['luas', 'area', 'irisan vertikal', 'irisan horizontal', 'dx', 'dy', 'kurva'],
    recognitionCues: [
      'Irisan Vertikal ($dx$): pakai jika batas atas dan batas bawah selalu dibatasi oleh kurva yang sama sepanjang $[a, b]$.',
      'Irisan Horizontal ($dy$): pakai jika kurva mudah ditulis $x = f(y)$ atau jika memakai $dx$ daerah harus dipecah berkali-kali.',
    ],
    classifications: [
      {
        caseLabel: 'Irisan Vertikal ($dx$)',
        conditionLatex: 'y = f(x) \\;\\text{dan}\\; y = g(x)',
        actionLatex: 'L = \\int_a^b (y_{\\text{atas}} - y_{\\text{bawah}})\\,dx',
        actionText: 'Cari batas $a, b$ dari perpotongan $f(x) = g(x)$. Pastikan $y_{\\text{atas}} \\ge y_{\\text{bawah}}$.',
      },
      {
        caseLabel: 'Irisan Horizontal ($dy$)',
        conditionLatex: 'x = f(y) \\;\\text{dan}\\; x = g(y)',
        actionLatex: 'L = \\int_c^d (x_{\\text{kanan}} - x_{\\text{kiri}})\\,dy',
        actionText: 'Cari batas $c, d$ pada sumbu-$y$. Selalu kurva KANAN dikurangi kurva KIRI.',
      },
    ],
    diagram: 'area-slices',
    examTip: 'Hasil luas daerah selalu positif. Jika hasil akhir negatif, periksa kembali mana kurva atas/kanan dan bawah/kiri.',
    examples: [
      {
        id: 'ex-luas-1',
        label: 'Luas Antara Parabola dan Garis ($dx$)',
        problemLatex: '\\text{Luas daerah dibatasi } y = x^2 \\text{ dan } y = 2x',
        answerLatex: '\\frac{4}{3}',
        summaryHint: 'Cari titik potong $x^2 = 2x$, lalu cek kurva atas ($2x$) dikurangi bawah ($x^2$).',
        steps: [
          {
            id: 'ex-luas-1-s1',
            title: 'Cari titik potong dan kurva atas vs bawah',
            math: 'x^2 = 2x \\implies x(x - 2) = 0 \\implies x = 0,\\; x = 2',
            why: 'Titik potong memberi batas integral $a = 0$ dan $b = 2$.',
            breakdown: [
              { label: 'Uji titik $x = 1$', math: 'y_{\\text{garis}} = 2(1) = 2 > y_{\\text{parabola}} = 1^2 = 1' },
              { label: 'Kesimpulan', note: 'Garis $y = 2x$ berada di atas dan parabola $y = x^2$ di bawah.' },
            ],
          },
          {
            id: 'ex-luas-1-s2',
            title: 'Susun dan hitung integral luas',
            math: 'L = \\int_0^2 (2x - x^2)\\,dx = \\left[x^2 - \\frac{x^3}{3}\\right]_0^2 = 4 - \\frac{8}{3} = \\frac{4}{3}',
            why: 'Irisan vertikal ($dx$) mencakup seluruh daerah dalam satu integral tanpa perlu dipecah.',
            breakdown: [
              { label: 'Evaluasi batas', math: '(2^2 - \\frac{2^3}{3}) - (0) = \\frac{12}{3} - \\frac{8}{3} = \\frac{4}{3}' },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'volume-benda-putar',
    code: '4.2',
    partId: 'bagian-4',
    title: 'Volume Benda Putar & Penampang',
    shortSubtitle: 'Cakram (Disk), Cincin (Washer), Kulit Tabung (Shell), & Cross-Section',
    patternCue: 'Memutar daerah terhadap sumbu/garis tertentu, atau mendirikan penampang geometri di atas bidang alas.',
    canonicalLatex: 'V_{\\text{cincin}} = \\pi\\int_a^b (R^2 - r^2)\\,dx \\quad|\\quad V_{\\text{shell}} = 2\\pi\\int_a^b r\\cdot h\\,dx',
    keywords: ['volume', 'cakram', 'disk', 'cincin', 'washer', 'kulit tabung', 'shell', 'penampang', 'cross-section'],
    recognitionCues: [
      'Irisan TEGAK LURUS sumbu putar $\\to$ Cakram (menempel penuh) atau Cincin (ada celah/lubang).',
      'Irisan SEJAJAR sumbu putar $\\to$ Kulit Tabung (sangat ampuh saat $y = f(x)$ diputar mengelilingi sumbu-$y$ atau garis $x = k$).',
      'Penampang Diketahui (tidak diputar) $\\to$ integralkan rumus luas bangun datar penampangnya $A(x)$.',
    ],
    classifications: [],
    lookupTables: [
      {
        id: 'tbl-volume-metode',
        title: 'Tabel Perbandingan 3 Metode Volume Benda Putar',
        subtitle: 'Bedakan dari arah irisan terhadap sumbu putar (tegak lurus vs sejajar) dan ada tidaknya lubang.',
        headers: ['Metode & Arah Irisan', 'Rumus Volume', 'Kapan Dipakai & Jebakan'],
        rows: [
          {
            id: 'f-vol-disk',
            label: 'Cakram (Disk)',
            inputLatex: '\\text{Irisan } \\perp \\text{ sumbu (padat)}',
            outputLatex: 'V = \\pi \\int_a^b [R(x)]^2\\,dx',
            note: 'Daerah menempel penuh pada sumbu putar tanpa celah di tengah.',
          },
          {
            id: 'f-vol-washer',
            label: 'Cincin (Washer)',
            inputLatex: '\\text{Irisan } \\perp \\text{ sumbu (berlubang)}',
            outputLatex: 'V = \\pi \\int_a^b \\left(R_{\\text{luar}}^2 - r_{\\text{dalam}}^2\\right)\\,dx',
            note: 'JANGAN salah tulis $(R - r)^2$! Kuadratkan masing-masing terlebih dahulu.',
          },
          {
            id: 'f-vol-shell',
            label: 'Kulit Tabung (Shell)',
            inputLatex: '\\text{Irisan } \\parallel \\text{ sumbu putar}',
            outputLatex: 'V = 2\\pi \\int_a^b r(x)\\cdot h(x)\\,dx',
            note: 'Ideal saat memutar $y = f(x)$ terhadap sumbu-$y$ (pakai $dx$, tanpa invers ke $x = g(y)$).',
          },
        ],
      },
      {
        id: 'tbl-penampang-ax',
        title: 'Tabel Rumus Luas Penampang Diketahui A(x)',
        subtitle: 'Untuk volume tanpa pemutaran $V = \\int_a^b A(x)\\,dx$ dengan panjang alas $s = y_{\\text{atas}} - y_{\\text{bawah}}$.',
        headers: ['Bentuk Penampang', 'Luas Penampang A(x)', 'Keterangan Sisi Alas s'],
        rows: [
          {
            id: 'f-cs-persegi',
            label: 'Persegi',
            inputLatex: '\\text{Sisi } = s',
            outputLatex: 'A(x) = s^2',
            note: 'Panjang sisi $s$ diukur tegak lurus sumbu integral.',
          },
          {
            id: 'f-cs-segitiga-samasisi',
            label: 'Segitiga Sama Sisi',
            inputLatex: '\\text{Sisi } = s',
            outputLatex: 'A(x) = \\frac{\\sqrt{3}}{4}s^2',
            note: 'Tinggi segitiga $= \\frac{\\sqrt{3}}{2}s$, sehingga $\\frac{1}{2}\\cdot s \\cdot \\frac{\\sqrt{3}}{2}s$.',
          },
          {
            id: 'f-cs-setengah-lingkaran',
            label: 'Setengah Lingkaran',
            inputLatex: '\\text{Diameter } = s',
            outputLatex: 'A(x) = \\frac{\\pi}{8}s^2',
            note: 'Jari-jari $r = \\frac{s}{2}$, sehingga $\\frac{1}{2}\\pi\\left(\\frac{s}{2}\\right)^2 = \\frac{\\pi}{8}s^2$.',
          },
          {
            id: 'f-cs-siku-kaki',
            label: 'Segitiga Siku-Siku Sama Kaki (Kaki di Alas)',
            inputLatex: '\\text{Kaki } = s',
            outputLatex: 'A(x) = \\frac{1}{2}s^2',
            note: 'Alas $= s$ dan tinggi $= s$.',
          },
          {
            id: 'f-cs-siku-hipotenusa',
            label: 'Segitiga Siku-Siku Sama Kaki (Hipotenusa di Alas)',
            inputLatex: '\\text{Hipotenusa } = s',
            outputLatex: 'A(x) = \\frac{1}{4}s^2',
            note: 'Tinggi ke hipotenusa $= \\frac{s}{2}$, sehingga $\\frac{1}{2}\\cdot s \\cdot \\frac{s}{2} = \\frac{1}{4}s^2$.',
          },
        ],
      },
    ],
    diagram: 'volume-methods',
    examTip: 'Jika sumbu putar bukan sumbu koordinat (misal garis $y = -1$ atau $x = 3$), selalu hitung jari-jari sebagai jarak positif: $|\\text{kurva} - \\text{garis sumbu}|$.',
    examples: [
      {
        id: 'ex-vol-1',
        label: 'Metode Kulit Tabung (Diputar Terhadap Sumbu-$y$)',
        problemLatex: '\\text{Volume daerah di bawah } y = 2x - x^2 \\text{ pada } [0, 2] \\text{ diputar terhadap sumbu-}y',
        answerLatex: '\\frac{8\\pi}{3}',
        summaryHint: 'Mengubah $y = 2x - x^2$ ke $x = g(y)$ merepotkan — Kulit Tabung ($dx$) jauh lebih cepat.',
        steps: [
          {
            id: 'ex-vol-1-s1',
            title: 'Tentukan jari-jari dan tinggi irisan sejajar sumbu-$y$',
            math: 'r(x) = x,\\qquad h(x) = 2x - x^2,\\qquad x \\in [0, 2]',
            why: 'Irisan vertikal ($dx$) sejajar dengan sumbu-$y$ sehingga kita memakai rumus Kulit Tabung.',
            breakdown: [
              { label: 'Jari-jari ke sumbu-$y$ ($x = 0$)', math: 'r = x - 0 = x' },
              { label: 'Tinggi irisan', math: 'h = y_{\\text{atas}} - y_{\\text{bawah}} = (2x - x^2) - 0' },
            ],
          },
          {
            id: 'ex-vol-1-s2',
            title: 'Masukkan ke rumus $V = 2\\pi \\int r\\cdot h\\,dx$ dan integralkan',
            math: 'V = 2\\pi \\int_0^2 x(2x - x^2)\\,dx = 2\\pi \\int_0^2 (2x^2 - x^3)\\,dx = 2\\pi\\left[\\frac{2}{3}x^3 - \\frac{1}{4}x^4\\right]_0^2 = \\frac{8\\pi}{3}',
            why: 'Perkalian menghasilkan polinom murni tanpa akar.',
            breakdown: [
              { label: 'Evaluasi batas $x = 2$', math: '\\frac{2}{3}(8) - \\frac{1}{4}(16) = \\frac{16}{3} - 4 = \\frac{4}{3}' },
              { label: 'Kalikan $2\\pi$', math: '2\\pi \\cdot \\frac{4}{3} = \\frac{8\\pi}{3}' },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'panjang-kurva',
    code: '4.3',
    partId: 'bagian-4',
    title: 'Panjang Kurva (Arc Length)',
    shortSubtitle: 'Trik kuadrat sempurna di dalam akar',
    patternCue: 'Mencari panjang lintasan kurva $y = f(x)$ dari $x = a$ ke $x = b$ (atau versi $x = g(y)$).',
    canonicalLatex: 's = \\int_a^b \\sqrt{1 + [f\'(x)]^2}\\,dx',
    keywords: ['panjang kurva', 'arc length', 'kuadrat sempurna', 'turunan'],
    recognitionCues: [
      'Cari turunan $f\'(x)$, kuadratkan, lalu tambahkan $1$.',
      'Trik soal ujian: bentuk $1 + [f\'(x)]^2$ hampir selalu didesain menjadi kuadrat sempurna $(A + B)^2$ agar tanda akar hilang.',
    ],
    classifications: [
      {
        caseLabel: 'Kurva $y = f(x)$',
        conditionLatex: 'a \\le x \\le b',
        actionLatex: 's = \\int_a^b \\sqrt{1 + \\left(\\frac{dy}{dx}\\right)^2}\\,dx',
        actionText: 'Pakai ini jika $y$ mudah diturunkan terhadap $x$.',
      },
      {
        caseLabel: 'Kurva $x = g(y)$',
        conditionLatex: 'c \\le y \\le d',
        actionLatex: 's = \\int_c^d \\sqrt{1 + \\left(\\frac{dx}{dy}\\right)^2}\\,dy',
        actionText: 'Pakai ini jika $f\'(x)$ memiliki asimtot vertikal (tak hingga) di dalam interval.',
      },
    ],
    diagram: 'arc-length',
    examTip: 'Jika mendapat $(A - B)^2 + 1 = A^2 - 2AB + B^2 + 1$ dan ternyata $4AB = 1$, maka langsung berubah menjadi $(A + B)^2$!',
    examples: [
      {
        id: 'ex-arc-1',
        label: 'Panjang Kurva Pangkat $\\frac{3}{2}$',
        problemLatex: '\\text{Panjang kurva } y = \\frac{2}{3}x^{3/2} \\text{ untuk } 0 \\le x \\le 3',
        answerLatex: '\\frac{14}{3}',
        summaryHint: 'Turunkan $y$, kuadratkan, lalu selesaikan integral akar dengan $u$-sub.',
        steps: [
          {
            id: 'ex-arc-1-s1',
            title: 'Hitung turunan $f\'(x)$ dan bentuk $1 + [f\'(x)]^2$',
            math: 'f\'(x) = x^{1/2} \\implies 1 + [f\'(x)]^2 = 1 + x',
            why: 'Pangkat $\\frac{3}{2}$ turun menjadi $\\frac{1}{2}$, sehingga saat dikuadratkan akarnya hilang sempurna menjadi $x$.',
            breakdown: [
              { label: 'Turunan', math: '\\frac{d}{dx}\\left(\\frac{2}{3}x^{3/2}\\right) = \\frac{2}{3}\\cdot\\frac{3}{2}x^{1/2} = x^{1/2}' },
              { label: 'Kuadratkan', math: '(x^{1/2})^2 = x' },
            ],
          },
          {
            id: 'ex-arc-1-s2',
            title: 'Integralkan $\\sqrt{1 + x}$ dari $0$ sampai $3$',
            math: 's = \\int_0^3 (1 + x)^{1/2}\\,dx = \\left[\\frac{2}{3}(1 + x)^{3/2}\\right]_0^3 = \\frac{2}{3}(8 - 1) = \\frac{14}{3}',
            why: 'Substitusi $u = 1 + x$ memberi $du = dx$ dengan batas baru $[1, 4]$.',
            breakdown: [
              { label: 'Evaluasi batas', math: '4^{3/2} = (\\sqrt{4})^3 = 8,\\quad 1^{3/2} = 1 \\implies \\frac{2}{3}(8-1) = \\frac{14}{3}' },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'luas-permukaan',
    code: '4.4',
    partId: 'bagian-4',
    title: 'Luas Permukaan Benda Putar',
    shortSubtitle: 'Keliling lingkaran 2πr dikali elemen panjang busur ds',
    patternCue: 'Luas kulit luar benda hasil pemutaran kurva $y = f(x)$ terhadap sumbu-$x$ atau sumbu-$y$.',
    canonicalLatex: 'S = 2\\pi \\int_a^b r \\sqrt{1 + [f\'(x)]^2}\\,dx',
    keywords: ['luas permukaan', 'surface area', 'benda putar', 'ds'],
    recognitionCues: [
      'Rumus selalu berbentuk $2\\pi \\int (\\text{jari-jari ke sumbu putar}) \\cdot ds$.',
      'Diputar terhadap sumbu-$x$ $\\to r = y = f(x)$. Diputar terhadap sumbu-$y$ $\\to r = x$.',
    ],
    classifications: [
      {
        caseLabel: 'Putar Sumbu-$x$',
        conditionLatex: 'y = f(x) \\ge 0',
        actionLatex: 'S = 2\\pi \\int_a^b f(x)\\sqrt{1 + [f\'(x)]^2}\\,dx',
        actionText: 'Jarak titik pada kurva ke sumbu-$x$ adalah koordinat $y = f(x)$.',
      },
      {
        caseLabel: 'Putar Sumbu-$y$',
        conditionLatex: 'x \\ge 0',
        actionLatex: 'S = 2\\pi \\int_a^b x\\sqrt{1 + [f\'(x)]^2}\\,dx',
        actionText: 'Jarak titik pada kurva ke sumbu-$y$ adalah koordinat $x$.',
      },
    ],
    diagram: 'surface-area',
    examples: [
      {
        id: 'ex-surf-1',
        label: 'Permukaan Putar Kurva $y = \\sqrt{x}$',
        problemLatex: '\\text{Luas permukaan } y = \\sqrt{x},\\; 1 \\le x \\le 4 \\text{ diputar terhadap sumbu-}x',
        answerLatex: '\\frac{\\pi}{6}(17\\sqrt{17} - 5\\sqrt{5})',
        summaryHint: 'Gunakan $r = \\sqrt{x}$ sehingga $\\sqrt{x}$ masuk ke dalam akar $\\sqrt{1 + \\frac{1}{4x}}$ dan menyederhanakan penyebut.',
        steps: [
          {
            id: 'ex-surf-1-s1',
            title: 'Hitung $f\'(x)$ dan gabungkan $r = \\sqrt{x}$ ke dalam akar',
            math: 'f\'(x) = \\frac{1}{2\\sqrt{x}} \\implies \\sqrt{x}\\sqrt{1 + \\frac{1}{4x}} = \\sqrt{x + \\frac{1}{4}}',
            why: 'Mengalikan $r = \\sqrt{x}$ ke dalam tanda akar melenyapkan pecahan $\\frac{1}{4x}$!',
            breakdown: [
              { label: 'Kuadrat turunan', math: '[f\'(x)]^2 = \\frac{1}{4x}' },
              { label: 'Gabung akar', math: '\\sqrt{x\\left(1 + \\frac{1}{4x}\\right)} = \\sqrt{x + \\frac{1}{4}}' },
            ],
          },
          {
            id: 'ex-surf-1-s2',
            title: 'Integralkan dengan $u = x + \\frac{1}{4}$',
            math: 'S = 2\\pi \\int_1^4 \\left(x + \\frac{1}{4}\\right)^{1/2}\\,dx = \\frac{4\\pi}{3}\\left[\\left(x + \\frac{1}{4}\\right)^{3/2}\\right]_1^4 = \\frac{\\pi}{6}(17\\sqrt{17} - 5\\sqrt{5})',
            why: 'Batas $4 + \\frac{1}{4} = \\frac{17}{4}$ dan $1 + \\frac{1}{4} = \\frac{5}{4}$ menghasilkan $\\left(\\frac{17}{4}\\right)^{3/2} = \\frac{17\\sqrt{17}}{8}$.',
            breakdown: [
              { label: 'Hitung pangkat $\\frac{3}{2}$', math: '\\left(\\frac{17}{4}\\right)^{3/2} = \\frac{17\\sqrt{17}}{8},\\quad \\left(\\frac{5}{4}\\right)^{3/2} = \\frac{5\\sqrt{5}}{8}' },
              { label: 'Kalikan $\\frac{4\\pi}{3}$', math: '\\frac{4\\pi}{3} \\cdot \\frac{1}{8}(17\\sqrt{17} - 5\\sqrt{5}) = \\frac{\\pi}{6}(17\\sqrt{17} - 5\\sqrt{5})' },
            ],
          },
        ],
      },
    ],
  },
];
