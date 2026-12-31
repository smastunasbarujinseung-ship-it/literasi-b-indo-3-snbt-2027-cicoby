import type { QuestionItem } from '../types/quiz';

export const QUESTIONS_PART_1: QuestionItem[] = [
  // ===================== TEKS 1 (Soal 1–4) =====================
  {
    number: 1,
    groupId: 1,
    competency: 'Integrasi Informasi Tersurat & Konsep Kimia',
    difficultyLabel: 'Menengah',
    type: 'single_choice',
    prompt:
      'Berdasarkan informasi mineral mikro dalam teks, pasangan simbol kimia untuk mineral yang secara spesifik disebutkan berperan sebagai kofaktor sistem pertahanan antioksidan seluler adalah ....',
    options: [
      { letter: 'A', text: 'K dan Mg' },
      { letter: 'B', text: 'Se dan Zn' },
      { letter: 'C', text: 'S dan Zn' },
      { letter: 'D', text: 'Si dan Cu' },
      { letter: 'E', text: 'Mn dan Na' },
    ],
    correctAnswer: 'B',
    irt: { a: 1.05, b: -0.35 },
    explanationFormal: {
      coreProblem:
        'Mengidentifikasi dua mineral yang berfungsi sebagai kofaktor antioksidan seluler pada paragraf kedua, lalu memetakannya ke simbol unsur kimia yang tepat.',
      stimulusAnalysis:
        'Paragraf kedua membedakan dua fungsi mineral dalam madu hutan murni: (1) selenium dan seng sebagai kofaktor dalam sistem pertahanan antioksidan seluler, serta (2) kalium dan magnesium untuk menjaga keseimbangan elektrolit.',
      keyEvidence:
        'Kalimat kunci: "Di antara mineral tersebut, selenium bersama seng berfungsi penting sebagai kofaktor dalam sistem pertahanan antioksidan seluler, sedangkan kalium dan magnesium membantu menjaga keseimbangan elektrolit."',
      optionBreakdown: {
        A: 'K (kalium) dan Mg (magnesium) memang ada di teks, tetapi keduanya berperan menjaga keseimbangan elektrolit, bukan antioksidan seluler.',
        B: 'Se adalah simbol selenium dan Zn adalah simbol seng—tepat sesuai pasangan kofaktor antioksidan seluler pada teks.',
        C: 'S adalah simbol sulfur (belerang), bukan selenium; ini pengecoh ejaan simbol yang umum.',
        D: 'Si adalah simbol silikon (tidak disebutkan di teks), sedangkan Cu adalah tembaga yang tidak dinyatakan sebagai kofaktor antioksidan.',
        E: 'Mn (mangan) dan Na (natrium) memang disebut sebagai mineral madu, tetapi teks tidak menyatakan keduanya sebagai pasangan kofaktor antioksidan.',
      },
      correctReason:
        'Selenium disimbolkan Se dan seng disimbolkan Zn. Keduanya adalah pasangan tunggal yang secara eksplisit dijelaskan berperan sebagai kofaktor pertahanan antioksidan seluler.',
      conclusion: 'Jawaban paling tepat adalah B (Se dan Zn).',
    },
    explanationFast: {
      trick:
        'Jangan berhenti saat menemukan kata "mineral"—langsung kunci pasangan fungsinya: antioksidan = selenium + seng → Se dan Zn.',
      keywords: ['kofaktor', 'antioksidan seluler', 'selenium', 'seng'],
      criticalInfo:
        'Teks sengaja meletakkan dua pasangan mineral berdampingan sebagai jebakan lintas fungsi.',
      eliminationGuide:
        'Coret A (elektrolit), coret C (S itu sulfur bukan selenium), coret D (Si tidak ada di teks), coret E (bukan pasangan antioksidan).',
      readingStrategy:
        'Gunakan teknik scanning cepat pada kalimat terakhir paragraf 2 untuk memastikan peran spesifik unsur yang ditanya.',
      commonPitfall:
        'Tertukar antara S (sulfur) dan Se (selenium), atau terburu-buru memilih K dan Mg karena sama-sama disebut berpasangan.',
    },
  },
  {
    number: 2,
    groupId: 1,
    competency: 'Analisis Informasi Tersurat & Penalaran Biokimia',
    difficultyLabel: 'Tinggi',
    type: 'single_choice',
    prompt:
      'Apabila seseorang membandingkan profil karbohidrat madu hutan murni dengan madu komersial yang tidak dimurnikan standar mutunya, kesimpulan paling akurat berdasarkan bacaan adalah ....',
    options: [
      {
        letter: 'A',
        text: 'Hampir seluruh massa madu murni tersusun atas disakarida sukrosa yang dihasilkan dari reaksi enzim diastase.',
      },
      {
        letter: 'B',
        text: 'Dominasi fruktosa dan glukosa dalam madu murni memungkinkan penyerapan langsung tanpa pemecahan rumit, sedangkan kadar sukrosa alaminya sangat kecil.',
      },
      {
        letter: 'C',
        text: 'Maltosa merupakan karbohidrat utama madu murni dengan proporsi sekitar 69,5% sebelum mengalami proses pemanasan.',
      },
      {
        letter: 'D',
        text: 'Penambahan sirup glukosa jagung meningkatkan kadar polifenol dan menstabilkan kerja enzim invertase selama distribusi.',
      },
      {
        letter: 'E',
        text: 'Fruktosa dalam madu murni akan terurai menjadi pati apabila disimpan tanpa perlakuan pasteurisasi singkat.',
      },
    ],
    correctAnswer: 'B',
    irt: { a: 1.25, b: 0.2 },
    explanationFormal: {
      coreProblem:
        'Menilai akurasi pernyataan mengenai jenis, proporsi, dan sifat fisiologis karbohidrat pada madu hutan murni sesuai isi bacaan.',
      stimulusAnalysis:
        'Paragraf kedua menyebutkan 38,5% fruktosa dan 31,0% glukosa sebagai monosakarida utama yang langsung dapat diserap tubuh (total 69,5%), sementara sukrosa hanya 1,5%. Paragraf ketiga menambahkan bahwa invertase memecah sukrosa menjadi fruktosa dan glukosa, sedangkan diastase memecah pati menjadi maltosa.',
      keyEvidence:
        '"...38,5% fruktosa, 31,0% glukosa, 1,5% sukrosa... Fruktosa dan glukosa merupakan monosakarida utama yang langsung dapat diserap tubuh tanpa pemecahan rumit."',
      optionBreakdown: {
        A: 'Salah secara proporsi dan mekanisme: sukrosa hanya 1,5%, bukan hampir seluruh massa, dan diastase memecah pati menjadi maltosa, bukan membentuk sukrosa.',
        B: 'Benar sepenuhnya: fruktosa (38,5%) dan glukosa (31,0%) adalah monosakarida dominan yang mudah diserap, sedangkan sukrosa hanya 1,5%.',
        C: 'Salah: 69,5% adalah gabungan fruktosa dan glukosa, bukan maltosa. Maltosa hanya disebut sebagai produk kerja diastase terhadap pati.',
        D: 'Salah: paragraf 1 menyatakan penambahan sirup glukosa jagung justru mendistorsi daya jual/kemurnian produk komersial, bukan meningkatkan polifenol.',
        E: 'Salah: teks tidak pernah menyatakan fruktosa berubah menjadi pati; pemanasan berlebih justru mendehidrasi fruktosa menjadi HMF.',
      },
      correctReason:
        'Hanya opsi B yang selaras secara kuantitatif, jenis senyawa (monosakarida vs sukrosa), dan dampak fisiologisnya berdasarkan teks.',
      conclusion: 'Pilihan jawaban yang tepat adalah B.',
    },
    explanationFast: {
      trick:
        'Cek angka dominan dulu: fruktosa 38,5% + glukosa 31,0% = 69,5% monosakarida. Sukrosa cuma 1,5%.',
      keywords: ['monosakarida utama', 'fruktosa', 'glukosa', 'sukrosa 1,5%'],
      criticalInfo:
        'Setiap opsi pengecoh sengaja menukar nama zat dengan proses enzim yang berbeda (cross-concept trap).',
      eliminationGuide:
        'A gagal karena kata "hampir seluruh sukrosa". C menukar nama maltosa. D membalik fakta distorsi produk. E mengarang reaksi fruktosa→pati.',
      readingStrategy:
        'Saat membaca teks sains yang memuat banyak nama senyawa, tandai hubungan: substrat → enzim → produk.',
      commonPitfall:
        'Terkecoh angka 69,5% di opsi C karena hanya menghitung penjumlahan tanpa memverifikasi nama senyawanya.',
    },
  },
  {
    number: 3,
    groupId: 1,
    competency: 'Analisis Hubungan & Evaluasi Pernyataan',
    difficultyLabel: 'Tinggi',
    type: 'single_choice',
    prompt:
      'Pernyataan analitis yang paling tepat menggambarkan keterkaitan sifat biologis antara enzim diastase, invertase, dan glukosa oksidase pada madu hutan murni adalah ....',
    options: [
      {
        letter: 'A',
        text: 'Hanya enzim invertase yang tersusun atas protein globular sehingga tetap aktif pada suhu pasteurisasi tinggi.',
      },
      {
        letter: 'B',
        text: 'Glukosa oksidase berfungsi langsung menghidrolisis pati menjadi maltosa untuk mencegah pertumbuhan mikroba.',
      },
      {
        letter: 'C',
        text: 'Ketiga enzim tersebut berfungsi sebagai katalisator hayati berbahan dasar protein yang rentan terdenaturasi saat dipanaskan melampaui ambang aman.',
      },
      {
        letter: 'D',
        text: 'Penurunan aktivitas diastase selalu diikuti penurunan kadar HMF dan peningkatan daya antimikroba alami madu.',
      },
      {
        letter: 'E',
        text: 'Enzim diastase dan glukosa oksidase berfungsi sebagai kofaktor mineral yang menstabilkan struktur fruktosa selama penyimpanan.',
      },
    ],
    correctAnswer: 'C',
    irt: { a: 1.4, b: 0.45 },
    explanationFormal: {
      coreProblem:
        'Menarik kesimpulan tepat mengenai kesamaan struktur, peran, dan kepekaan termal ketiga enzim madu berdasarkan paragraf ketiga.',
      stimulusAnalysis:
        'Paragraf ketiga mengelompokkan diastase, invertase, dan glukosa oksidase sebagai trio enzim aktif sekaligus menegaskan bahwa "ketiganya merupakan protein globular yang peka terhadap panas".',
      keyEvidence:
        'Kalimat: "Sayangnya, ketiganya merupakan protein globular yang peka terhadap panas. Pemanasan melampaui ambang pasteurisasi singkat... mendenaturasi diastase dan glukosa oksidase..."',
      optionBreakdown: {
        A: 'Salah: bukan hanya invertase, melainkan ketiganya protein globular yang peka terhadap panas sehingga dapat terdenaturasi.',
        B: 'Salah: yang menghidrolisis pati menjadi maltosa adalah diastase, bukan glukosa oksidase. Glukosa oksidase mengubah glukosa menjadi asam glukonat dan H₂O₂.',
        C: 'Benar: secara definisi biokimia dan sesuai teks, enzim adalah biokatalisator protein; teks tegas menyebut ketiganya protein globular yang peka panas dan mudah terdenaturasi.',
        D: 'Salah: kebalikan dari fakta teks. Penurunan diastase terjadi bersamaan dengan LONJAKAN (bukan penurunan) HMF dan penurunan efek bioaktif.',
        E: 'Salah: enzim adalah protein, bukan mineral; kofaktor antioksidan adalah selenium dan seng.',
      },
      correctReason:
        'Opsi C mengintegrasikan sifat umum enzim (biokatalisator protein) dengan bukti eksplisit teks (protein globular yang peka panas/denaturasi) tanpa mencampuradukkan peran spesifik.',
      conclusion: 'Jawaban yang benar adalah C.',
    },
    explanationFast: {
      trick:
        'Cari kata "ketiganya" di paragraf 3: ketiganya = protein globular = peka panas = mudah terdenaturasi.',
      keywords: ['ketiganya', 'protein globular', 'peka terhadap panas', 'mendenaturasi'],
      criticalInfo:
        'Soal UTBK sangat sering menyatukan fakta tersurat ("protein globular") dengan konsep dasar SMA ("biokatalisator").',
      eliminationGuide:
        'Hapus A karena kata mutlak "hanya". Hapus B karena fungsi enzim tertukar. Hapus D karena arah tren terbalik. Hapus E karena salah kategori (enzim ≠ mineral).',
      readingStrategy:
        'Perhatikan kata pembatas seperti "hanya", "selalu", dan arah perubahan (naik vs turun) pada setiap opsi.',
      commonPitfall:
        'Mengira hanya diastase dan glukosa oksidase yang rusak oleh panas karena invertase tidak diulang namanya di kalimat berikutnya.',
    },
  },
  {
    number: 4,
    groupId: 1,
    competency: 'Inferensi Implikasi Logis & Evaluasi Bukti',
    difficultyLabel: 'Sangat Tinggi',
    type: 'single_choice',
    prompt:
      'Hasil uji laboratorium terhadap satu sampel madu kemasan menunjukkan kadar mineral seng dan kalium masih normal, aktivitas diastase turun sangat tajam, dan kadar HMF melonjak jauh di atas batas standar. Berdasarkan bacaan, diagnosis paling logis terhadap sampel tersebut adalah ....',
    options: [
      {
        letter: 'A',
        text: 'Madu pasti dipalsukan menggunakan sirup pati karena rendahnya diastase membuktikan pati gagal diubah menjadi sukrosa.',
      },
      {
        letter: 'B',
        text: 'Madu kemungkinan besar mengalami perlakuan termal berlebih atau penyimpanan buruk karena enzim rusak dan fruktosa terdehidrasi, meski mineral tahan panas.',
      },
      {
        letter: 'C',
        text: 'Kadar energi madu menyusut drastis di bawah separuh nilai normal akibat denaturasi total seluruh mineral dan asam organik.',
      },
      {
        letter: 'D',
        text: 'Madu justru menjadi lebih aman bagi balita karena peningkatan HMF mengoptimalkan kerja hidrogen peroksida sebagai antimikroba.',
      },
      {
        letter: 'E',
        text: 'Komposisi nektar bunga murni merupakan satu-satunya penyebab anomali tersebut karena panas tidak pernah memengaruhi senyawa gula.',
      },
    ],
    correctAnswer: 'B',
    irt: { a: 1.55, b: 0.95 },
    explanationFormal: {
      coreProblem:
        'Mendiagnosis penyebab kombinasi tiga temuan laboratorium (mineral stabil, diastase anjlok, HMF tinggi) berdasarkan hubungan sebab-akibat pada paragraf ketiga.',
      stimulusAnalysis:
        'Teks secara eksplisit mengaitkan tiga gejala itu dengan satu sebab utama: pemanasan berlebih atau penyimpanan buruk. Panas merusak enzim protein (diastase turun) dan mendehidrasi fruktosa (HMF melonjak), sementara mineral anorganik tetap stabil.',
      keyEvidence:
        '"...standar mutu pangan internasional memakai aktivitas diastase yang turun drastis bersamaan dengan lonjakan kadar HMF sebagai indikator utama bahwa madu telah mengalami pemanasan berlebih atau penyimpanan buruk, meskipun kadar mineralnya tetap stabil."',
      optionBreakdown: {
        A: 'Salah: terlalu mutlak ("pasti dipalsukan") dan prosesnya keliru—diastase memecah pati menjadi maltosa, bukan sukrosa.',
        B: 'Benar: menyatukan ketiga data uji secara presisi dengan mekanisme biokimia yang disebutkan dalam bacaan tanpa overclaim.',
        C: 'Salah: mineral justru dinyatakan tetap stabil, dan teks tidak menyebut penyusutan energi hingga di bawah separuh.',
        D: 'Salah: kebalikan logika. Pemanasan justru merusak glukosa oksidase (penghasil hidrogen peroksida) dan menaikkan HMF sebagai tanda kerusakan mutu.',
        E: 'Salah: kontradiktif dengan kalimat eksplisit bahwa panas mendehidrasi fruktosa menjadi HMF.',
      },
      correctReason:
        'Opsi B menjelaskan ketiga indikator secara simultan dan tepat menggunakan hubungan kausal yang didukung langsung oleh teks.',
      conclusion: 'Jawaban paling tepat adalah B.',
    },
    explanationFast: {
      trick:
        'Pola soal kasus lab: cocokkan 3 gejala (Mineral = normal, Diastase = turun, HMF = naik) langsung ke kalimat terakhir teks.',
      keywords: ['diastase turun drastis', 'lonjakan HMF', 'mineral stabil', 'pemanasan berlebih'],
      criticalInfo:
        'Waspadai kata ekstrem seperti "pasti", "seluruh", "satu-satunya" di soal penalaran ilmiah.',
      eliminationGuide:
        'A ("pasti" + salah reaksi), C (mineral stabil bukan rusak), D (membalik mutu), E ("tidak pernah" salah total).',
      readingStrategy:
        'Pahami perbedaan sifat kimia: mineral tahan panas, protein enzim rusak karena panas, fruktosa mengalami dehidrasi menjadi HMF.',
      commonPitfall:
        'Menganggap mineral normal berarti kualitas keseluruhan madu masih prima dan mengabaikan fungsi HMF sebagai penanda kerusakan.',
    },
  },

  // ===================== TEKS 2 (Soal 5–8) + GRAFIK =====================
  {
    number: 5,
    groupId: 2,
    competency: 'Interpretasi Grafik Ilmiah & Kondisi Batas',
    difficultyLabel: 'Menengah',
    type: 'single_choice',
    prompt:
      'Agar mortar cetak-3D dapat keluar dari nosel secara kontinu dengan laju regangan geser tidak nol (γ̇ > 0), tegangan geser τ yang diberikan pompa ekstrusi harus memenuhi syarat ....',
    options: [
      { letter: 'A', text: 'τ = 0 Pa' },
      { letter: 'B', text: '0 Pa < τ < 120 Pa' },
      { letter: 'C', text: 'τ = 120 Pa tepat agar tetap kaku' },
      { letter: 'D', text: 'τ > 120 Pa' },
      { letter: 'E', text: 'τ < 360 Pa tanpa batas bawah' },
    ],
    correctAnswer: 'D',
    irt: { a: 1.15, b: -0.2 },
    explanationFormal: {
      coreProblem:
        'Menentukan syarat matematis tegangan geser agar fluida Bingham (mortar cetak-3D) mulai mengalir dengan γ̇ > 0.',
      stimulusAnalysis:
        'Baik teks maupun grafik menunjukkan bahwa mortar cetak-3D memiliki tegangan luluh kritis τ_y = 120 Pa. Selama τ ≤ 120 Pa, mortar berperilaku seperti padatan kaku (γ̇ = 0). Baru setelah τ melampaui 120 Pa, γ̇ bernilai positif.',
      keyEvidence:
        'Teks: "...selama τ ≤ τ_y, material bersifat menyerupai padatan kaku sehingga laju regangan geser bernilai nol; begitu τ melampaui τ_y, mortar mengalir..." Grafik: kurva biru Bingham memotong sumbu vertikal tepat pada τ_y = 120 Pa.',
      optionBreakdown: {
        A: 'Pada τ = 0 Pa, mortar berada jauh di bawah ambang luluh sehingga tidak mengalir.',
        B: 'Rentang 0 < τ < 120 Pa masih berada di bawah tegangan luluh kritis sehingga γ̇ tetap nol.',
        C: 'Pada τ = 120 Pa tepat, batas kritis baru tercapai dan γ̇ masih sama dengan 0 (sesuai kalimat "selama τ ≤ τ_y").',
        D: 'Benar: γ̇ = (τ − 120)/3,0 bernilai lebih dari nol tepat ketika τ > 120 Pa.',
        E: 'Salah: tidak memiliki batas bawah sehingga mencakup kondisi τ ≤ 120 Pa yang membuat mortar tersumbat.',
      },
      correctReason:
        'Syarat mutlak γ̇ > 0 untuk fluida Bingham dengan τ_y = 120 Pa adalah τ > 120 Pa.',
      conclusion: 'Jawaban paling tepat adalah D (τ > 120 Pa).',
    },
    explanationFast: {
      trick:
        'Lihat titik start garis biru pada sumbu tegak (Y): mulai di angka 120 Pa. Jadi supaya mengalir (γ̇ > 0), nilainya wajib di atas 120 Pa.',
      keywords: ['tegangan luluh kritis', 'τ_y = 120 Pa', 'laju regangan tidak nol', 'τ > τ_y'],
      criticalInfo:
        'Tanda ketidaksamaan "≤" artinya titik 120 Pa belum mengalir!',
      eliminationGuide:
        'A, B, dan C semuanya ≤ 120 Pa (macet). E keliru karena "tanpa batas bawah" mengizinkan τ = 50 Pa.',
      readingStrategy:
        'Pada grafik reologi, selalu cek perpotongan sumbu Y untuk mendeteksi ada atau tidaknya yield stress.',
      commonPitfall:
        'Mengira τ = 120 Pa sudah menghasilkan aliran atau terkecoh angka titik potong 360 Pa.',
    },
  },
  {
    number: 6,
    groupId: 2,
    competency: 'Penalaran Kuantitatif dari Persamaan Teks',
    difficultyLabel: 'Tinggi',
    type: 'single_choice',
    prompt:
      'Berdasarkan persamaan profil kecepatan v(r) dan laju regangan geser |dv/dr| pada aliran laminar di dalam nosel silinder berjari-jari R, pernyataan yang benar mengenai kondisi fluida tepat di dinding dalam nosel (r = R) adalah ....',
    options: [
      {
        letter: 'A',
        text: 'Kecepatan partikel fluida maksimum (vₘₐₖₛ) dan laju regangan gesernya nol.',
      },
      {
        letter: 'B',
        text: 'Kecepatan partikel fluida bernilai nol, sedangkan laju regangan geser mencapai nilai maksimum sebesar (2·vₘₐₖₛ)/R.',
      },
      {
        letter: 'C',
        text: 'Kecepatan partikel fluida bernilai vₘₐₖₛ/2, sedangkan laju regangan geser bernilai vₘₐₖₛ/R².',
      },
      {
        letter: 'D',
        text: 'Kecepatan partikel fluida dan laju regangan gesernya sama-sama bernilai nol karena gesekan dinding.',
      },
      {
        letter: 'E',
        text: 'Kecepatan partikel fluida bernilai nol, sedangkan laju regangan geser bernilai (2·vₘₐₖₛ)/R².',
      },
    ],
    correctAnswer: 'B',
    irt: { a: 1.45, b: 0.7 },
    explanationFormal: {
      coreProblem:
        'Mengevaluasi dua fungsi fisika dari teks secara serentak pada posisi batas r = R (dinding dalam nosel).',
      stimulusAnalysis:
        'Substitusikan r = R ke kedua persamaan yang diberikan pada paragraf pertama: v(r) = vₘₐₖₛ(1 − r²/R²) dan |dv/dr| = (2·vₘₐₖₛ·r)/R².',
      keyEvidence:
        'Untuk r = R: v(R) = vₘₐₖₛ(1 − R²/R²) = vₘₐₖₛ(1 − 1) = 0. Sementara |dv/dr|(R) = (2·vₘₐₖₛ·R)/R² = (2·vₘₐₖₛ)/R (nilai maksimum karena r berada di rentang 0 ≤ r ≤ R).',
      optionBreakdown: {
        A: 'Salah: itu kondisi di PUSAT nosel (r = 0), bukan di dinding nosel (r = R).',
        B: 'Benar: substitusi r = R tepat menghasilkan v = 0 dan |dv/dr| = (2·vₘₐₖₛ)/R sebagai nilai maksimum sepanjang penampang.',
        C: 'Salah: substitusi aljabar keliru baik untuk kecepatan maupun laju geser.',
        D: 'Salah: kecepatan memang nol (kondisi tanpa selip), tetapi perubahan kecepatan terhadap radius justru paling curam di dinding.',
        E: 'Salah: lupa mencoret satu faktor R pada pembilang dan penyebut R/R² = 1/R.',
      },
      correctReason:
        'Evaluasi langsung pada r = R menghasilkan v(R) = 0 dan |dv/dr|ₘₐₖₛ = (2·vₘₐₖₛ)/R.',
      conclusion: 'Jawaban paling tepat adalah B.',
    },
    explanationFast: {
      trick:
        'Langsung colok r = R ke dua rumus! 1 − R²/R² = 0; lalu (2·vₘₐₖₛ·R)/R² coret satu R tersisa (2·vₘₐₖₛ)/R.',
      keywords: ['dinding dalam nosel', 'r = R', 'v(r)', '|dv/dr|'],
      criticalInfo:
        'Di pusat pipa (r = 0): paling cepat, geser nol. Di dinding pipa (r = R): berhenti, geser maksimum.',
      eliminationGuide:
        'A langsung gugur (kondisi pusat pipa). C & D salah hasil hitung. E jebakan lupa coret pangkat R!',
      readingStrategy:
        'Pahami fisik aliran pipa: fluida di dekat dinding tertahan gesekan, sementara perubahan kecepatan antarlapisan paling drastis di dekat dinding.',
      commonPitfall:
        'Tertukar antara posisi pusat pipa (r = 0) dan dinding pipa (r = R), atau salah menyederhanakan R/R².',
    },
  },
  {
    number: 7,
    groupId: 2,
    competency: 'Evaluasi Perbandingan Data Grafik & Teks',
    difficultyLabel: 'Sangat Tinggi',
    type: 'single_choice',
    prompt:
      'Dengan menganalisis kedua kurva pada grafik dan persamaan yang menyertainya, kesimpulan komparatif yang paling akurat antara Mortar Cetak-3D (Bingham) dan Suspensi Newtonian adalah ....',
    options: [
      {
        letter: 'A',
        text: 'Pada setiap laju regangan geser positif, Mortar Cetak-3D selalu membutuhkan tegangan geser lebih besar dibandingkan Suspensi Newtonian.',
      },
      {
        letter: 'B',
        text: 'Suspensi Newtonian memiliki viskositas dinamis yang lebih kecil (3,0 Pa·s) daripada viskositas plastis Mortar Cetak-3D (4,5 Pa·s).',
      },
      {
        letter: 'C',
        text: 'Pada laju regangan geser di bawah 80 s⁻¹, Mortar Cetak-3D membutuhkan tegangan geser lebih besar; namun di atas 80 s⁻¹, Suspensi Newtonian justru memerlukan tegangan geser lebih tinggi.',
      },
      {
        letter: 'D',
        text: 'Kedua material memiliki tegangan luluh kritis yang sama besar, yaitu 360 Pa, tepat pada titik perpotongan kedua kurva.',
      },
      {
        letter: 'E',
        text: 'Pada laju regangan geser 100 s⁻¹, selisih tegangan geser antara keduanya adalah 120 Pa dengan posisi Mortar Cetak-3D berada di atas.',
      },
    ],
    correctAnswer: 'C',
    irt: { a: 1.65, b: 1.25 },
    explanationFormal: {
      coreProblem:
        'Membandingkan nilai tegangan geser dan kemiringan kurva kedua fluida sebelum, tepat pada, dan sesudah titik perpotongan (80 s⁻¹, 360 Pa).',
      stimulusAnalysis:
        'Persamaan Bingham: τ_B = 120 + 3,0γ̇. Persamaan Newtonian: τ_N = 4,5γ̇. Keduanya bertemu di 120 + 3,0γ̇ = 4,5γ̇ → 1,5γ̇ = 120 → γ̇ = 80 s⁻¹ dan τ = 360 Pa. Karena gradien Newtonian (4,5) lebih curam dari Bingham (3,0), posisi relatif kedua garis berbalik setelah melewati 80 s⁻¹.',
      keyEvidence:
        'Uji titik: pada γ̇ = 40 s⁻¹ → τ_B = 240 Pa > τ_N = 180 Pa. Pada γ̇ = 80 s⁻¹ → τ_B = τ_N = 360 Pa. Pada γ̇ = 100 s⁻¹ → τ_B = 420 Pa < τ_N = 450 Pa.',
      optionBreakdown: {
        A: 'Salah: hanya berlaku untuk γ̇ < 80 s⁻¹. Di atas 80 s⁻¹, garis kuning Newtonian melampaui garis biru Bingham.',
        B: 'Salah: angkanya terbalik! Kemiringan Newtonian adalah 4,5 Pa·s, sedangkan viskositas plastis Bingham adalah 3,0 Pa·s.',
        C: 'Benar sepenuhnya: menggambarkan secara presisi pembalikan posisi kedua kurva pada ambang γ̇ = 80 s⁻¹.',
        D: 'Salah: titik (80 s⁻¹, 360 Pa) adalah titik kesamaan tegangan alir, bukan tegangan luluh kritis. Newtonian tidak memiliki tegangan luluh (τ_y = 0).',
        E: 'Salah: pada γ̇ = 100 s⁻¹, τ_N = 450 Pa dan τ_B = 420 Pa; selisihnya hanya 30 Pa dan posisi Suspensi Newtonian justru di atas.',
      },
      correctReason:
        'Opsi C tepat mengidentifikasi titik potong sebagai batas pembalikan dominasi tegangan geser kedua fluida.',
      conclusion: 'Jawaban paling tepat adalah C.',
    },
    explanationFast: {
      trick:
        'Gunakan uji 1 angka di kiri dan 1 angka di kanan titik potong 80 s⁻¹: di γ̇=0 Bingham menang (120 vs 0); di γ̇=100 Newtonian menang (450 vs 420).',
      keywords: ['titik potong', '80 s⁻¹', 'sebelum', 'sesudah', '4,5 vs 3,0'],
      criticalInfo:
        'Pernyataan absolut "selalu" hampir pasti patah saat dua garis saling berpotongan.',
      eliminationGuide:
        'A patah oleh kata "selalu". B terbalik angkanya. D salah definisi yield stress. E salah hitung di titik 100.',
      readingStrategy:
        'Saat melihat grafik dua garis yang berpotongan, jawaban HOTS sering menguji perubahan mana yang berada di atas sebelum dan sesudah titik potong.',
      commonPitfall:
        'Menganggap garis yang start lebih tinggi (Bingham) otomatis selalu lebih tinggi di seluruh grafik.',
    },
  },
  {
    number: 8,
    groupId: 2,
    competency: 'Evaluasi Implikasi Fisik & Penalaran Rekayasa',
    difficultyLabel: 'Tinggi',
    type: 'single_choice',
    prompt:
      'Apabila operator mesin cetak 3D menaikkan tegangan geser τ pada Mortar Cetak-3D dari 240 Pa menjadi 330 Pa (sementara suhu dan komposisi mortar tetap), dampak yang terjadi pada laju regangan geser serta makna rekayasanya adalah ....',
    options: [
      {
        letter: 'A',
        text: 'Viskositas plastis μ_p meningkat proporsional sehingga mortar semakin kaku di dalam nosel.',
      },
      {
        letter: 'B',
        text: 'Laju regangan geser meningkat dari 40 s⁻¹ menjadi 70 s⁻¹, sehingga laju aliran ekstrusi bertambah lancar.',
      },
      {
        letter: 'C',
        text: 'Laju regangan geser turun dari 70 s⁻¹ menjadi 40 s⁻¹ karena tegangan luluh ikut bergeser naik.',
      },
      {
        letter: 'D',
        text: 'Laju regangan geser tetap konstan pada 40 s⁻¹ sebab viskositas plastis Bingham bersifat tetap.',
      },
      {
        letter: 'E',
        text: 'Mortar mengalami perubahan sifat menjadi fluida Newtonian dengan tegangan luluh nol.',
      },
    ],
    correctAnswer: 'B',
    irt: { a: 1.4, b: 0.65 },
    explanationFormal: {
      coreProblem:
        'Menghitung perubahan laju regangan geser akibat kenaikan tegangan geser pada model Bingham dan menafsirkan efeknya terhadap aliran.',
      stimulusAnalysis:
        'Dari persamaan τ = 120 + 3,0·γ̇ diperoleh γ̇ = (τ − 120) / 3,0. Karena μ_p = 3,0 Pa·s konstan dan τ_y = 120 Pa tetap selama komposisi tidak berubah, kenaikan τ langsung menaikkan γ̇ secara linear.',
      keyEvidence:
        'Saat τ = 240 Pa: γ̇ = (240 − 120) / 3,0 = 120 / 3,0 = 40 s⁻¹. Saat τ = 330 Pa: γ̇ = (330 − 120) / 3,0 = 210 / 3,0 = 70 s⁻¹.',
      optionBreakdown: {
        A: 'Salah: pada fluida Bingham ideal, viskositas plastis μ_p bersifat konstan (tidak naik karena perubahan τ).',
        B: 'Benar: perhitungan presisi (40 s⁻¹ → 70 s⁻¹) dan makna fisiknya sesuai—gradien kecepatan naik sehingga ekstrusi lebih cepat.',
        C: 'Salah: arah perubahan terbalik dan tegangan luluh material tidak bergeser karena komposisi tetap.',
        D: 'Salah: γ̇ bergantung linear pada (τ − τ_y), bukan konstan.',
        E: 'Salah: menaikkan tekanan pompa tidak menghilangkan tegangan luluh intrinsik material.',
      },
      correctReason:
        'Kenaikan τ sebesar 90 Pa dibagi μ_p = 3,0 Pa·s menghasilkan kenaikan γ̇ tepat sebesar 30 s⁻¹ (dari 40 menjadi 70 s⁻¹).',
      conclusion: 'Jawaban paling tepat adalah B.',
    },
    explanationFast: {
      trick:
        'Hitung cepat selisihnya saja: Δτ = 330 − 240 = 90 Pa. Bagi μ_p = 3,0 → Δγ̇ = +30 s⁻¹! Satu-satunya opsi naik 30 adalah B (40 → 70).',
      keywords: ['240 Pa → 330 Pa', 'μ_p = 3,0 konstan', 'γ̇ = (τ − 120)/3,0'],
      criticalInfo:
        'Pada model Bingham, kemiringan (μ_p) dan titik start (τ_y) tetap; yang bergerak hanya τ dan γ̇.',
      eliminationGuide:
        'A (μ_p naik salah), C (turun salah), D (tetap salah), E (berubah jadi Newtonian salah).',
      readingStrategy:
        'Gunakan sifat kemiringan garis Δτ/Δγ̇ = μ_p agar tidak perlu menghitung panjang saat ujian berwaktu.',
      commonPitfall:
        'Lupa mengurangi τ_y = 120 Pa sebelum membagi dengan 3,0 (kalau lupa akan dapat 80 dan 110).',
    },
  },

  // ===================== TEKS 3 (Soal 9–12) =====================
  {
    number: 9,
    groupId: 3,
    competency: 'Analisis Informasi Tersurat & Perbandingan Konsep',
    difficultyLabel: 'Tinggi',
    type: 'single_choice',
    prompt:
      'Berdasarkan informasi dalam bacaan, pernyataan yang benar mengenai siklus hidup dan karakteristik transmisi Schistosoma japonicum adalah ....',
    options: [
      {
        letter: 'A',
        text: 'Larva serkaria menempel membentuk metaserkaria pada batang padi sebelum menginfeksi manusia lewat mulut.',
      },
      {
        letter: 'B',
        text: 'Telur cacing menetas menjadi mirasidium di dalam tubuh siput Oncomelania sebelum dilepaskan ke sungai.',
      },
      {
        letter: 'C',
        text: 'Infeksi ke inang definitif terjadi ketika larva serkaria menembus kulit secara langsung saat kontak dengan air sawah yang terkontaminasi.',
      },
      {
        letter: 'D',
        text: 'Cacing dewasa hidup secara soliter di dalam lumen usus besar dan bermigrasi ke ginjal untuk bertelur.',
      },
      {
        letter: 'E',
        text: 'Perkembangbiakan aseksual parasit hanya berlangsung di dalam paru-paru manusia setelah fase dewasa.',
      },
    ],
    correctAnswer: 'C',
    irt: { a: 1.35, b: 0.35 },
    explanationFormal: {
      coreProblem:
        'Membedakan secara presisi tempat menetas, rute infeksi, dan habitat cacing dewasa Schistosoma dibanding cacing hati Fasciola.',
      stimulusAnalysis:
        'Teks membedakan dua mekanisme secara tegas: Fasciola menular melalui konsumsi tumbuhan (metaserkaria), sedangkan Schistosoma menular melalui penetrasi langsung larva serkaria ke kulit dari perairan.',
      keyEvidence:
        '"Serkaria yang terapung di perairan sawah selanjutnya menembus kulit petani yang beraktivitas tanpa alas pelindung..."',
      optionBreakdown: {
        A: 'Salah: itu mekanisme Fasciola (lewat tumbuhan & mulut), bukan Schistosoma.',
        B: 'Salah: telur menetas di air tawar terlebih dahulu menjadi mirasidium, lalu mirasidium berenang mencari siput.',
        C: 'Benar: tepat menyatakan rute penetrasi kulit oleh larva serkaria dari air sawah yang tercemar.',
        D: 'Salah: cacing dewasa hidup BERPASANGAN (bukan soliter) di pembuluh darah vena mesenterika dekat usus dan hati (bukan ginjal).',
        E: 'Salah: perkembangbiakan aseksual berlangsung di dalam tubuh siput Oncomelania pada fase sporokista.',
      },
      correctReason:
        'Opsi C sesuai persis dengan rute infeksi, stadium larva infektif, dan media penularan dalam teks.',
      conclusion: 'Jawaban paling tepat adalah C.',
    },
    explanationFast: {
      trick:
        'Kunci pembeda utama Schistosoma vs Fasciola: Schistosoma = SERKARIA + TEMBUS KULIT (tanpa metaserkaria).',
      keywords: ['penetrasi langsung', 'serkaria', 'kulit petani', 'air sawah'],
      criticalInfo:
        'Lokasi bertelur = vena mesenterika; lokasi menetas = air tawar; lokasi aseksual = siput Oncomelania.',
      eliminationGuide:
        'A tertukar dengan Fasciola. B menukar tempat menetas. D membalik soliter & organ ginjal. E menukar tempat reproduksi aseksual.',
      readingStrategy:
        'Saat teks sains menampilkan perbandingan dua spesies (kontras "berbeda dengan..."), hampir pasti itu menjadi bahan soal.',
      commonPitfall:
        'Menggeneralisasi siklus hidup cacing hati Fasciola (lewat sayuran mentah) ke Schistosoma.',
    },
  },
  {
    number: 10,
    groupId: 3,
    competency: 'Penalaran Kronologis & Struktur Proses Biologis',
    difficultyLabel: 'Menengah',
    type: 'single_choice',
    prompt:
      'Urutan perkembangan siklus hidup Schistosoma japonicum yang paling tepat sejak keluar dari tubuh inang definitif hingga menginfeksi manusia kembali adalah ....',
    options: [
      { letter: 'A', text: 'Telur → serkaria → mirasidium → sporokista → cacing dewasa' },
      { letter: 'B', text: 'Telur → mirasidium → sporokista → serkaria → cacing dewasa' },
      { letter: 'C', text: 'Telur → sporokista → mirasidium → metaserkaria → cacing dewasa' },
      { letter: 'D', text: 'Telur → mirasidium → metaserkaria → serkaria → cacing dewasa' },
      { letter: 'E', text: 'Telur → serkaria → sporokista → mirasidium → cacing dewasa' },
    ],
    correctAnswer: 'B',
    irt: { a: 1.0, b: -0.4 },
    explanationFormal: {
      coreProblem:
        'Menyusun urutan tahapan metamorfosis Schistosoma japonicum secara kronologis berdasarkan paragraf kedua.',
      stimulusAnalysis:
        'Teks memaparkan secara runtut: telur keluar bersama feses → menetas di air menjadi mirasidium → masuk siput & menjadi sporokista → melepaskan serkaria → menembus kulit manusia dan tumbuh menjadi cacing dewasa di hati/vena usus.',
      keyEvidence:
        '"...telur menetas menjadi larva bersilia bernama mirasidium... Di dalam tubuh siput tersebut, mirasidium bermetamorfosis melalui fase sporokista... hingga melepaskan ribuan larva berekor bercabang yang disebut serkaria."',
      optionBreakdown: {
        A: 'Salah: posisi serkaria dan mirasidium terbalik.',
        B: 'Benar: urutan tepat Telur → mirasidium → sporokista → serkaria → cacing dewasa.',
        C: 'Salah: fase metaserkaria tidak ada pada Schistosoma dan urutan sporokista-mirasidium terbalik.',
        D: 'Salah: memasukkan tahap metaserkaria milik Fasciola.',
        E: 'Salah: menempatkan serkaria sebelum mirasidium dan sporokista.',
      },
      correctReason:
        'Rangkaian pada opsi B merepresentasikan alur perkembangan aktual tanpa menambahkan stadium dari genus lain.',
      conclusion: 'Jawaban paling tepat adalah B.',
    },
    explanationFast: {
      trick:
        'Jembatan keledai urutan: T-M-Sp-Se-D (Telur → Mirasidium → Sporokista → Serkaria → Dewasa). Dan coret semua yang ada kata "metaserkaria"!',
      keywords: ['mirasidium', 'sporokista', 'serkaria', 'tanpa metaserkaria'],
      criticalInfo:
        'Mirasidium = yang masuk ke siput; Serkaria = yang keluar dari siput dan masuk ke kulit.',
      eliminationGuide:
        'Langsung buang C dan D (ada metaserkaria). Buang A dan E karena serkaria ditaruh terlalu awal.',
      readingStrategy:
        'Garis bawahi kata hubung urutan ("menetas menjadi", "melalui fase", "hingga melepaskan") untuk memetakan rantai proses.',
      commonPitfall:
        'Terkecoh istilah metaserkaria yang muncul sekilas di paragraf pertama sebagai pembanding Fasciola.',
    },
  },
  {
    number: 11,
    groupId: 3,
    competency: 'Transfer Konsep Taksonomi & Analogi',
    difficultyLabel: 'Tinggi',
    type: 'single_choice',
    prompt:
      'Teks menggolongkan Schistosoma japonicum ke dalam filum yang sama dengan cacing hati Fasciola (Platyhelminthes). Parasit pada manusia berikut yang termasuk dalam satu filum tersebut adalah ....',
    options: [
      { letter: 'A', text: 'Cacing gelang (Ascaris lumbricoides)' },
      { letter: 'B', text: 'Cacing kremi (Enterobius vermicularis)' },
      { letter: 'C', text: 'Cacing pita (Taenia solium)' },
      { letter: 'D', text: 'Cacing tambang (Ancylostoma duodenale)' },
      { letter: 'E', text: 'Cacing filaria (Wuchereria bancrofti)' },
    ],
    correctAnswer: 'C',
    irt: { a: 1.2, b: 0.3 },
    explanationFormal: {
      coreProblem:
        'Mengidentifikasi organisme parasit manusia lain yang termasuk dalam filum Platyhelminthes (cacing pipih).',
      stimulusAnalysis:
        'Bacaan menyatakan Schistosoma dan Fasciola berada dalam filum Platyhelminthes (cacing pipih). Soal ini menguji transfer konsep literasi sains untuk membedakan Platyhelminthes dari Nematoda (cacing gilig).',
      keyEvidence:
        '"...siklus biologis cacing pipih parasit (filum Platyhelminthes) dari genus Schistosoma. Berbeda dengan cacing hati Fasciola..."',
      optionBreakdown: {
        A: 'Cacing gelang termasuk filum Nematoda (cacing gilig tidak bersegmen).',
        B: 'Cacing kremi termasuk filum Nematoda.',
        C: 'Benar: cacing pita (Taenia solium, kelas Cestoda) adalah bagian dari filum Platyhelminthes (cacing pipih), sekelompok dengan Trematoda (Fasciola dan Schistosoma).',
        D: 'Cacing tambang termasuk filum Nematoda.',
        E: 'Cacing filaria penyebab kaki gajah termasuk filum Nematoda.',
      },
      correctReason:
        'Di antara lima pilihan, hanya cacing pita yang merupakan cacing pipih (Platyhelminthes). Empat lainnya semuanya Nematoda.',
      conclusion: 'Jawaban paling tepat adalah C.',
    },
    explanationFast: {
      trick:
        'Gunakan aturan odd-one-out: 4 opsi (gelang, kremi, tambang, filaria) = cacing gilig (Nematoda). Cuma cacing pita yang pipih (Platyhelminthes)!',
      keywords: ['cacing pipih', 'Platyhelminthes', 'Fasciola', 'cacing pita'],
      criticalInfo:
        'Platyhelminthes = pipih (hati, darah, pita). Nematoda = gilig (perut/gelang, kremi, tambang, filaria).',
      eliminationGuide:
        'A, B, D, E seragam kelompok Nematoda, sehingga tersisa tunggal C.',
      readingStrategy:
        'Kenali pola soal literasi sains UTBK yang mengambil satu istilah taksonomi dari teks lalu meminta analogi spesiesnya.',
      commonPitfall:
        'Menghubungkan secara keliru cacing usus (kremi/gelang) dengan Schistosoma hanya karena sama-sama melibatkan feses.',
    },
  },
  {
    number: 12,
    groupId: 3,
    competency: 'Evaluasi Solusi & Pemecahan Masalah Berbasis Bukti',
    difficultyLabel: 'Sangat Tinggi',
    type: 'single_choice',
    prompt:
      'Apabila suatu dinas kesehatan hanya memiliki anggaran untuk menjalankan SATU paket intervensi paling efektif guna memutus rantai penularan skistosomiasis di lembah sawah irigasi, tindakan yang secara langsung menargetkan mata rantai kritis berdasarkan bacaan adalah ....',
    options: [
      {
        letter: 'A',
        text: 'Melarang warga mengonsumsi sayuran kangkung mentah sambil tetap membuang feses ternak ke parit irigasi.',
      },
      {
        letter: 'B',
        text: 'Mengintensifkan pembangunan sanitasi tertutup agar feses tidak mencemari saluran air sekaligus mengendalikan populasi siput Oncomelania di tepian sawah.',
      },
      {
        letter: 'C',
        text: 'Mengharuskan warga merebus air minum selama 30 menit tanpa menyediakan alas pelindung bagi petani di sawah.',
      },
      {
        letter: 'D',
        text: 'Memperbanyak aliran sungai lambat di sekitar permukiman untuk mempercepat penyebaran larva mirasidium menjauhi sawah.',
      },
      {
        letter: 'E',
        text: 'Membiarkan siput Oncomelania berkembang biak karena mereka merupakan predator alami larva serkaria.',
      },
    ],
    correctAnswer: 'B',
    irt: { a: 1.5, b: 0.9 },
    explanationFormal: {
      coreProblem:
        'Menilai strategi pencegahan paling efektif yang benar-benar memutus simpul utama siklus hidup Schistosoma japonicum.',
      stimulusAnalysis:
        'Rantai transmisi bergantung mutlak pada tiga simpul: (1) pencemaran air oleh feses yang membawa telur, (2) keberadaan siput perantara Oncomelania tempat reproduksi aseksual, dan (3) kontak kulit langsung petani dengan serkaria di air.',
      keyEvidence:
        'Paragraf kedua: "Rantai penularan berawal ketika telur cacing yang dikeluarkan melalui feses... mencemari saluran irigasi... mencari inang perantara spesifik, yaitu siput amfibi... Oncomelania."',
      optionBreakdown: {
        A: 'Salah: tidak efektif karena penularan Schistosoma bukan melalui konsumsi sayuran mentah (itu Fasciola), sedangkan pembuangan feses ke parit justru memelihara sumber telur.',
        B: 'Benar: menyasar dua simpul hulu sekaligus—mencegah telur masuk ke air dan menghilangkan inang perantara tempat serkaria diproduksi massal.',
        C: 'Salah: penularan utama terjadi melalui penetrasi kulit, bukan tertelan lewat air minum; tanpa pelindung kaki/tangan, petani tetap terinfeksi.',
        D: 'Salah: memperluas genangan/sungai beraliran lambat justru memperluas habitat ideal siput dan larva.',
        E: 'Salah: siput Oncomelania bukan predator serkaria, melainkan pabrik reproduksi aseksual yang melipatgandakan ribuan serkaria.',
      },
      correctReason:
        'Opsi B memutus hulu rantai (kontaminasi feses) dan inang amplifikasi (siput Oncomelania) secara akurat sesuai mekanisme biologis di bacaan.',
      conclusion: 'Jawaban paling tepat adalah B.',
    },
    explanationFast: {
      trick:
        'Cari tindakan yang mematikan titik awal (feses → air) dan pabrik penggandaan (siput Oncomelania).',
      keywords: ['memutus rantai', 'sanitasi tertutup', 'feses', 'pengendalian Oncomelania'],
      criticalInfo:
        'Jangan samakan pencegahan penyakit berbasis air kulit (sepatu bot, sanitasi, berantas siput) dengan pencegahan penyakit oral (rebus air/cuci sayur).',
      eliminationGuide:
        'Buang A (solusi salah sasaran untuk Fasciola). Buang C (hanya fokus minum). Buang D (memperburuk habitat). Buang E (membalik peran siput).',
      readingStrategy:
        'Pada soal solusi kesehatan, petakan dulu panah siklusnya; intervensi terbaik selalu memotong panah paling awal atau simpul spesifik.',
      commonPitfall:
        'Menganggap merebus air minum atau menghindari lalapan mentah sudah cukup menghentikan skistosomiasis.',
    },
  },

  // ===================== TEKS 4 (Soal 13–17 — 5 SOAL!) =====================
  {
    number: 13,
    groupId: 4,
    competency: 'Analisis Motif & Alasan Strategis',
    difficultyLabel: 'Tinggi',
    type: 'single_choice',
    prompt:
      'Alasan strategis paling mendasar yang mendorong pemerintah Indonesia mengumumkan Deklarasi Djuanda 1957 meskipun harus menghadapi penolakan keras dari negara-negara maritim besar adalah ....',
    options: [
      {
        letter: 'A',
        text: 'Menutup secara permanen seluruh jalur pelayaran perdagangan dunia agar kapal asing membayar bea masuk penuh.',
      },
      {
        letter: 'B',
        text: 'Menghapus kantong laut bebas warisan Ordonansi 1939 yang membelah kesatuan wilayah, melemahkan keamanan, dan menyulitkan pengawasan sumber daya laut nasional.',
      },
      {
        letter: 'C',
        text: 'Menarik simpati politik negara-negara kolonial Eropa supaya segera mempercepat pengesahan UNCLOS 1982.',
      },
      {
        letter: 'D',
        text: 'Menggantikan seluruh batas daratan Indonesia menjadi wilayah laut terbuka demi memperlancar navigasi militer asing.',
      },
      {
        letter: 'E',
        text: 'Membuktikan bahwa Indonesia memiliki kekuatan armada perang yang setara dengan negara maritim besar.',
      },
    ],
    correctAnswer: 'B',
    irt: { a: 1.25, b: 0.15 },
    explanationFormal: {
      coreProblem:
        'Mengidentifikasi akar permasalahan historis dan motif strategis penerbitan Deklarasi Djuanda 1957.',
      stimulusAnalysis:
        'Paragraf pertama menguraikan dampak buruk batas laut 3 mil versi Ordonansi Hindia Belanda 1939: munculnya "laut bebas" di tengah gugusan pulau, masuknya kapal perang asing, serta kerentanan keamanan dan pengelolaan sumber daya laut.',
      keyEvidence:
        '"Ketentuan warisan kolonial itu menciptakan kantong-kantong \'laut bebas\' di antara pulau-pulau nusantara, sehingga kapal perang asing leluasa berlayar membelah perairan domestik dan menyulitkan koordinasi keamanan maupun pengawasan sumber daya laut nasional."',
      optionBreakdown: {
        A: 'Salah: tujuan deklarasi adalah persatuan dan kedaulatan wilayah, bukan penutupan permanen perdagangan dunia (terbukti kemudian ada ALKI).',
        B: 'Benar: merangkum tepat tiga alasan inti—menyatukan wilayah, memperkuat keamanan, dan mengamankan pengawasan sumber daya laut.',
        C: 'Salah: negara maritim besar justru awalnya menolak tajam deklarasi tersebut, dan UNCLOS baru disahkan 25 tahun kemudian.',
        D: 'Salah: bertentangan total—justru menolak navigasi militer bebas yang membelah perairan domestik.',
        E: 'Salah: tidak ada klaim keunggulan armada perang di dalam teks; strategi yang dipakai adalah hukum dan diplomasi.',
      },
      correctReason:
        'Opsi B mencerminkan langsung alasan historis yang dipicu oleh kelemahan Ordonansi 1939.',
      conclusion: 'Jawaban paling tepat adalah B.',
    },
    explanationFast: {
      trick:
        'Cari masalah utama di paragraf 1 → itulah alasan lahirnya kebijakan di paragraf 2: 3 mil = ada "laut bebas" = bahaya keamanan & pengawasan SDA.',
      keywords: ['Ordonansi 1939', 'laut bebas', 'keamanan', 'pengawasan sumber daya'],
      criticalInfo:
        'Jangan menebak motif dengan kata ekstrem "menutup permanen" atau "kekuatan armada".',
      eliminationGuide:
        'A (terlalu ekstrem), C (membalik reaksi negara besar), D (kontradiktif), E (di luar teks).',
      readingStrategy:
        'Dalam teks sejarah kebijakan, selalu pasangkan "masalah sebelum kebijakan" dengan "tujuan kebijakan".',
      commonPitfall:
        'Mencampuradukkan motif Deklarasi Djuanda 1957 dengan tujuan ekonomi jangka panjang pasca-UNCLOS.',
    },
  },
  {
    number: 14,
    groupId: 4,
    competency: 'Penafsiran Makna Kontekstual Frasa',
    difficultyLabel: 'Tinggi',
    type: 'single_choice',
    prompt:
      'Dalam konteks paragraf ketiga, makna paling tepat dari frasa "hak lintas damai yang bersyarat" adalah ....',
    options: [
      {
        letter: 'A',
        text: 'Kebebasan mutlak bagi kapal perang asing untuk berlatih militer di perairan Indonesia tanpa izin.',
      },
      {
        letter: 'B',
        text: 'Izin melintas secara terus-menerus dan cepat bagi kapal maupun pesawat asing sepanjang tidak mengancam kedaulatan dan keamanan Indonesia.',
      },
      {
        letter: 'C',
        text: 'Kewajiban bagi setiap negara pantai untuk membiayai pengawalan seluruh kapal niaga asing di laut terbuka.',
      },
      {
        letter: 'D',
        text: 'Penghapusan seluruh jalur pelayaran internasional setelah UNCLOS 1982 resmi diberlakukan.',
      },
      {
        letter: 'E',
        text: 'Hak istimewa bagi negara maritim besar untuk menetapkan batas garis pantai baru di wilayah nusantara.',
      },
    ],
    correctAnswer: 'B',
    irt: { a: 1.3, b: 0.3 },
    explanationFormal: {
      coreProblem:
        'Menafsirkan makna kontekstual istilah diplomatik "hak lintas damai yang bersyarat" dari definisi penjelas yang menyertainya di kalimat yang sama.',
      stimulusAnalysis:
        'Penulis menempatkan penjelas langsung setelah frasa tersebut pada paragraf ketiga: melintas secara terus-menerus dan cepat tanpa mengancam keamanan negara pantai.',
      keyEvidence:
        '"...menerima kompromi \'hak lintas damai yang bersyarat\' serta koridor Alur Laut Kepulauan Indonesia (ALKI) bagi kapal dan pesawat asing yang melintas secara terus-menerus dan cepat tanpa mengancam keamanan negara pantai."',
      optionBreakdown: {
        A: 'Salah: melanggar kata "damai" dan "bersyarat"; latihan militer asing jelas mengancam keamanan.',
        B: 'Benar: memuat ketiga unsur makna kontekstual—izin melintas, sifat terus-menerus/cepat, dan syarat tidak mengancam keamanan.',
        C: 'Salah: tidak ada kewajiban membiayai pengawalan kapal asing dalam bacaan.',
        D: 'Salah: justru menyediakan koridor pelayaran internasional (ALKI).',
        E: 'Salah: kewenangan garis pangkal tetap berada di tangan negara kepulauan.',
      },
      correctReason:
        'Opsi B merupakan parafrasa langsung paling presisi dari frasa penjelas dalam teks.',
      conclusion: 'Jawaban paling tepat adalah B.',
    },
    explanationFast: {
      trick:
        'Istilah bertanda kutip di soal literasi biasanya langsung dijelaskan oleh kata "bagi...", "yaitu...", atau "yang..." tepat setelahnya!',
      keywords: ['melintas', 'terus-menerus dan cepat', 'tanpa mengancam keamanan'],
      criticalInfo:
        '"Damai" = tidak mengancam keamanan. "Bersyarat" = tidak boleh berhenti sembarangan atau melakukan aktivitas militer.',
      eliminationGuide:
        'A bertentangan dengan kata "damai". C, D, dan E sama sekali tidak didukung konteks kalimat.',
      readingStrategy:
        'Untuk soal makna frasa, baca kalimat sebelum dan sesudah tanda kutip sebagai satu kesatuan definisi.',
      commonPitfall:
        'Mengartikan "bersyarat" secara liar sebagai kewajiban membayar pajak atau berganti bendera.',
    },
  },
  {
    number: 15,
    groupId: 4,
    competency: 'Perbandingan Kebijakan & Analisis Struktur Teks',
    difficultyLabel: 'Sangat Tinggi',
    type: 'single_choice',
    prompt:
      'Perbedaan konseptual paling mendasar antara rezim Ordonansi Hindia Belanda 1939 dan doktrin Negara Kepulauan pascakompromi UNCLOS 1982 adalah ....',
    options: [
      {
        letter: 'A',
        text: 'Ordonansi 1939 memandang laut sebagai pemisah dengan kantong laut bebas di tengah nusantara, sedangkan doktrin Negara Kepulauan menjadikan laut sebagai pemersatu berdaulat yang tetap mengakomodasi koridor pelayaran dunia.',
      },
      {
        letter: 'B',
        text: 'Ordonansi 1939 menyatukan seluruh pulau dengan garis pangkal lurus, sedangkan UNCLOS 1982 mempersempit batas teritorial menjadi tiga mil.',
      },
      {
        letter: 'C',
        text: 'Keduanya sama-sama memperlakukan perairan antarpulau sebagai laut terbuka sehingga tidak ada perubahan hukum berarti.',
      },
      {
        letter: 'D',
        text: 'Ordonansi 1939 melarang seluruh kapal dagang melintas di antara pulau-pulau, sedangkan UNCLOS 1982 membuka kebebasan tanpa syarat.',
      },
      {
        letter: 'E',
        text: 'Doktrin Negara Kepulauan menghapus seluruh kedaulatan Indonesia atas pulau terluar demi mendapatkan pengakuan PBB.',
      },
    ],
    correctAnswer: 'A',
    irt: { a: 1.5, b: 0.8 },
    explanationFormal: {
      coreProblem:
        'Membandingkan dua kerangka hukum laut yang dijelaskan di paragraf 1, 2, dan 3 secara akurat.',
      stimulusAnalysis:
        'Paragraf 1 menjelaskan fragmentasi wilayah akibat batas 3 mil (Ordonansi 1939). Paragraf 2–3 menjelaskan transformasi cara pandang: laut menjadi pemersatu melalui garis pangkal lurus sekaligus dirajut dengan kompromi koridor ALKI.',
      keyEvidence:
        '"...laut bukan lagi diposisikan sebagai pemisah, melainkan pemersatu daratan yang utuh... mempertahankan kedaulatan penuh atas perairan kepulauan, namun secara bijaksana menerima kompromi..."',
      optionBreakdown: {
        A: 'Benar: memuat dua dimensi kontras sekaligus (laut pemisah vs pemersatu, dan ketiadaan vs adanya kompromi koridor ALKI).',
        B: 'Salah: isi kedua rezim dibalik sepenuhnya.',
        C: 'Salah: teks paragraf 4 menegaskan wilayah yurisdiksi laut Indonesia justru berlipat ganda secara sah.',
        D: 'Salah: Ordonansi 1939 justru membiarkan laut bebas bagi kapal asing, sedangkan UNCLOS menetapkan syarat damai (bukan tanpa syarat).',
        E: 'Salah: kedaulatan justru diperluas dan diperkuat oleh hukum internasional.',
      },
      correctReason:
        'Hanya opsi A yang menyajikan perbandingan akurat terhadap paradigma ruang sekaligus dimensi kompromi hukumnya.',
      conclusion: 'Jawaban paling tepat adalah A.',
    },
    explanationFast: {
      trick:
        'Rumus kontras 3 kata: 1939 = "3 mil, pemisah, bebas". UNCLOS 1982 = "garis lurus, pemersatu, bersyarat".',
      keywords: ['laut pemisah vs pemersatu', 'kantong laut bebas', 'koridor pelayaran'],
      criticalInfo:
        'Pengecoh perbandingan paling sering menukar atribut subjek A ke subjek B.',
      eliminationGuide:
        'B (terbalik), C ("tidak ada perubahan"), D (salah kedua sisi), E (kontradiktif).',
      readingStrategy:
        'Saat membandingkan dua konsep historis, buat tabel mental singkat berisi dua kolom sebelum mengecek opsi.',
      commonPitfall:
        'Mengira kompromi ALKI membuat perairan kepulauan kembali menjadi laut terbuka seperti 1939.',
    },
  },
  {
    number: 16,
    groupId: 4,
    competency: 'Evaluasi Dampak & Implikasi Jangka Panjang',
    difficultyLabel: 'Menengah',
    type: 'single_choice',
    prompt:
      'Berdasarkan paragraf keempat, dampak positif jangka panjang paling relevan dari masuknya doktrin negara kepulauan ke dalam UNCLOS 1982 adalah ....',
    options: [
      {
        letter: 'A',
        text: 'Hilangnya kebutuhan anggaran pertahanan maritim Indonesia secara drastis di seluruh perairan perbatasan.',
      },
      {
        letter: 'B',
        text: 'Berlipatgandanya luas yurisdiksi laut Indonesia secara sah sekaligus pengakuan atas peran Indonesia dalam membentuk hukum laut global yang adil dan stabil.',
      },
      {
        letter: 'C',
        text: 'Terdorongnya seluruh negara berkembang untuk menutup akses laut mereka dari perdagangan internasional.',
      },
      {
        letter: 'D',
        text: 'Menurunnya harga bahan bakar transportasi laut global karena penghapusan seluruh jalur ALKI.',
      },
      {
        letter: 'E',
        text: 'Tergantinya sistem hukum nasional Indonesia sepenuhnya oleh keputusan negara-negara maritim besar.',
      },
    ],
    correctAnswer: 'B',
    irt: { a: 1.1, b: -0.15 },
    explanationFormal: {
      coreProblem:
        'Menentukan dampak konkret yang secara eksplisit dan implisit ditekankan pada paragraf penutup.',
      stimulusAnalysis:
        'Paragraf keempat menyebutkan dua capaian utama: (1) legalisasi internasional yang melipatgandakan luas yurisdiksi laut Indonesia, dan (2) bukti kapasitas negara berkembang dalam merancang tata kelola hukum global yang adil dan stabil.',
      keyEvidence:
        '"...melipatgandakan luas wilayah yurisdiksi laut Indonesia secara sah... membuktikan bahwa negara berkembang mampu ikut merancang tata kelola hukum global yang berkeadilan dan stabil."',
      optionBreakdown: {
        A: 'Salah: tidak pernah disebutkan bahwa anggaran pertahanan hilang drastis.',
        B: 'Benar: merepresentasikan utuh dua dampak utama yang ditegaskan pada paragraf keempat.',
        C: 'Salah: Indonesia justru membuka koridor lintas damai, bukan menutup akses laut.',
        D: 'Salah: tidak ada klaim penurunan harga bahan bakar maupun penghapusan ALKI.',
        E: 'Salah: Indonesia justru menjadi perancang hukum global, bukan pihak yang tunduk kehilangan hukum nasional.',
      },
      correctReason:
        'Opsi B selaras 100% dengan simpulan paragraf keempat tanpa menambah asumsi di luar teks.',
      conclusion: 'Jawaban paling tepat adalah B.',
    },
    explanationFast: {
      trick:
        'Untuk pertanyaan paragraf terakhir, pastikan opsi merangkum dua ide penutup: yurisdiksi meluas + peran hukum global.',
      keywords: ['melipatgandakan yurisdiksi', 'secara sah', 'tata kelola hukum global'],
      criticalInfo:
        'Awas opsi "efek samping manis" yang tak disebut teks seperti anggaran militer turun drastis atau harga BBM turun.',
      eliminationGuide:
        'A, C, D, dan E seluruhnya memuat klaim di luar teks atau bertolak belakang dengan fakta.',
      readingStrategy:
        'Perhatikan penanda "Lebih jauh lagi" pada paragraf akhir; itu tanda bahwa penulis menambahkan dampak kedua yang setara pentingnya.',
      commonPitfall:
        'Menganggap pengakuan hukum otomatis menghapus kebutuhan pengamanan fisik laut.',
    },
  },
  {
    number: 17,
    groupId: 4,
    competency: 'Evaluasi Kebijakan & Perspektif Kritis',
    difficultyLabel: 'Sangat Tinggi',
    type: 'single_choice',
    prompt:
      'Mengapa pergeseran strategi tim diplomat Indonesia dari klaim sepihak menuju kompromi multilateral pada UNCLOS 1982 dinilai sebagai langkah yang bijaksana dalam konteks teks?',
    options: [
      {
        letter: 'A',
        text: 'Karena Indonesia menyerah terhadap tekanan negara besar demi menjaga keuntungan ekonomi jangka pendek semata.',
      },
      {
        letter: 'B',
        text: 'Karena langkah tersebut berhasil memadukan ketegasan prinsip kedaulatan wilayah dengan kepastian hukum internasional serta jaminan pelayaran global yang damai.',
      },
      {
        letter: 'C',
        text: 'Karena deklarasi sepihak pada 1957 terbukti tidak memiliki nilai strategis bagi keamanan kepulauan.',
      },
      {
        letter: 'D',
        text: 'Karena melalui kompromi itu Indonesia berhak menolak seluruh kapal asing melewati jalur ALKI kapan pun diinginkan.',
      },
      {
        letter: 'E',
        text: 'Karena Indonesia berhasil membatalkan berlakunya hukum internasional dan menggantinya dengan aturan domestik di seluruh samudra.',
      },
    ],
    correctAnswer: 'B',
    irt: { a: 1.55, b: 1.05 },
    explanationFormal: {
      coreProblem:
        'Mengevaluasi alasan penulis menilai positif pendekatan negosiasi multilateral yang dilakukan diplomasi Indonesia.',
      stimulusAnalysis:
        'Teks tidak membingkai kompromi sebagai kekalahan, melainkan sebagai keseimbangan cerdas: deklarasi 1957 meletakkan fondasi klaim strategis, lalu diplomasi multilateral mengubahnya menjadi norma internasional yang diakui tanpa memutus arus pelayaran dunia.',
      keyEvidence:
        '"...sikap konsisten Indonesia memadukan ketegasan kedaulatan dengan tanggung jawab terhadap pelayaran dunia..."',
      optionBreakdown: {
        A: 'Salah: nada dan isi teks justru memuji kompromi itu sebagai kebijakan cerdas, bukan menyerah.',
        B: 'Benar: menangkap sintesis utama teks antara kedaulatan nasional dan tanggung jawab komunitas internasional.',
        C: 'Salah: deklarasi 1957 dipuji sebagai pertaruhan diplomasi paling berani yang menjadi fondasi konsep negara kepulauan.',
        D: 'Salah: kapal asing tetap berhak melintas damai di ALKI sepanjang memenuhi syarat tidak mengancam keamanan.',
        E: 'Salah: Indonesia justru mengintegrasikan doktrinnya ke dalam hukum internasional mengikat (UNCLOS).',
      },
      correctReason:
        'Opsi B menjelaskan secara utuh alasan keseimbangan strategis yang mendasari penilaian positif penulis.',
      conclusion: 'Jawaban paling tepat adalah B.',
    },
    explanationFast: {
      trick:
        'Kenali nada (tone) penulis: positif-analitis. Kata kuncinya "memadukan ketegasan kedaulatan + tanggung jawab global".',
      keywords: ['memadukan', 'ketegasan kedaulatan', 'tanggung jawab pelayaran dunia'],
      criticalInfo:
        'Dalam literasi kebijakan, kompromi diplomatik ≠ kalah, melainkan menukar konsesi terbatas demi pengakuan permanen.',
      eliminationGuide:
        'Buang A (nada negatif "menyerah"), buang C (meremehkan 1957), buang D (melanggar perjanjian ALKI), buang E (hiperbolis).',
      readingStrategy:
        'Cocokkan pilihan jawaban dengan sikap evaluasi penulis ("bijaksana", "berani", "berkeadilan dan stabil").',
      commonPitfall:
        'Menilai menerima koridor ALKI sebagai tanda melemahnya kedaulatan nasional.',
    },
  },
];
