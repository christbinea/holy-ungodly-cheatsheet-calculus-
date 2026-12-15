import type { HandbookPart, TriageOption } from '../types/calculus';

export const HANDBOOK_PARTS: HandbookPart[] = [
  {
    id: 'bagian-1',
    number: '01',
    shortNavLabel: 'Dasar',
    title: 'Integral Dasar & Manipulasi Aljabar',
    subtitle: 'Selalu cek tabel rumus langsung dan penyederhanaan aljabar sebelum memakai teknik rumit.',
  },
  {
    id: 'bagian-2',
    number: '02',
    shortNavLabel: 'Teknik',
    title: 'Klasifikasi 6 Teknik Pengintegralan',
    subtitle: 'Inti integral tak tentu — kenali ciri bentuk fungsinya untuk langsung memilih metode yang tepat.',
  },
  {
    id: 'bagian-3',
    number: '03',
    shortNavLabel: 'Tentu',
    title: 'Integral Tentu & Sifat-Sifat Khusus',
    subtitle: 'Saat batas bawah $a$ dan batas atas $b$ hadir, cek simetri, nilai mutlak, dan teorema dasar terlebih dahulu.',
  },
  {
    id: 'bagian-4',
    number: '04',
    shortNavLabel: 'Aplikasi',
    title: 'Aplikasi Integral Tentu',
    subtitle: 'Sketsa kurva dan pilih irisan partisi ($dx$ atau $dy$) untuk luas daerah, volume benda putar, panjang kurva, dan luas permukaan.',
  },
];

export const TRIAGE_FLOW_STEPS: { order: string; title: string; check: string }[] = [
  {
    order: '01',
    title: 'Cek Batas (Integral Tentu)',
    check: 'Batas $[-a, a]$ cek fungsi ganjil (langsung $0$). Ada nilai mutlak? Pecah interval. Ditanya turunan integral? Pakai TDK I.',
  },
  {
    order: '02',
    title: 'Sederhanakan Aljabar / Trig',
    check: 'Bisa dikali masuk, dipecah penyebutnya, diubah identitas dasar, atau dibagi polinomial (porogapit)?',
  },
  {
    order: '03',
    title: 'Cek Tabel Rumus Dasar',
    check: 'Sudah cocok dengan polinom $x^n$, $\\frac{1}{x}$, $e^x$, trig dasar, atau invers trig ($\\arctan x$, $\\arcsin x$)?',
  },
  {
    order: '04',
    title: 'Cek Substitusi $u$',
    check: 'Apakah ada fungsi komposisi dan turunan fungsi dalamnya juga muncul di soal?',
  },
  {
    order: '05',
    title: 'Pilih Metode Khusus',
    check: 'Cocokkan pola: perkalian beda jenis $\\to$ Parsial, pangkat trig $\\to$ Identitas Trig, bentuk akar $\\to$ Substitusi Trig, pecahan polinom $\\to$ Pecahan Parsial.',
  },
];

export const TRIAGE_OPTIONS: TriageOption[] = [
  {
    id: 'batas-simetris',
    stepOrder: 1,
    category: 'batas',
    symptomTitle: 'Batas simetris $[-a, a]$ dengan fungsi tampak rumit',
    symptomLatex: '\\int_{-a}^{a} f(x)\\,dx',
    recommendationNote: 'Uji $f(-x)$. Jika ganjil, hasil langsung $0$ tanpa perlu diintegralkan.',
    targetTopicId: 'simetri-genap-ganjil',
    targetMethodLabel: '3.5 Trik Simetri (Genap & Ganjil)',
  },
  {
    id: 'turunan-integral',
    stepOrder: 1,
    category: 'batas',
    symptomTitle: 'Diminta turunan $F\'(x)$ dari integral berbatas fungsi $x$',
    symptomLatex: '\\frac{d}{dx} \\int_{h(x)}^{g(x)} f(t)\\,dt',
    recommendationNote: 'Jangan diintegralkan — gunakan Teorema Dasar Kalkulus I (Aturan Leibniz).',
    targetTopicId: 'tdk-1',
    targetMethodLabel: '3.2 Teorema Dasar Kalkulus I',
  },
  {
    id: 'nilai-mutlak',
    stepOrder: 1,
    category: 'batas',
    symptomTitle: 'Ada tanda nilai mutlak $|g(x)|$ atau fungsi sepenggal',
    symptomLatex: '\\int_{a}^{b} |g(x)|\\,dx',
    recommendationNote: 'Cari pembuat nol di dalam mutlak lalu pecah batas integralnya.',
    targetTopicId: 'nilai-mutlak-piecewise',
    targetMethodLabel: '3.4 Nilai Mutlak & Piecewise',
  },
  {
    id: 'batas-tak-hingga',
    stepOrder: 1,
    category: 'batas',
    symptomTitle: 'Batas tak hingga ($\\pm\\infty$) atau penyebut nol di dalam batas',
    symptomLatex: '\\int_{a}^{\\infty} f(x)\\,dx',
    recommendationNote: 'Ganti batas bermasalah dengan variabel $t$ lalu evaluasi limitnya.',
    targetTopicId: 'integral-tak-wajar',
    targetMethodLabel: '3.6 Integral Tak Wajar',
  },
  {
    id: 'sederhana-aljabar',
    stepOrder: 2,
    category: 'aljabar',
    symptomTitle: 'Penyebut suku tunggal atau perkalian polinom sederhana',
    symptomLatex: '\\int \\frac{x^3 + 2x - 1}{x}\\,dx',
    recommendationNote: 'Pecah pembilang atau kalikan masuk dulu sebelum memakai teknik lanjutan.',
    targetTopicId: 'manipulasi-aljabar',
    targetMethodLabel: '1.2 Manipulasi Aljabar & Identitas',
  },
  {
    id: 'fungsi-komposisi-turunan',
    stepOrder: 3,
    category: 'bentuk',
    symptomTitle: 'Ada fungsi dalam fungsi + turunannya muncul di luar',
    symptomLatex: '\\int f(g(x)) \\cdot g\'(x)\\,dx',
    recommendationNote: 'Misalkan $u =$ fungsi dalam. Beda konstanta pada $du$ tidak masalah.',
    targetTopicId: 'substitusi-u',
    targetMethodLabel: '2.1 Substitusi Biasa (u-Substitution)',
  },
  {
    id: 'perkalian-beda-jenis',
    stepOrder: 4,
    category: 'bentuk',
    symptomTitle: 'Perkalian dua jenis fungsi berbeda, atau tunggal $\\ln x$ / $\\arctan x$',
    symptomLatex: '\\int x e^x\\,dx,\\; \\int \\ln x\\,dx',
    recommendationNote: 'Gunakan Integral Parsial dengan urutan prioritas LIATE untuk memilih $u$.',
    targetTopicId: 'integral-parsial',
    targetMethodLabel: '2.2 Integral Parsial (LIATE)',
  },
  {
    id: 'pangkat-trigonometri',
    stepOrder: 4,
    category: 'bentuk',
    symptomTitle: 'Perkalian / pangkat $\\sin$–$\\cos$, $\\tan$–$\\sec$, $\\cot$–$\\csc$, atau beda sudut',
    symptomLatex: '\\int \\sin^m x \\cos^n x\\,dx \\;|\\; \\int \\cot^m x \\csc^n x\\,dx',
    recommendationNote: 'Cek pangkat ganjil/genap untuk memilih sisihkan $du$ atau rumus setengah sudut.',
    targetTopicId: 'integral-trigonometri',
    targetMethodLabel: '2.3 Integral Fungsi Trigonometri',
  },
  {
    id: 'bentuk-akar-kuadrat',
    stepOrder: 4,
    category: 'bentuk',
    symptomTitle: 'Bentuk akar kuadrat $\\sqrt{a^2-x^2}$, $\\sqrt{a^2+x^2}$, atau $\\sqrt{x^2-a^2}$',
    symptomLatex: '\\sqrt{a^2 - x^2},\\; \\sqrt{a^2 + x^2},\\; \\sqrt{x^2 - a^2}',
    recommendationNote: 'Substitusi $a\\sin\\theta$, $a\\tan\\theta$, atau $a\\sec\\theta$. Lengkapi kuadrat dulu bila perlu.',
    targetTopicId: 'substitusi-trigonometri',
    targetMethodLabel: '2.4 Substitusi Trigonometri',
  },
  {
    id: 'pecahan-polinomial',
    stepOrder: 4,
    category: 'bentuk',
    symptomTitle: 'Pecahan dua polinomial $P(x)/Q(x)$',
    symptomLatex: '\\int \\frac{P(x)}{Q(x)}\\,dx',
    recommendationNote: 'Jika derajat $P \\ge Q$, porogapit dulu. Lalu faktorkan $Q(x)$ jadi Pecahan Parsial.',
    targetTopicId: 'pecahan-parsial',
    targetMethodLabel: '2.5 Pecahan Parsial (Fungsi Rasional)',
  },
  {
    id: 'akar-pangkat-n-weierstrass',
    stepOrder: 4,
    category: 'bentuk',
    symptomTitle: 'Akar pangkat $n$ dari linear $\\sqrt[n]{ax+b}$ atau pecahan $\\frac{1}{1+\\sin x+\\cos x}$',
    symptomLatex: '\\sqrt[n]{ax+b},\\; \\frac{1}{1+\\sin x+\\cos x}',
    recommendationNote: 'Merasionalkan dengan $u = \\sqrt[n]{ax+b}$ atau Substitusi Weierstrass $t = \\tan(x/2)$.',
    targetTopicId: 'substitusi-merasionalkan',
    targetMethodLabel: '2.6 Substitusi Merasionalkan & Weierstrass',
  },
  {
    id: 'volume-putar',
    stepOrder: 5,
    category: 'aplikasi',
    symptomTitle: 'Volume benda putar (Cakram, Cincin, Kulit Tabung) atau Penampang',
    symptomLatex: 'V = \\pi\\int (R^2 - r^2)\\,dx',
    recommendationNote: 'Irisan tegak lurus sumbu $\\to$ Cakram/Cincin. Irisan sejajar sumbu $\\to$ Kulit Tabung.',
    targetTopicId: 'volume-benda-putar',
    targetMethodLabel: '4.2 Volume Benda Putar & Penampang',
  },
];

export const TRIAGE_WIZARD_STEPS: Record<
  import('../types/calculus').TriageStepId,
  import('../types/calculus').TriageWizardStep
> = {
  'step-1': {
    id: 'step-1',
    stepNumber: 1,
    shortLabel: 'Batas & Aplikasi',
    question: 'Cek dulu: apakah soalnya punya ciri batas khusus atau soal aplikasi geometri?',
    hint: 'Jika soalnya integral tak tentu atau integral tentu berbatas angka biasa, langsung klik lanjut ke Langkah 2.',
    choices: [
      {
        id: 'w1-aplikasi',
        label: 'Soal aplikasi geometri (luas daerah, volume putar, panjang kurva, atau luas permukaan)',
        nextStepId: 'step-1-aplikasi',
      },
      {
        id: 'w1-simetri',
        label: 'Batas simetris $[-a, a]$ dengan fungsi tampak rumit',
        exampleLatex: '\\int_{-2}^{2} x^3 \\cos x\\,dx',
        recommendation: {
          targetTopicId: 'simetri-genap-ganjil',
          targetMethodLabel: '3.5 Trik Simetri (Fungsi Genap & Ganjil)',
          actionNote: 'Uji $f(-x)$ terlebih dahulu. Jika fungsi ganjil ($f(-x) = -f(x)$), hasilnya langsung $0$ tanpa perlu diintegralkan.',
          firstMove: 'Substitusi $-x$ ke fungsi, lalu cek apakah hasilnya $-f(x)$ atau $f(x)$.',
        },
      },
      {
        id: 'w1-tdk1',
        label: 'Diminta turunan $F\'(x)$ dari integral yang batasnya memuat variabel $x$',
        exampleLatex: '\\frac{d}{dx}\\int_{0}^{x^2} \\sin(t^3)\\,dt',
        recommendation: {
          targetTopicId: 'tdk-1',
          targetMethodLabel: '3.2 Teorema Dasar Kalkulus I (Aturan Leibniz)',
          actionNote: 'Jangan cari antiturunannya. Langsung masukkan batas ke integran lalu kalikan turunan batasnya.',
          firstMove: 'Gunakan $f(g(x)) \\cdot g\'(x) - f(h(x)) \\cdot h\'(x)$.',
        },
      },
      {
        id: 'w1-mutlak',
        label: 'Ada tanda nilai mutlak $|g(x)|$ atau fungsi sepenggal (piecewise)',
        exampleLatex: '\\int_{-1}^{3} |x^2 - 4|\\,dx',
        recommendation: {
          targetTopicId: 'nilai-mutlak-piecewise',
          targetMethodLabel: '3.4 Integral Nilai Mutlak & Fungsi Sepenggal',
          actionNote: 'Integral tidak bisa langsung dikerjakan selama tanda mutlak masih ada. Cari pembuat nol di dalam interval terlebih dahulu.',
          firstMove: 'Selesaikan $g(x) = 0$ lalu pecah batas integral sesuai tanda positif/negatif.',
        },
      },
      {
        id: 'w1-tak-wajar',
        label: 'Batas tak hingga ($\\pm\\infty$) atau ada penyebut nol / asimtot di dalam interval',
        exampleLatex: '\\int_{1}^{\\infty} \\frac{1}{x^2}\\,dx \\;\\text{ atau }\\; \\int_{0}^{1} \\frac{1}{\\sqrt{x}}\\,dx',
        recommendation: {
          targetTopicId: 'integral-tak-wajar',
          targetMethodLabel: '3.6 Integral Tak Wajar (Improper Integrals)',
          actionNote: 'Ganti batas bermasalah dengan variabel $t$, integralkan seperti biasa, lalu evaluasi limitnya untuk cek konvergen atau divergen.',
          firstMove: 'Tulis ulang dalam bentuk $\\lim_{t \\to \\infty}$ atau limit sepihak di titik diskontinu.',
        },
      },
      {
        id: 'w1-riemann',
        label: 'Diminta menghitung definisi limit jumlah $\\lim_{n \\to \\infty} \\sum$ (Riemann)',
        recommendation: {
          targetTopicId: 'jumlah-riemann',
          targetMethodLabel: '3.1 Jumlah Riemann (Definisi Integral Tentu)',
          actionNote: 'Kenali lebar partisi $\\Delta x = \\frac{b-a}{n}$ dan titik wakil $x_i = a + i\\Delta x$ untuk mengubah limit sigma menjadi integral tentu.',
          firstMove: 'Identifikasi $\\Delta x$ dan ubah bentuk $\\frac{i}{n}$ menjadi variabel $x$.',
        },
      },
    ],
    skipLabel: 'Bukan salah satunya — lanjut ke Langkah 2',
    skipNextStepId: 'step-2',
  },

  'step-1-aplikasi': {
    id: 'step-1-aplikasi',
    stepNumber: 1,
    shortLabel: 'Pilih Aplikasi',
    question: 'Besaran geometri apa yang ditanyakan pada soal aplikasi?',
    hint: 'Selalu buat sketsa kurva dan tentukan batas potong sebelum menulis integralnya.',
    choices: [
      {
        id: 'w1a-luas',
        label: 'Luas daerah di bawah kurva atau di antara dua kurva',
        recommendation: {
          targetTopicId: 'luas-daerah',
          targetMethodLabel: '4.1 Luas Daerah Bidang Datar',
          actionNote: 'Pilih irisan vertikal ($dx$: kurva atas $-$ bawah) atau horizontal ($dy$: kurva kanan $-$ kiri) agar tidak perlu memecah daerah.',
          firstMove: 'Cari titik potong kedua kurva untuk menentukan batas integral.',
        },
      },
      {
        id: 'w1a-volume',
        label: 'Volume benda putar (mengelilingi sumbu/garis) atau penampang diketahui',
        recommendation: {
          targetTopicId: 'volume-benda-putar',
          targetMethodLabel: '4.2 Volume Benda Putar & Penampang',
          actionNote: 'Irisan tegak lurus sumbu putar memakai Cakram/Cincin; irisan sejajar sumbu putar memakai Kulit Tabung.',
          firstMove: 'Tentukan arah irisan partisi terhadap sumbu putarnya terlebih dahulu.',
        },
      },
      {
        id: 'w1a-panjang',
        label: 'Panjang kurva (Arc Length) dari titik $a$ sampai $b$',
        recommendation: {
          targetTopicId: 'panjang-kurva',
          targetMethodLabel: '4.3 Panjang Kurva (Arc Length)',
          actionNote: 'Hitung $f\'(x)$ lalu sederhanakan $1 + [f\'(x)]^2$ — hampir selalu membentuk kuadrat sempurna agar akarnya hilang.',
          firstMove: 'Turunkan $y = f(x)$, kuadratkan, lalu tambahkan $1$.',
        },
      },
      {
        id: 'w1a-permukaan',
        label: 'Luas permukaan (kulit luar) benda hasil pemutaran kurva',
        recommendation: {
          targetTopicId: 'luas-permukaan',
          targetMethodLabel: '4.4 Luas Permukaan Benda Putar',
          actionNote: 'Kalikan keliling $2\\pi r$ dengan elemen panjang busur $ds = \\sqrt{1 + [f\'(x)]^2}\\,dx$.',
          firstMove: 'Tentukan jari-jari putar $r$ ($y$ untuk sumbu-$x$, atau $x$ untuk sumbu-$y$).',
        },
      },
    ],
    skipLabel: 'Bukan soal aplikasi — lanjut ke Langkah 2',
    skipNextStepId: 'step-2',
  },

  'step-2': {
    id: 'step-2',
    stepNumber: 2,
    shortLabel: 'Dasar & Aljabar',
    question: 'Bisakah fungsinya diselesaikan langsung atau disederhanakan secara aljabar dulu?',
    hint: 'Jangan langsung memakai teknik rumit sebelum mengecek penyederhanaan awal.',
    choices: [
      {
        id: 'w2-dasar',
        label: 'Sudah persis ada di tabel rumus dasar ($x^n$, $\\frac{1}{x}$, $e^x$, trig dasar, $\\frac{1}{1+x^2}$, $\\frac{1}{\\sqrt{1-x^2}}$)',
        recommendation: {
          targetTopicId: 'rumus-dasar',
          targetMethodLabel: '1.1 Tabel Rumus Integral Dasar',
          actionNote: 'Langsung terapkan aturan pangkat, logaritma, eksponen, trigonometri, atau invers trigonometri dari tabel dasar.',
          firstMove: 'Ubah bentuk akar atau pangkat di penyebut menjadi $x^n$ terlebih dahulu bila perlu.',
        },
      },
      {
        id: 'w2-aljabar',
        label: 'Bisa dikali masuk, dipecah penyebut suku tunggal, atau diubah identitas trig sederhana',
        exampleLatex: '\\int \\frac{x^3 + 2x - 1}{x}\\,dx \\;\\text{ atau }\\; \\int \\tan^2 x\\,dx',
        recommendation: {
          targetTopicId: 'manipulasi-aljabar',
          targetMethodLabel: '1.2 Manipulasi Aljabar & Identitas Awal',
          actionNote: 'Rapikan ekspresi aljabar atau gunakan identitas $\\tan^2 x = \\sec^2 x - 1$ hingga setiap suku masuk tabel rumus dasar.',
          firstMove: 'Pecah pembilang per penyebut tunggal atau jabarkan kurung pangkat kecil.',
        },
      },
    ],
    skipLabel: 'Tidak bisa langsung disederhanakan — lanjut ke Langkah 3',
    skipNextStepId: 'step-3',
  },

  'step-3': {
    id: 'step-3',
    stepNumber: 3,
    shortLabel: 'Substitusi u',
    question: 'Apakah ada fungsi di dalam fungsi $f(g(x))$ DAN turunannya ikut muncul?',
    hint: 'Beda koefisien konstanta (misalnya $x$ padahal turunannya $2x$) tidak masalah.',
    choices: [
      {
        id: 'w3-sub-biasa',
        label: 'Ya — turunan dari bagian dalam fungsi muncul sebagai faktor pengali (atau pembilang pecahan)',
        exampleLatex: '\\int x\\cos(x^2)\\,dx \\;\\text{ atau }\\; \\int \\frac{x}{x^2+5}\\,dx',
        recommendation: {
          targetTopicId: 'substitusi-u',
          targetMethodLabel: '2.1 Metode Substitusi Biasa (u-Substitution)',
          actionNote: 'Misalkan $u$ sebagai fungsi di dalam komposisi (atau penyebut), cari $du$, lalu ubah seluruh integral ke variabel $u$.',
          firstMove: 'Tulis $u = g(x)$ lalu hitung $du = g\'(x)\\,dx$.',
        },
      },
      {
        id: 'w3-sub-cerdik',
        label: 'Bentuk $x$ dikali akar linear seperti $x\\sqrt{ax + b}$ atau $\\frac{x}{\\sqrt{x + 2}}$',
        recommendation: {
          targetTopicId: 'substitusi-u',
          targetMethodLabel: '2.1 Metode Substitusi Biasa (Varian Substitusi Cerdik)',
          actionNote: 'Misalkan $u = ax + b$, lalu nyatakan $x$ di luar akar dalam $u$ sehingga akar menjadi suku tunggal $u^{1/2}$.',
          firstMove: 'Misalkan $u = x + c$, lalu ubah $x = u - c$ dan kalikan masuk.',
        },
      },
    ],
    skipLabel: 'Bukan substitusi biasa — lanjut ke Langkah 4',
    skipNextStepId: 'step-4',
  },

  'step-4': {
    id: 'step-4',
    stepNumber: 4,
    shortLabel: 'Teknik Inti',
    question: 'Bentuk fungsi mana yang terlihat pada soalmu?',
    hint: 'Keempat pola ini mencakup sebagian besar soal teknik pengintegralan di ujian.',
    choices: [
      {
        id: 'w4-parsial',
        label: 'Perkalian dua jenis fungsi berbeda (polinom $\\times$ eksponen/trig/log), atau tunggal $\\ln x$ / $\\arctan x$',
        exampleLatex: '\\int x^2 e^x\\,dx,\\; \\int e^x \\sin x\\,dx,\\; \\int \\ln x\\,dx',
        recommendation: {
          targetTopicId: 'integral-parsial',
          targetMethodLabel: '2.2 Metode Integral Parsial (LIATE)',
          actionNote: 'Gunakan urutan prioritas LIATE untuk memilih $u$, lalu terapkan $\\int u\\,dv = uv - \\int v\\,du$ (atau tabulasi jika polinom berpangkat tinggi).',
          firstMove: 'Pilih $u$ dari urutan Logaritma → Invers trig → Aljabar → Trig → Eksponen.',
        },
      },
      {
        id: 'w4-trig',
        label: 'Perkalian atau pangkat fungsi trigonometri ($\\sin$–$\\cos$, $\\tan$–$\\sec$, $\\cot$–$\\csc$, atau beda sudut)',
        exampleLatex: '\\int \\sin^3 x \\cos^2 x\\,dx \\;\\text{ atau }\\; \\int \\cot^2 x \\csc^4 x\\,dx',
        recommendation: {
          targetTopicId: 'integral-trigonometri',
          targetMethodLabel: '2.3 Integral Fungsi Trigonometri',
          actionNote: 'Cek ganjil/genap pangkatnya: sisihkan satu faktor untuk $du$ jika ganjil/sesuai pasangan, atau gunakan rumus setengah sudut jika semua genap.',
          firstMove: 'Identifikasi apakah soal masuk Tipe A ($\\sin$–$\\cos$), Tipe B ($\\tan$–$\\sec$), Tipe C ($\\cot$–$\\csc$), atau Tipe D (beda sudut).',
        },
      },
      {
        id: 'w4-subtrig',
        label: 'Ada bentuk akar kuadrat $\\sqrt{a^2 - x^2}$, $\\sqrt{a^2 + x^2}$, atau $\\sqrt{x^2 - a^2}$',
        recommendation: {
          targetTopicId: 'substitusi-trigonometri',
          targetMethodLabel: '2.4 Metode Substitusi Trigonometri',
          actionNote: 'Pilih substitusi $a\\sin\\theta$, $a\\tan\\theta$, atau $a\\sec\\theta$ agar bentuk akar lenyap lewat identitas Pythagoras, lalu kembalikan ke $x$ dengan segitiga siku-siku.',
          firstMove: 'Jika di dalam akar ada $ax^2 + bx + c$, lengkapi kuadrat sempurna terlebih dahulu.',
        },
      },
      {
        id: 'w4-rasional',
        label: 'Pecahan dua polinomial $\\frac{P(x)}{Q(x)}$',
        exampleLatex: '\\int \\frac{3x + 5}{x^2 - x - 2}\\,dx',
        recommendation: {
          targetTopicId: 'pecahan-parsial',
          targetMethodLabel: '2.5 Integral Fungsi Rasional (Pecahan Parsial)',
          actionNote: 'Cek derajat terlebih dahulu: jika derajat pembilang $\\ge$ penyebut, bagi polinomial (porogapit) dulu baru faktorkan penyebutnya.',
          firstMove: 'Faktorkan penyebut $Q(x)$ menjadi faktor linear dan/atau kuadrat tak tereduksi.',
        },
      },
    ],
    skipLabel: 'Belum cocok juga — lanjut ke Langkah 5',
    skipNextStepId: 'step-5',
  },

  'step-5': {
    id: 'step-5',
    stepNumber: 5,
    shortLabel: 'Bentuk Khusus',
    question: 'Apakah soalmu termasuk bentuk substitusi khusus atau evaluasi batas akhir?',
    hint: 'Langkah terakhir untuk kasus akar pangkat $n$, trigonometri rasional, dan evaluasi batas.',
    choices: [
      {
        id: 'w5-merasionalkan',
        label: 'Akar pangkat $n$ dari fungsi linear $\\sqrt[n]{ax + b}$ atau akar dengan dua indeks berbeda',
        exampleLatex: '\\int \\frac{1}{1 + \\sqrt[3]{x}}\\,dx',
        recommendation: {
          targetTopicId: 'substitusi-merasionalkan',
          targetMethodLabel: '2.6 Substitusi Merasionalkan',
          actionNote: 'Misalkan $u = \\sqrt[n]{ax + b}$ sehingga $u^n = ax + b$ dan semua bentuk akar berubah menjadi polinomial biasa.',
          firstMove: 'Jika ada $\\sqrt{x}$ dan $\\sqrt[3]{x}$, pilih $u = x^{1/\\text{KPK}} = x^{1/6}$.',
        },
      },
      {
        id: 'w5-weierstrass',
        label: 'Pecahan fungsi rasional yang memuat $\\sin x$ dan/atau $\\cos x$ di penyebut',
        exampleLatex: '\\int \\frac{1}{1 + \\sin x + \\cos x}\\,dx',
        recommendation: {
          targetTopicId: 'substitusi-merasionalkan',
          targetMethodLabel: '2.6 Substitusi Weierstrass (Setengah Sudut)',
          actionNote: 'Gunakan substitusi $t = \\tan(x/2)$ untuk mengubah $\\sin x$, $\\cos x$, dan $dx$ menjadi fungsi rasional dalam $t$.',
          firstMove: 'Substitusi $\\sin x = \\frac{2t}{1+t^2}$, $\\cos x = \\frac{1-t^2}{1+t^2}$, dan $dx = \\frac{2\\,dt}{1+t^2}$.',
        },
      },
      {
        id: 'w5-tdk2',
        label: 'Antiturunan sudah ketemu dan perlu memasukkan batas $[a, b]$ (termasuk saat pakai substitusi $u$)',
        recommendation: {
          targetTopicId: 'tdk-2',
          targetMethodLabel: '3.3 Teorema Dasar Kalkulus II & Ubah Batas u',
          actionNote: 'Hitung $F(b) - F(a)$. Jika menggunakan substitusi $u$, ubah juga batas bawah dan batas atas ke nilai $u$ agar lebih cepat.',
          firstMove: 'Ganti batas $x = a, b$ menjadi $u(a), u(b)$ sehingga tidak perlu kembali ke variabel $x$.',
        },
      },
    ],
  },
};

