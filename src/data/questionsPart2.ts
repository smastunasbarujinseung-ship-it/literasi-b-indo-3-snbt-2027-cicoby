import type { QuestionItem } from '../types/quiz';

export const QUESTIONS_PART_2: QuestionItem[] = [
  // ===================== TEKS 5 (Soal 18–21) =====================
  {
    number: 18,
    groupId: 5,
    competency: 'Analisis Informasi Tersurat & Evaluasi Fakta',
    difficultyLabel: 'Menengah',
    type: 'single_choice',
    prompt:
      'Pernyataan faktual yang paling tepat sesuai dengan isi bacaan mengenai fenomena koleksi miniatur KronoArt adalah ....',
    options: [
      {
        letter: 'A',
        text: 'Daya tarik estetika dan cerita karakter merupakan satu-satunya faktor utama yang menjelaskan lonjakan permintaan koleksi KronoArt.',
      },
      {
        letter: 'B',
        text: 'Setiap pembeli dijamin memperoleh figur rahasia setelah membeli tepat tujuh puluh dua kemasan tertutup secara berurutan.',
      },
      {
        letter: 'C',
        text: 'Strategi pembatasan kuota tanpa pencetakan ulang yang bertemu lonjakan minat viral mendorong spekulasi dan kenaikan harga di pasar sekunder.',
      },
      {
        letter: 'D',
        text: 'Perusahaan menghapus penggunaan cip NFC pada rilis bertahap agar harga jual kembali tetap setara dengan harga ritel resmi.',
      },
      {
        letter: 'E',
        text: 'Video pembukaan kotak dari kreator gaya hidup hanya menarik minat kolektor lama tanpa memengaruhi segmen pasar baru.',
      },
    ],
    correctAnswer: 'C',
    irt: { a: 1.15, b: -0.25 },
    explanationFormal: {
      coreProblem:
        'Memilih satu pernyataan faktual yang akurat dan bebas dari distorsi makna di antara lima klaim tentang fenomena KronoArt.',
      stimulusAnalysis:
        'Paragraf keempat mengaitkan langsung tiga elemen: kuota rilis terbatas tanpa cetak ulang, lonjakan antusiasme viral, dan akibatnya berupa spekulasi serta lonjakan harga jual kembali di pasar sekunder.',
      keyEvidence:
        '"Pembatasan pasokan di tengah gelombang antusiasme viral segera menciptakan antrean panjang, mendorong aktivitas spekulasi di pasar sekunder, dan mengerek harga jual kembali beberapa kali lipat dari harga ritel resmi."',
      optionBreakdown: {
        A: 'Salah: paragraf 1 tegas membantah ("bukanlah satu-satunya motor utama ledakan permintaan").',
        B: 'Salah: probabilitas 1 banding 72 berarti peluang statistik per paket, bukan jaminan pasti setelah 72 pembelian.',
        C: 'Benar: selaras persis dengan hubungan sebab-akibat yang dipaparkan pada paragraf 4.',
        D: 'Salah: teks tidak pernah menyatakan penghapusan cip NFC; justru cip itu bagian identitas produk.',
        E: 'Salah: paragraf 3 menyatakan minat pasar bergeser JAUH melampaui segmen kolektor awalnya.',
      },
      correctReason:
        'Opsi C merupakan satu-satunya pernyataan yang akurat tanpa mengubah probabilitas atau membalik fakta teks.',
      conclusion: 'Jawaban paling tepat adalah C.',
    },
    explanationFast: {
      trick:
        'Deteksi jebakan probabilitas & kata mutlak: "satu-satunya" (A), "dijamin" (B), dan "hanya" (E) langsung gugur!',
      keywords: ['kuota terbatas', 'tanpa cetak ulang', 'spekulasi', 'pasar sekunder'],
      criticalInfo:
        'Peluang 1:72 ≠ garansi pasti dapat di percobaan ke-72.',
      eliminationGuide:
        'A (berlawanan paragraf 1), B (salah konsep peluang), D (informasi dikarang), E (berlawanan paragraf 3).',
      readingStrategy:
        'Eliminasi lebih dulu opsi yang memuat absolutisme ("hanya", "satu-satunya", "dijamin pasti") lalu verifikasi sisanya ke teks.',
      commonPitfall:
        'Mengira probabilitas 1/72 berarti setelah membeli 72 kotak pasti mendapat varian rahasia.',
    },
  },
  {
    number: 19,
    groupId: 5,
    competency: 'Penafsiran Makna Kontekstual & Psikologi Ekonomi',
    difficultyLabel: 'Tinggi',
    type: 'single_choice',
    prompt:
      'Dalam konteks paragraf kedua, maksud paling tepat dari mekanisme "mystery pack" yang memanfaatkan "intermittent reward" adalah ....',
    options: [
      {
        letter: 'A',
        text: 'Strategi diskon bertahap yang diberikan secara transparan kepada pembeli yang memesan dalam jumlah besar.',
      },
      {
        letter: 'B',
        text: 'Model penjualan dalam kemasan tertutup acak yang memberi kepuasan tidak pasti sehingga memicu pembelian berulang akibat bias keengganan rugi.',
      },
      {
        letter: 'C',
        text: 'Metode produksi massal tanpa standar kualitas agar varian langka dapat diproduksi lebih murah.',
      },
      {
        letter: 'D',
        text: 'Skema lelang terbuka di mana pembeli dapat memilih varian figur favorit sebelum membayar harga tertinggi.',
      },
      {
        letter: 'E',
        text: 'Penjualan produk digital murni tanpa objek fisik untuk memangkas biaya distribusi logistik.',
      },
    ],
    correctAnswer: 'B',
    irt: { a: 1.35, b: 0.4 },
    explanationFormal: {
      coreProblem:
        'Menafsirkan makna istilah pemasaran "mystery pack" sekaligus mekanisme psikologis "intermittent reward" yang memicunya.',
      stimulusAnalysis:
        'Paragraf kedua menjelaskan dua lapisan: (1) wujud fisiknya adalah kemasan tertutup acak tanpa memperlihatkan isi varian; (2) mekanisme psikologisnya adalah imbalan tidak menentu yang dipadukan dengan bias loss aversion sehingga konsumen mengulang pembelian.',
      keyEvidence:
        '"...sistem \'mystery pack\' atau kemasan tertutup acak yang tidak memperlihatkan varian figur di dalamnya hingga segel dibuka... ketidakpastian hasil memicu imbalan psikologis tak menentu (intermittent reward)... bias keengganan rugi (loss aversion) mendorongnya mengulang pembelian..."',
      optionBreakdown: {
        A: 'Salah: tidak membahas diskon transparan atau pembelian grosir.',
        B: 'Benar: memadukan definisi operasional (kemasan tertutup acak) dan efek psikologisnya (pembelian berulang akibat loss aversion).',
        C: 'Salah: bukan soal penghematan biaya atau kualitas rendah.',
        D: 'Salah: pembeli justru tidak tahu dan tidak bisa memilih varian sebelum segel dibuka.',
        E: 'Salah: produk KronoArt bersifat phygital (figur vinil fisik + cip NFC digital), bukan digital murni.',
      },
      correctReason:
        'Opsi B menjelaskan kedua komponen (bentuk kemasan dan dampak perilaku ekonomi) secara tepat dan lengkap.',
      conclusion: 'Jawaban paling tepat adalah B.',
    },
    explanationFast: {
      trick:
        'Gabungkan dua kunci paragraf 2: mystery pack = tutup acak; intermittent reward = hasil tak pasti → beli lagi karena tak mau rugi (loss aversion).',
      keywords: ['kemasan tertutup acak', 'ketidakpastian hasil', 'loss aversion', 'pembelian berulang'],
      criticalInfo:
        'Intermittent = berselang-seling/tak menentu; bukan diskon rutin atau lelang terbuka.',
      eliminationGuide:
        'A (diskon), C (biaya produksi), D (memilih varian sebelum bayar), E (digital murni) semuanya melenceng.',
      readingStrategy:
        'Perhatikan istilah bahasa Inggris dalam tanda kurung—penulis selalu menyediakan padanan atau definisinya di kalimat berdekatan.',
      commonPitfall:
        'Menjawab "metode produksi acak" padahal yang acak adalah pengemasan/pemilihannya saat penjualan, bukan standar mutunya.',
    },
  },
  {
    number: 20,
    groupId: 5,
    competency: 'Analisis Kausalitas Ekonomi & Determinan Permintaan',
    difficultyLabel: 'Tinggi',
    type: 'single_choice',
    prompt:
      'Dalam teori permintaan ekonomi, unggahan video pembukaan kotak (unboxing) oleh kreator gaya hidup dan musisi regional pada paragraf ketiga terutama menggeser permintaan melalui faktor ....',
    options: [
      { letter: 'A', text: 'Penurunan biaya bahan baku vinil di pabrik' },
      { letter: 'B', text: 'Perubahan selera, tren sosial, dan ekspektasi konsumen (efek FOMO)' },
      { letter: 'C', text: 'Kenaikan harga jual kembali di pasar sekunder' },
      { letter: 'D', text: 'Penurunan pendapatan riil masyarakat perkotaan' },
      { letter: 'E', text: 'Penghapusan seluruh barang substitusi di pasar hiburan' },
    ],
    correctAnswer: 'B',
    irt: { a: 1.3, b: 0.35 },
    explanationFormal: {
      coreProblem:
        'Mengidentifikasi determinan non-harga yang menggeser kurva permintaan berdasarkan bukti perilaku konsumen pada paragraf ketiga.',
      stimulusAnalysis:
        'Paragraf ketiga menyatakan bahwa paparan visual berulang dari influencer membentuk "norma selera baru" dan mengaktifkan "fear of missing out" (FOMO), yang memperluas minat pasar melampaui kolektor awal.',
      keyEvidence:
        '"Paparan visual berulang ini membentuk norma selera baru sekaligus mengaktifkan fenomena takut ketinggalan (fear of missing out) di kalangan penggemar baru."',
      optionBreakdown: {
        A: 'Salah: biaya bahan baku merupakan determinan sisi PENAWARAN, bukan permintaan.',
        B: 'Benar: selera/preferensi dan efek tren sosial adalah faktor non-harga klasik yang menggeser kurva permintaan ke kanan.',
        C: 'Salah: kenaikan harga jual kembali adalah AKIBAT dari melonjaknya permintaan dan terbatasnya pasokan, bukan pemicu awal dari video kreator.',
        D: 'Salah: penurunan pendapatan umumnya menurunkan permintaan barang tersier/koleksi, bukan melonjakkannya.',
        E: 'Salah: tidak pernah disebutkan hilangnya barang substitusi.',
      },
      correctReason:
        'Teks secara langsung menautkan pengaruh kreator konten dengan pembentukan norma selera baru dan FOMO, yang merupakan determinan permintaan (selera/tren).',
      conclusion: 'Jawaban paling tepat adalah B.',
    },
    explanationFast: {
      trick:
        'Influencer + viral + FOMO = determinan permintaan berupa SELERA & TREN konsumen.',
      keywords: ['norma selera baru', 'FOMO', 'influencer', 'permintaan'],
      criticalInfo:
        'Bedakan penyebab pergeseran (selera) vs akibat di pasar (harga naik) vs sisi penawaran (biaya produksi).',
      eliminationGuide:
        'A sisi penawaran. C adalah akibat bukan penyebab. D justru menekan barang koleksi. E tidak ada di teks.',
      readingStrategy:
        'Pada literasi ekonomi, petakan kalimat ke sumbu "Permintaan (konsumen)" atau "Penawaran (produsen)".',
      commonPitfall:
        'Memilih kenaikan harga pasar sekunder karena terasa berkaitan langsung, padahal itu dampak akhirnya.',
    },
  },
  {
    number: 21,
    groupId: 5,
    competency: 'Penalaran Kurva Permintaan-Penawaran & HOTS Ekonomi',
    difficultyLabel: 'Sangat Tinggi',
    type: 'single_choice',
    prompt:
      'Apabila fenomena viral di media sosial (paragraf 3) dan disiplin kuota produksi sangat terbatas tanpa cetak ulang (paragraf 4) digambarkan secara bersamaan pada diagram permintaan dan penawaran pasar sekunder, kondisi yang paling tepat menjelaskan lonjakan harga jual kembali adalah ....',
    options: [
      {
        letter: 'A',
        text: 'Kurva permintaan bergeser ke kiri dan kurva penawaran bergeser ke kanan sehingga tercipta kelebihan pasokan.',
      },
      {
        letter: 'B',
        text: 'Kurva permintaan bergeser tajam ke kanan di tengah penawaran yang terbatas/bergeser relatif ke kiri sehingga harga keseimbangan melonjak drastis.',
      },
      {
        letter: 'C',
        text: 'Kedua kurva tetap diam, tetapi pemerintah menurunkan harga eceran tertinggi di pasar sekunder.',
      },
      {
        letter: 'D',
        text: 'Kurva permintaan bergeser ke kiri karena konsumen menghindari ketidakpastian mystery pack.',
      },
      {
        letter: 'E',
        text: 'Kurva penawaran bergeser jauh ke kanan akibat pencetakan ulang massal untuk memenuhi antrean.',
      },
    ],
    correctAnswer: 'B',
    irt: { a: 1.6, b: 1.15 },
    explanationFormal: {
      coreProblem:
        'Menerjemahkan dua fenomena simultan dalam bacaan (gelombang viral + pembatasan kuota tanpa cetak ulang) ke arah pergeseran kurva permintaan dan penawaran.',
      stimulusAnalysis:
        'Gelombang viral/FOMO meningkatkan kesediaan beli pada setiap tingkat harga → kurva permintaan (D) bergeser ke KANAN. Di sisi lain, kebijakan batch drop sangat terbatas tanpa cetak ulang menahan/menyempitkan ketersediaan barang → kurva penawaran (S) terbatas atau bergeser ke KIRI. Kombinasi keduanya menciptakan kelangkaan (excess demand) yang mendorong harga keseimbangan melambung jauh.',
      keyEvidence:
        'Paragraf 3: "...minat pasar bergeser jauh melampaui segmen kolektor awalnya." Paragraf 4: "Pembatasan pasokan di tengah gelombang antusiasme viral segera menciptakan antrean panjang... dan mengerek harga jual kembali beberapa kali lipat."',
      optionBreakdown: {
        A: 'Salah: itu justru menyebabkan surplus pasokan dan menjatuhkan harga.',
        B: 'Benar: D bergeser ke kanan + S terbatas/bergeser ke kiri secara matematis dan grafis selalu menaikkan harga keseimbangan.',
        C: 'Salah: tidak ada intervensi pemerintah maupun kondisi kurva diam.',
        D: 'Salah: bertentangan dengan fakta bahwa antusiasme konsumen justru melonjak tajam.',
        E: 'Salah: paragraf 4 tegas menyatakan "tanpa pencetakan ulang".',
      },
      correctReason:
        'Hanya kombinasi permintaan meningkat (ke kanan) dan pasokan terbatas/menyempit (ke kiri) yang secara pasti menghasilkan lonjakan harga keseimbangan beberapa kali lipat.',
      conclusion: 'Jawaban paling tepat adalah B.',
    },
    explanationFast: {
      trick:
        'Viral = Demand ↑ (geser kanan). Batch terbatas = Supply ↓ (geser kiri). Hasil pasti: Harga ↑↑↑!',
      keywords: ['permintaan ke kanan', 'penawaran terbatas', 'harga keseimbangan melonjak'],
      criticalInfo:
        'Ingat hukum grafis cepat: D kanan + S kiri → P pasti NAIK berlipat-lipat.',
      eliminationGuide:
        'A (harga turun), C (diam), D (D ke kiri salah), E (bertentangan dengan "tanpa cetak ulang").',
      readingStrategy:
        'Pisahkan kalimat pemicu konsumen (Demand) dan pemicu produsen (Supply) sebelum menentukan arah panah kurva.',
      commonPitfall:
        'Mengira "harga naik" berarti kurva penawaran ikut bergeser ke kanan (padahal barang yang dijual justru dibatasi).',
    },
  },

  // ===================== TEKS 6 (Soal 22–25) =====================
  {
    number: 22,
    groupId: 6,
    competency: 'Evaluasi Kebijakan Keberlanjutan',
    difficultyLabel: 'Tinggi',
    type: 'single_choice',
    prompt:
      'Pendekatan pengendalian ekspansi tambak udang intensif yang paling selaras dengan prinsip pembangunan berkelanjutan menurut gagasan utama bacaan adalah ....',
    options: [
      {
        letter: 'A',
        text: 'Menutup seluruh tambak udang di Indonesia secara mutlak tanpa mempertimbangkan dampaknya terhadap pendapatan daerah dan lapangan kerja.',
      },
      {
        letter: 'B',
        text: 'Memperluas lahan tambak superintensif di seluruh hutan mangrove demi memaksimalkan penerimaan ekspor perikanan jangka pendek.',
      },
      {
        letter: 'C',
        text: 'Menerapkan tata kelola terintegrasi berbasis daya dukung lingkungan, model wanamina, audit limbah, serta partisipasi aktif masyarakat pesisir.',
      },
      {
        letter: 'D',
        text: 'Memberikan sanksi administratif hanya kepada nelayan tradisional karena mereka tidak menghasilkan devisa ekspor sebesar tambak besar.',
      },
      {
        letter: 'E',
        text: 'Memusatkan seluruh perancangan aturan di pemerintah pusat agar tidak terhambat proses edukasi komunitas lokal.',
      },
    ],
    correctAnswer: 'C',
    irt: { a: 1.3, b: 0.25 },
    explanationFormal: {
      coreProblem:
        'Mengidentifikasi rumusan kebijakan paling komprehensif dan selaras dengan tiga pilar keberlanjutan (ekonomi, ekologi, sosial) dalam teks.',
      stimulusAnalysis:
        'Paragraf 2 menolak pelarangan mutlak maupun ekspansi destruktif. Paragraf 3–4 mengajukan solusi terintegrasi: zonasi daya dukung, wanamina (silvofishery), insentif pembayaran jasa lingkungan, audit limbah, serta partisipasi aktif komunitas lokal.',
      keyEvidence:
        '"Solusi yang selaras dengan prinsip pembangunan berkelanjutan justru menuntut tata kelola terintegrasi yang menyeimbangkan produktivitas ekonomi, perlindungan keanekaragaman hayati, dan keadilan sosial..."',
      optionBreakdown: {
        A: 'Salah: secara eksplisit ditolak paragraf 2 sebagai jalan keluar yang tidak realistis.',
        B: 'Salah: ini akar masalah yang dikritik pada paragraf 1.',
        C: 'Benar: merangkum utuh solusi ekologis, manajerial, dan partisipatif dari paragraf 2–4.',
        D: 'Salah: tidak adil dan bertentangan dengan teks—nelayan tradisional justru korban pertama pencemaran limbah pakan.',
        E: 'Salah: paragraf 4 menegaskan aturan sepihak tanpa keterlibatan komunitas lokal terbukti rapuh.',
      },
      correctReason:
        'Opsi C adalah satu-satunya opsi yang menyatukan ketiga dimensi keberlanjutan sebagaimana diajukan penulis.',
      conclusion: 'Jawaban paling tepat adalah C.',
    },
    explanationFast: {
      trick:
        'Jawaban kebijakan ideal SDGs di UTBK selalu menghindari dua ekstrem (tutup total vs gas pol) dan memilih kata kunci "terintegrasi + partisipasi".',
      keywords: ['tata kelola terintegrasi', 'wanamina', 'audit limbah', 'partisipasi masyarakat'],
      criticalInfo:
        'Pelarangan total (A) dan ekspansi bebas (B) sama-sama dikritik di teks.',
      eliminationGuide:
        'A (ekstrem tutup total), B (ekstrem rusak lingkungan), D (menyalahkan korban), E (menolak partisipasi).',
      readingStrategy:
        'Perhatikan kalimat transisi "bukanlah... melainkan..." karena di sanalah posisi sikap utama penulis diletakkan.',
      commonPitfall:
        'Tergoda memilih opsi A karena terdengar paling "pro-lingkungan", padahal teks jelas menilai langkah itu tidak realistis.',
    },
  },
  {
    number: 23,
    groupId: 6,
    competency: 'Penafsiran Makna Metafora Ilmiah & Kontekstual',
    difficultyLabel: 'Tinggi',
    type: 'single_choice',
    prompt:
      'Maksud ungkapan "benteng karbon biru" pada paragraf pertama paling tepat merujuk pada peran ekosistem mangrove sebagai ....',
    options: [
      {
        letter: 'A',
        text: 'Tambang sumber daya mineral biru di dasar laut yang menghasilkan cadangan energi fosil baru.',
      },
      {
        letter: 'B',
        text: 'Pelindung alami kawasan pesisir yang sekaligus memiliki kapasitas penyimpanan karbon sangat tinggi dibandingkan hutan daratan tropis.',
      },
      {
        letter: 'C',
        text: 'Bangunan tanggul beton berwarna biru untuk mencegah masuknya kapal penangkap ikan ilegal.',
      },
      {
        letter: 'D',
        text: 'Instalasi penyaring limbah pakan tambak buatan yang dioperasikan koperasi pesisir.',
      },
      {
        letter: 'E',
        text: 'Cadangan gas karbon dioksida bebas yang dilepaskan ke atmosfer saat air laut surut.',
      },
    ],
    correctAnswer: 'B',
    irt: { a: 1.2, b: 0.15 },
    explanationFormal: {
      coreProblem:
        'Menafsirkan makna kontekstual metafora ekologis "benteng karbon biru" dengan memadukan petunjuk sebelum dan sesudah ungkapan tersebut.',
      stimulusAnalysis:
        'Kalimat sebelumnya menekankan fungsi mangrove sebagai penahan gelombang, pencegah intrusi air asin, dan tempat pemijahan (fungsi "benteng"). Kalimat yang memuat ungkapan itu menambahkan fungsi penyerapan dan penyimpanan cadangan karbon pesisir sangat padat (fungsi "karbon biru").',
      keyEvidence:
        '"...menghilangkan akar penahan gelombang, mempercepat intrusi air asin... meruntuhkan fungsi mangrove sebagai \'benteng karbon biru\' yang mampu menyimpan cadangan karbon per hektare beberapa kali lebih padat dibandingkan hutan daratan tropis."',
      optionBreakdown: {
        A: 'Salah: tidak ada kaitannya dengan tambang mineral atau energi fosil.',
        B: 'Benar: memadukan unsur "benteng" (pelindung pesisir) dan "karbon biru" (penyimpan karbon pesisir berkepadatan tinggi).',
        C: 'Salah: ini tafsiran harfiah keliru terhadap kata "benteng" dan "biru".',
        D: 'Salah: mengacu pada ekosistem alami mangrove, bukan mesin penyaring buatan.',
        E: 'Salah: mangrove MENYIMPAN karbon, bukan melepaskannya ke atmosfer.',
      },
      correctReason:
        'Opsi B menjelaskan kedua lapis makna—metafora pelindung dan istilah sains blue carbon—secara akurat.',
      conclusion: 'Jawaban paling tepat adalah B.',
    },
    explanationFast: {
      trick:
        'Pecah dua kata: "benteng" = pelindung pesisir; "karbon biru" = penyimpan karbon ekosistem laut/mangrove.',
      keywords: ['penahan gelombang', 'mangrove', 'menyimpan cadangan karbon'],
      criticalInfo:
        'Jangan menafsirkan metafora secara harfiah (tanggul beton biru) atau membalik arah proses (melepas vs menyimpan).',
      eliminationGuide:
        'A (tambang), C (harfiah tanggul beton), D (instalasi buatan), E (melepas ≠ menyimpan).',
      readingStrategy:
        'Gabungkan kalimat tepat sebelum frasa kiasan dan klausa penjelas tepat sesudahnya.',
      commonPitfall:
        'Hanya menangkap aspek "penyimpan karbon" dan melupakan konteks perlindungan pantai, atau salah menafsirkan sebagai pelepasan karbon.',
    },
  },
  {
    number: 24,
    groupId: 6,
    competency: 'Evaluasi Kekuatan Argumen Penulis',
    difficultyLabel: 'Sangat Tinggi',
    type: 'single_choice',
    prompt:
      'Salah satu kekuatan utama argumentasi yang dibangun penulis dalam wacana tersebut adalah ....',
    options: [
      {
        letter: 'A',
        text: 'Menyajikan sudut pandang berimbang yang menolak ekstremitas kebijakan, disertai instrumen solusi konkret serta penegasan peran masyarakat lokal.',
      },
      {
        letter: 'B',
        text: 'Menghilangkan seluruh pertimbangan ekonomi daerah agar pembahasan sepenuhnya berfokus pada biologi tanaman mangrove.',
      },
      {
        letter: 'C',
        text: 'Menggunakan pendekatan parsial yang hanya mewajibkan pembangunan tanggul fisik tanpa menata kualitas air limbah.',
      },
      {
        letter: 'D',
        text: 'Mengabaikan ketimpangan dampak sosial terhadap perempuan pengolah hasil laut dan nelayan tradisional.',
      },
      {
        letter: 'E',
        text: 'Menuntut penghentian seluruh aktivitas akuakultur dalam waktu satu tahun tanpa menyiapkan insentif fiskal pengganti.',
      },
    ],
    correctAnswer: 'A',
    irt: { a: 1.45, b: 0.75 },
    explanationFormal: {
      coreProblem:
        'Menilai kualitas dan kekuatan penalaran retoris penulis dalam membangun argumen kebijakan pesisir.',
      stimulusAnalysis:
        'Alur teks bersifat sistematis dan berimbang: (1) mengurai kerugian ekologis nyata, (2) mengakui realitas fiskal dan lapangan kerja daerah, (3) mengusulkan perangkat kebijakan spesifik (zonasi, wanamina, insentif fiskal, audit limbah), dan (4) menekankan partisipasi komunitas sebagai kunci keberhasilan.',
      keyEvidence:
        'Paragraf 2–4 memuat keseimbangan klaim, instrumen kebijakan operasional, serta dimensi sosial (nelayan tradisional, perempuan pengolah hasil laut, koperasi pesisir).',
      optionBreakdown: {
        A: 'Benar: merangkum tepat keunggulan struktural dan substantif argumen penulis (berimbang, operasional, inklusif).',
        B: 'Salah: penulis justru mengakui pendapatan fiskal dan lapangan kerja daerah sebagai pertimbangan nyata.',
        C: 'Salah: teks mendorong strategi komprehensif termasuk audit baku mutu air limbah, bukan tanggul fisik parsial.',
        D: 'Salah: penulis secara eksplisit menyebut nelayan tradisional dan perempuan pengolah hasil laut.',
        E: 'Salah: berlawanan langsung dengan isi paragraf 2 dan 3 (bukan larangan mutlak dan ada insentif jasa lingkungan).',
      },
      correctReason:
        'Kekuatan teks terletak pada keseimbangan normatif-praktis: tidak hitam-putih, menyodorkan instrumen kebijakan terukur, dan menempatkan warga sebagai aktor.',
      conclusion: 'Jawaban paling tepat adalah A.',
    },
    explanationFast: {
      trick:
        'Ciri argumen kuat dalam soal evaluasi teks: berimbang (non-ekstrem) + solusi konkret + inklusif secara sosial.',
      keywords: ['berimbang', 'menolak ekstremitas', 'solusi konkret', 'peran masyarakat lokal'],
      criticalInfo:
        'Empat pengecoh (B–E) sengaja memotret argumen yang timpang/parsial—kebalikan dari teks asli.',
      eliminationGuide:
        'B ("menghilangkan ekonomi"), C ("parsial"), D ("mengabaikan sosial"), E ("penghentian tanpa insentif") semuanya mudah dicoret.',
      readingStrategy:
        'Untuk soal kualitas argumen, nilai cara penulis menyusun klaim dan bukti—bukan sekadar mengulang satu fakta kecil.',
      commonPitfall:
        'Mengira argumen paling tegas berarti harus memilih opsi yang paling ekstrem atau melarang total.',
    },
  },
  {
    number: 25,
    groupId: 6,
    competency: 'Prediksi Dampak Sistemik Jangka Panjang',
    difficultyLabel: 'Sangat Tinggi',
    type: 'single_choice',
    prompt:
      'Jika ekspansi tambak udang superintensif di kawasan mangrove dibiarkan berjalan tanpa zonasi daya dukung, pengendalian limbah, dan keterlibatan warga pesisir, prediksi sistemik jangka panjang yang paling mungkin terjadi berdasarkan teks adalah ....',
    options: [
      {
        letter: 'A',
        text: 'Peningkatan produktivitas ikan karang liar di pesisir karena limbah pakan mempercepat pertumbuhan akar mangrove baru.',
      },
      {
        letter: 'B',
        text: 'Kerentanan ganda berupa rusaknya ekosistem penyimpan karbon dan sumber air bersih warga yang diperburuk oleh tergerusnya mata pencaharian nelayan tradisional.',
      },
      {
        letter: 'C',
        text: 'Menurunnya risiko intrusi air asin ke sumur penduduk seiring semakin luasnya kolam tambak berair payau.',
      },
      {
        letter: 'D',
        text: 'Terciptanya kepatuhan ekologis otomatis di tingkat lokal tanpa memerlukan edukasi maupun koperasi pesisir.',
      },
      {
        letter: 'E',
        text: 'Hilangnya seluruh populasi udang dunia dalam jangka waktu tepat lima tahun sejak kebijakan zonasi ditunda.',
      },
    ],
    correctAnswer: 'B',
    irt: { a: 1.5, b: 0.95 },
    explanationFormal: {
      coreProblem:
        'Memproyeksikan dampak jangka panjang paling logis berdasarkan mata rantai sebab-akibat yang telah dijelaskan di seluruh paragraf.',
      stimulusAnalysis:
        'Teks mengidentifikasi konsekuensi ekologis (abrasi/gelombang, intrusi air asin, hilangnya tempat pemijahan, runtuhnya karbon biru, akumulasi limbah) sekaligus konsekuensi sosial-ekonomi (nelayan tradisional dan perempuan pengolah paling awal terdampak).',
      keyEvidence:
        'Paragraf 1–2: "...mempercepat intrusi air asin... merusak tempat pemijahan... meruntuhkan fungsi... benteng karbon biru... nelayan tradisional maupun perempuan pengolah hasil laut yang kerap menanggung dampak pencemaran limbah pakan terlebih dahulu."',
      optionBreakdown: {
        A: 'Salah: limbah pakan dan penebangan mangrove justru merusak pemijahan ikan karang, bukan meningkatkannya.',
        B: 'Benar: mengintegrasikan dampak ekologis (karbon biru + intrusi air tawar) dengan dampak sosial-ekonomi (mata pencaharian nelayan tradisional) tanpa angka spekulatif.',
        C: 'Salah: arah dampak terbalik; penebangan mangrove mempercepat intrusi air asin.',
        D: 'Salah: paragraf 4 menegaskan aturan tanpa pelibatan masyarakat justru rapuh.',
        E: 'Salah: klaim hiperbolis dengan angka pasti ("seluruh populasi... tepat lima tahun") yang tidak pernah didukung teks.',
      },
      correctReason:
        'Opsi B merupakan ekstrapolasi logis dan proporsional yang menyatukan seluruh bukti dampak ekologis dan sosial di bacaan.',
      conclusion: 'Jawaban paling tepat adalah B.',
    },
    explanationFast: {
      trick:
        'Soal prediksi: jangan pilih angka ajaib yang tidak ada di teks ("tepat 5 tahun") dan jangan pilih hasil yang terlalu optimis ("otomatis patuh").',
      keywords: ['jangka panjang', 'kerentanan ganda', 'karbon biru', 'intrusi air', 'nelayan tradisional'],
      criticalInfo:
        'Prediksi paling akurat selalu menyambungkan sebab-akibat lintas paragraf (Paragraf 1 ekologi + Paragraf 2 sosial).',
      eliminationGuide:
        'A & C membalik fakta sains. D mengabaikan paragraf 4. E mengandung angka spekulatif ekstrem.',
      readingStrategy:
        'Cek apakah opsi prediksi mencakup DUA ranah utama teks: ekosistem dan manusia pesisir.',
      commonPitfall:
        'Tergoda memilih opsi E karena terdengar dramatis dan spesifik, padahal tidak memiliki dasar data dalam teks.',
    },
  },

  // ===================== TEKS 7 (Soal 26–30 — 5 SOAL!) =====================
  {
    number: 26,
    groupId: 7,
    competency: 'Analisis Konflik Batin & Motivasi Tokoh',
    difficultyLabel: 'Tinggi',
    type: 'single_choice',
    prompt:
      'Berdasarkan isi paragraf pertama, akar psikologis terdalam dari keengganan tokoh Aku untuk segera pulang ke kampung halaman adalah ....',
    options: [
      {
        letter: 'A',
        text: 'Hilangnya seluruh kenangan manis dan rasa rindu terhadap keluarga maupun suasana kota kecilnya.',
      },
      {
        letter: 'B',
        text: 'Rasa takut kembali terjebak dalam rutinitas yang membelenggu serta pandangan skeptis lingkungan sekitar yang meredam ambisi besar.',
      },
      {
        letter: 'C',
        text: 'Kekecewaan karena kontrak residensinya dihentikan sepihak oleh pihak yayasan sebelum waktunya.',
      },
      {
        letter: 'D',
        text: 'Kebencian mendalam terhadap makanan tradisional dan keseharian warga kampung halamannya.',
      },
      {
        letter: 'E',
        text: 'Rasa malu karena gagal menuntaskan tugas restorasi arsip maritim sesuai tenggat waktu.',
      },
    ],
    correctAnswer: 'B',
    irt: { a: 1.25, b: 0.25 },
    explanationFormal: {
      coreProblem:
        'Mengidentifikasi penyebab batin utama munculnya perasaan enggan pulang yang hidup berdampingan dengan rasa rindu tokoh Aku.',
      stimulusAnalysis:
        'Paragraf pertama melukiskan dualisme emosi: rindu pada kehangatan rumah (dapur ibu, toko buku, sapaan warga) versus penolakan terhadap iklim sosial yang kaku dan meragukan cita-cita besar.',
      keyEvidence:
        '"Namun, di sudut lain tumbuh keengganan pekat untuk kembali menghadapi rutinitas yang mengekang serta tatapan skeptis para tetua lingkungan yang selalu menganggap mimpi besar sebagai pemborosan waktu."',
      optionBreakdown: {
        A: 'Salah: rasa rindunya justru dinyatakan sangat kuat (aroma tumis kencur, toko buku tua, sapaan hangat).',
        B: 'Benar: tepat merujuk pada sumber konflik batin yang tertulis eksplisit (rutinitas mengekang + sikap skeptis terhadap mimpi besar).',
        C: 'Salah: kontraknya berakhir normal sesuai jadwal ("Tujuh hari lagi kontrakku berakhir").',
        D: 'Salah: kontradiktif dengan kalimat yang menyebut ia merindukan aroma tumis kencur dan sapaan warga.',
        E: 'Salah: ia sedang "menyelesaikan residensi", tidak ada tanda kegagalan tugas.',
      },
      correctReason:
        'Keengganan tokoh Aku tidak berasal dari benci rumah, melainkan dari benturan antara kebutuhan berkembang dan lingkungan kampung yang dianggap mengekang ambisi.',
      conclusion: 'Jawaban paling tepat adalah B.',
    },
    explanationFast: {
      trick:
        'Cari kata "Namun, di sudut lain tumbuh keengganan pekat untuk..." — jawaban pasti ada persis di situ!',
      keywords: ['keengganan pekat', 'rutinitas yang mengekang', 'tatapan skeptis', 'mimpi besar'],
      criticalInfo:
        'Rindu tempat ≠ siap menghadapi tekanan sosial di tempat itu.',
      eliminationGuide:
        'A & D bertentangan dengan rasa rindu di kalimat sebelumnya. C & E mengarang konflik pekerjaan.',
      readingStrategy:
        'Dalam cerpen psikologis, tandai kata hubung pertentangan ("Anehnya", "Namun", "Tetapi") untuk menemukan inti dilema.',
      commonPitfall:
        'Menyimpulkan tokoh Aku tidak mencintai keluarganya hanya karena ia ragu pulang.',
    },
  },
  {
    number: 27,
    groupId: 7,
    competency: 'Apresiasi Gaya Bahasa (Majas) & Makna Estetik',
    difficultyLabel: 'Tinggi',
    type: 'single_choice',
    prompt:
      'Majas dominan yang digunakan pengarang dalam ungkapan "nasib mengetuk pintu manusia justru tanpa jadwal, lalu menyeret langkah seseorang melampaui garis aman yang pernah digambarnya sendiri" beserta efek maknanya adalah ....',
    options: [
      {
        letter: 'A',
        text: 'Simile, karena membandingkan peluang kerja dengan perjalanan laut menggunakan kata pembanding eksplisit.',
      },
      {
        letter: 'B',
        text: 'Personifikasi, karena melekatkan tindakan manusiawi ("mengetuk", "menyeret") kepada konsep abstrak nasib untuk menegaskan kuasa tak terduga perubahan hidup.',
      },
      {
        letter: 'C',
        text: 'Litotes, karena merendahkan pencapaian tokoh Aku sebagai keberuntungan kecil yang tidak berarti.',
      },
      {
        letter: 'D',
        text: 'Oksimoron, karena mempertemukan dua kata benda berlawanan makna secara langsung dalam satu frasa pendek.',
      },
      {
        letter: 'E',
        text: 'Eufemisme, karena menghaluskan kabar buruk mengenai penyakit ayah Dara dengan istilah puitis.',
      },
    ],
    correctAnswer: 'B',
    irt: { a: 1.35, b: 0.45 },
    explanationFormal: {
      coreProblem:
        'Mengidentifikasi majas utama yang membentuk citra perubahan hidup pada kalimat penutup cerpen dan fungsi estetiknya.',
      stimulusAnalysis:
        'Subjek "nasib" adalah benda abstrak yang diberi verba tindakan bernyawa/manusiawi: "mengetuk pintu" dan "menyeret langkah". Ini adalah ciri klasik majas personifikasi yang berfungsi memberi daya dramatik tentang sifat hidup yang tak sepenuhnya dapat direncanakan.',
      keyEvidence:
        '"...betapa sering nasib mengetuk pintu manusia justru tanpa jadwal, lalu menyeret langkah seseorang melampaui garis aman yang pernah digambarnya sendiri."',
      optionBreakdown: {
        A: 'Salah: tidak menggunakan kata pembanding seperti "bak", "bagai", "laksana", atau "seperti".',
        B: 'Benar: tepat mengidentifikasi verba manusiawi pada subjek abstrak "nasib" beserta makna tematiknya.',
        C: 'Salah: bukan ungkapan merendahkan diri (walaupun sebelumnya ia sempat merasa menerima "sisa undian", kalimat yang ditanya membahas kuasa tak terduga nasib).',
        D: 'Salah: tidak memuat pasangan kata berlawanan makna berdampingan.',
        E: 'Salah: kalimat tersebut tidak membahas penyakit ayah Dara.',
      },
      correctReason:
        'Penginsanan (personifikasi) paling tepat menjelaskan struktur kiasan "nasib mengetuk pintu... lalu menyeret langkah".',
      conclusion: 'Jawaban paling tepat adalah B.',
    },
    explanationFast: {
      trick:
        'Cek subjek + predikat: "nasib" (abstrak/tak hidup) + "mengetuk & menyeret" (kelakuan manusia) = PERSONIFIKASI!',
      keywords: ['nasib', 'mengetuk pintu', 'menyeret langkah', 'personifikasi'],
      criticalInfo:
        'Simile butuh kata "seperti/bagai"; personifikasi langsung memberi aksi manusia pada benda/konsep abstrak.',
      eliminationGuide:
        'A (tidak ada kata pembanding), C (bukan merendah), D (bukan kontradiksi pendek), E (bukan penghalus kabar buruk).',
      readingStrategy:
        'Untuk soal majas, uji siapa pelaku dan apa tindakannya; jika pelaku abstrak bertindak layaknya manusia, pilih personifikasi.',
      commonPitfall:
        'Terkecoh memilih simile karena membayangkan perbandingan tersirat, padahal simile mensyaratkan penanda perbandingan eksplisit.',
    },
  },
  {
    number: 28,
    groupId: 7,
    competency: 'Analisis Tujuan Pengarang & Teknik Penceritaan',
    difficultyLabel: 'Sangat Tinggi',
    type: 'single_choice',
    prompt:
      'Apa tujuan artistik dan tematik pengarang menempatkan tanggapan kritis tokoh Aku terhadap peribahasa "hujan kerikil di negeri sendiri jauh lebih mulia daripada hujan emas di negeri seberang" pada paragraf pertama?',
    options: [
      {
        letter: 'A',
        text: 'Membuktikan bahwa seluruh nasihat generasi tua tidak memiliki nilai kebenaran dalam kehidupan modern.',
      },
      {
        letter: 'B',
        text: 'Menegaskan bahwa tokoh Aku telah sepenuhnya memutus ikatan emosional dengan tanah kelahirannya.',
      },
      {
        letter: 'C',
        text: 'Memperlihatkan kompleksitas batin serta cara tokoh Aku membingkai ulang rasa takut pulang sebagai dorongan untuk berani melampaui zona nyaman.',
      },
      {
        letter: 'D',
        text: 'Mengungkapkan bahwa tujuan utama tokoh Aku merantau hanyalah mengejar kekayaan materi sebesar-besarnya.',
      },
      {
        letter: 'E',
        text: 'Menciptakan ketegangan komedi dengan menertawakan adat istiadat kota pelabuhan tempat residensi.',
      },
    ],
    correctAnswer: 'C',
    irt: { a: 1.55, b: 1.0 },
    explanationFormal: {
      coreProblem:
        'Menganalisis fungsi naratif dan tematik penyisipan sanggahan terhadap peribahasa klasik dalam membangun karakter dan tema cerita.',
      stimulusAnalysis:
        'Peribahasa lama mengidealkan kepasrahan tinggal di tanah sendiri. Tokoh Aku tidak menolak peribahasa itu dengan amarah kasar, melainkan menilai bahwa bagi dirinya ungkapan itu sering dipakai untuk menyamarkan ketakutan mengambil risiko ("menguji seberapa jauh sayapnya sanggup membentang"). Ini menyatu dengan kalimat penutup paragraf kedua tentang melampaui "garis aman".',
      keyEvidence:
        '"...petuah manis itu kerap terdengar seperti penghiburan bagi mereka yang takut menguji seberapa jauh sayapnya sanggup membentang."',
      optionBreakdown: {
        A: 'Salah: terlalu mutlak ("seluruh nasihat tidak bernilai"); ia menggunakan kata moderat "kerap terdengar".',
        B: 'Salah: kontradiktif dengan kalimat sebelumnya yang menggambarkan kerinduan hangat terhadap ibu dan kampung.',
        C: 'Benar: menangkap koherensi tema dari paragraf 1 ("membentang sayap") hingga paragraf 2 ("melampaui garis aman").',
        D: 'Salah: cerita berfokus pada pertumbuhan diri dan residensi restorasi naskah, bukan keserakahan materi.',
        E: 'Salah: nada cerita bersifat reflektif-melankolis, sama sekali bukan komedi satir terhadap kota pelabuhan.',
      },
      correctReason:
        'Sanggahan terhadap peribahasa berfungsi mempertegas konflik nilai sekaligus merangkai benang merah tema keberanian bertumbuh.',
      conclusion: 'Jawaban paling tepat adalah C.',
    },
    explanationFast: {
      trick:
        'Sambungkan dua metafora kembar di teks: P1 "sayap membentang" + P2 "melampaui garis aman" = tema berani keluar dari zona nyaman.',
      keywords: ['penghiburan', 'menguji sayap', 'melampaui garis aman', 'kompleksitas batin'],
      criticalInfo:
        'Waspadai tafsir ekstrem ("seluruh nasihat salah", "memutus ikatan", "komedi").',
      eliminationGuide:
        'A (terlalu mutlak), B (melupakan rindu), D (melenceng ke materi), E (salah nada cerita).',
      readingStrategy:
        'Hubungkan paragraf 1 dan akhir paragraf 2 untuk melihat tujuan pengarang secara utuh.',
      commonPitfall:
        'Mengartikan "hujan emas" secara harfiah sebagai ambisi mengejar uang, padahal dalam konteks cerpen ia melambangkan peluang pengembangan diri.',
    },
  },
  {
    number: 29,
    groupId: 7,
    competency: 'Evaluasi Respons Tokoh terhadap Konflik',
    difficultyLabel: 'Tinggi',
    type: 'single_choice',
    prompt:
      'Cara tokoh Aku menyikapi kejanggalan sekaligus keberuntungan yang membawanya ke kota pelabuhan sebagaimana tersirat pada paragraf kedua adalah ....',
    options: [
      {
        letter: 'A',
        text: 'Mengejek kegagalan Bram sambil merasa paling berhak atas posisi tersebut sejak awal seleksi.',
      },
      {
        letter: 'B',
        text: 'Menyalahkan Dara karena mengundurkan diri di saat kritis sehingga menambah beban pekerjaannya.',
      },
      {
        letter: 'C',
        text: 'Merenungi rangkaian kebetulan dari posisi semula yang terasa seperti "sisa undian" hingga memaknainya sebagai ruang tumbuh melampaui batas aman diri.',
      },
      {
        letter: 'D',
        text: 'Langsung memutuskan untuk membatalkan tiket kepulangan dan memutuskan hubungan dengan keluarga di kampung.',
      },
      {
        letter: 'E',
        text: 'Menganggap seluruh pencapaiannya semata-mata hasil keberuntungan gaib tanpa usaha intelektual.',
      },
    ],
    correctAnswer: 'C',
    irt: { a: 1.4, b: 0.6 },
    explanationFormal: {
      coreProblem:
        'Menilai transformasi sikap batin tokoh Aku terhadap asal-usul penugasannya pada paragraf kedua.',
      stimulusAnalysis:
        'Paragraf kedua memperlihatkan dua fase perasaan: mula-mula "canggung menerima kursi ketiga yang tampak seperti sisa undian", kemudian berevolusi menjadi kesadaran reflektif tentang peluang hidup yang mendorongnya melampaui garis aman.',
      keyEvidence:
        '"Aku sempat merasa canggung menerima kursi ketiga yang tampak seperti sisa undian, tetapi di kota pelabuhan inilah aku menyadari... menyeret langkah seseorang melampaui garis aman yang pernah digambarnya sendiri."',
      optionBreakdown: {
        A: 'Salah: tidak ada nada mengejek atau arogansi terhadap Bram; ia justru merendah dan canggung.',
        B: 'Salah: ia justru menyatakan "diam-diam kukagumi ketekunannya" terhadap Dara.',
        C: 'Benar: merekam utuh pergeseran refleksi tokoh dari canggung menjadi sadar makna pertumbuhan diri.',
        D: 'Salah: cerita tidak menyebutkan ia telah membatalkan tiket pulang atau memutus hubungan keluarga.',
        E: 'Salah: tidak ada unsur gaib atau mistis dalam naskah ini.',
      },
      correctReason:
        'Opsi C paling jujur mencerminkan perjalanan emosional dan pemaknaan tokoh yang ditulis pada akhir paragraf kedua.',
      conclusion: 'Jawaban paling tepat adalah C.',
    },
    explanationFast: {
      trick:
        'Cek perubahan kata "sempat... tetapi...": dari "canggung (sisa undian)" → "menyadari (melampaui garis aman)".',
      keywords: ['sempat canggung', 'sisa undian', 'menyadari', 'melampaui garis aman'],
      criticalInfo:
        'Di akhir cerita, tokoh belum mengambil keputusan mutlak (pulang atau menetap)—ia sedang memaknai perjalanannya.',
      eliminationGuide:
        'A (tidak arogan), B (justru mengagumi Dara), D (keputusan ekstrem di luar teks), E (tidak ada hal gaib).',
      readingStrategy:
        'Waspadai opsi yang "menyelesaikan cerita sendiri" (misalnya memutuskan kabur/membatalkan tiket) padahal cerpennya menggantung reflektif.',
      commonPitfall:
        'Mengira tokoh Aku langsung mengambil tindakan permanen menetap di kota pelabuhan.',
    },
  },
  {
    number: 30,
    groupId: 7,
    competency: 'Karakterisasi Menyeluruh & Sintesis Sastra',
    difficultyLabel: 'Sangat Tinggi',
    type: 'single_choice',
    prompt:
      'Penggambaran watak tokoh Aku yang paling menyeluruh dan didukung oleh bukti kedua paragraf adalah ....',
    options: [
      {
        letter: 'A',
        text: 'Oportunistis dan licik karena sengaja membongkar proyek kembar Bram demi merebut kursi residensi.',
      },
      {
        letter: 'B',
        text: 'Apatis dan dingin karena tidak memiliki keterikatan emosional dengan keluarga maupun rekan kerjanya.',
      },
      {
        letter: 'C',
        text: 'Reflektif dan realistis, karena mampu mengenali kerinduan akan akar sekaligus berani menilai peluang hidup baru secara jujur meski sempat merasa canggung.',
      },
      {
        letter: 'D',
        text: 'Sombong dan tidak berpendirian karena terus meremehkan kemampuan Dara serta membanggakan diri di hadapan tetua desa.',
      },
      {
        letter: 'E',
        text: 'Impulsif dan ceroboh karena menolak mempertimbangkan dampak emosional maupun profesional sebelum menerima residensi.',
      },
    ],
    correctAnswer: 'C',
    irt: { a: 1.65, b: 1.15 },
    explanationFormal: {
      coreProblem:
        'Menyintesis karakterisasi utuh tokoh utama dengan menguji konsistensi setiap sifat terhadap bukti di paragraf 1 dan 2.',
      stimulusAnalysis:
        'Di paragraf 1, tokoh Aku jujur mengakui dua rasa yang bertabrakan (rindu + enggan terkekang) dan berani mempertanyakan peribahasa lama secara kritis. Di paragraf 2, ia jujur terhadap kecanggungannya sebagai "kursi ketiga", mengagumi ketekunan Dara, dan merefleksikan makna kesempatan tersebut bagi pertumbuhan dirinya.',
      keyEvidence:
        'Gabungan bukti: rasa rindu hangat (P1) + kritik tenang terhadap zona nyaman (P1) + kekaguman pada Dara (P2) + kesadaran jujur atas kecanggungan dan nilai kesempatan (P2).',
      optionBreakdown: {
        A: 'Salah: yang membongkar proyek kembar Bram adalah anggota dewan pengawas, bukan tokoh Aku.',
        B: 'Salah: jelas berketerikatan emosional hangat terhadap ibu, kampung, dan mengagumi Dara.',
        C: 'Benar: dua sifat ("reflektif" dan "realistis") terbuktikan secara seimbang oleh seluruh rangkaian pikiran dan perasaan tokoh.',
        D: 'Salah: justru mengagumi ketekunan Dara dan merasa canggung menerima kursi ketiga.',
        E: 'Salah: alur monolognya sangat hati-hati, penuh pertimbangan, dan tidak impulsif.',
      },
      correctReason:
        'Opsi C adalah satu-satunya karakterisasi yang selaras dengan keseluruhan bukti dari awal hingga akhir cerita tanpa memelintir peran tokoh lain.',
      conclusion: 'Jawaban paling tepat adalah C.',
    },
    explanationFast: {
      trick:
        'Pilih karakterisasi yang seimbang dan manusiawi! Di teks, tokoh Aku tidak jahat, tidak apatis, tidak sombong, dan tidak ceroboh—ia reflektif & realistis.',
      keywords: ['reflektif', 'realistis', 'kerinduan akan akar', 'jujur', 'sempat canggung'],
      criticalInfo:
        'Cek pelaku fakta di opsi A: pembongkar kasus Bram = anggota dewan pengawas, bukan "Aku".',
      eliminationGuide:
        'A (salah pelaku), B (padahal rindu & kagum), D (padahal rendah hati), E (padahal sangat merenung).',
      readingStrategy:
        'Untuk soal watak menyeluruh, buang opsi yang bersifat tuduhan hitam-putih tanpa bukti langsung.',
      commonPitfall:
        'Mengira tokoh utama yang terlibat konflik batin pasti bersifat "tidak berpendirian" atau "apatis".',
    },
  },
];
