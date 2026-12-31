import type { StimulusGroup } from '../types/quiz';

export const STIMULUS_GROUPS: StimulusGroup[] = [
  {
    id: 1,
    label: 'Teks 1',
    title: 'Biokimia Madu Hutan Tropis dan Integritas Enzim pada Perlakuan Termal',
    domain: 'Sains Pangan & Biokimia',
    questionRange: [1, 4],
    stimulusType: 'passage',
    language: 'id-ID',
    sourceNote: 'Diadaptasi dan dikembangkan dari literatur kimia pangan tropis (2025)',
    headerMotivation:
      'Jangan takut sama soal panjang; yang paling menguras tenaga itu justru chat panjang tanpa kepastian.',
    footerMotivation:
      'Baca pelan-pelan, bedah kata kuncinya, lalu pilih jawaban setajam analisis ilmuwan!',
    paragraphs: [
      'Madu hutan tropis sering dipromosikan sebagai pemanis fungsional karena profil biokimianya melampaui sekadar larutan gula. Namun, komposisi gizi madu tidak pernah seragam; variasi jenis nektar bunga, kelembapan lingkungan panen, serta spesies lebah penghasil sangat menentukan kadar air, spektrum mineral, dan kepadatan senyawa bioaktif di dalamnya. Rata-rata setiap 100 gram madu hutan murni menyimpan sekitar 1.270 kJ energi, tetapi daya jual produk komersial kerap terdistorsi ketika produsen menambahkan sirup glukosa jagung atau melakukan pemanasan berlebih demi mencegah kristalisasi selama distribusi panjang.',
      'Secara massal, madu hutan murni tersusun atas sekitar 17,5% air, 38,5% fruktosa, 31,0% glukosa, 1,5% sukrosa, 0,3% mineral mikro, serta sisanya berupa asam organik, polifenol, vitamin, dan enzim. Fruktosa dan glukosa merupakan monosakarida utama yang langsung dapat diserap tubuh tanpa pemecahan rumit. Mineral esensial yang terdeteksi meliputi kalium, natrium, kalsium, magnesium, zat besi, mangan, seng, tembaga, dan selenium. Di antara mineral tersebut, selenium bersama seng berfungsi penting sebagai kofaktor dalam sistem pertahanan antioksidan seluler, sedangkan kalium dan magnesium membantu menjaga keseimbangan elektrolit.',
      'Keunggulan khas madu murni terletak pada trio enzim aktif: diastase (amilase) yang memecah pati menjadi maltosa, invertase yang menghidrolisis sukrosa menjadi fruktosa dan glukosa, serta glukosa oksidase yang mengubah sebagian glukosa menjadi asam glukonat dan hidrogen peroksida berkonsentrasi rendah. Kehadiran hidrogen peroksida inilah yang melahirkan efek antimikroba alami madu mentah. Sayangnya, ketiganya merupakan protein globular yang peka terhadap panas. Pemanasan melampaui ambang pasteurisasi singkat (di atas 63 °C dalam durasi lama) bukan hanya mendenaturasi diastase dan glukosa oksidase sehingga menurunkan nilai bioaktif, melainkan juga memicu reaksi dehidrasi fruktosa yang membentuk senyawa hidroksimetilfurfural (HMF). Oleh sebab itu, standar mutu pangan internasional memakai aktivitas diastase yang turun drastis bersamaan dengan lonjakan kadar HMF sebagai indikator utama bahwa madu telah mengalami pemanasan berlebih atau penyimpanan buruk, meskipun kadar mineralnya tetap stabil.',
    ],
  },
  {
    id: 2,
    label: 'Teks 2',
    title: 'Reologi Pasta Semen Rendah-Karbon untuk Pencetakan Konstruksi 3D',
    domain: 'Fisika Rekayasa & Material',
    questionRange: [5, 8],
    stimulusType: 'passage-and-graph',
    language: 'id-ID',
    sourceNote: 'Diadaptasi dari kajian mekanika fluida dan teknologi konstruksi aditif (2025)',
    headerMotivation:
      'Otak boleh loading sejenak, asal jangan sampai logika grafiknya ikut buffering!',
    footerMotivation:
      'Garis yang miring bukan kode galau; baca sumbu X dan Y dulu sebelum menyimpulkan!',
    paragraphs: [
      'Dalam teknologi pencetakan beton tiga dimensi (3D concrete printing), insinyur tidak lagi sekadar mengejar kuat tekan akhir, melainkan mengendalikan reologi pasta semen selama ekstrusi dan penumpukan lapis demi lapis. Dua parameter dasar yang memandu kendali ini adalah tegangan geser τ (gaya dorong per satuan luas lapisan fluida) dan laju regangan geser γ̇ (perubahan kecepatan antarlapisan fluida per satuan jarak). Untuk aliran laminar tunak di dalam nosel silinder berjari-jari R, kecepatan partikel fluida pada posisi radial r dari sumbu pusat mengikuti profil parabolik v(r) = vₘₐₖₛ(1 − r²/R²), sehingga besar laju regangan geser lokal dinyatakan oleh |dv/dr| = (2·vₘₐₖₛ·r)/R².',
      'Berdasarkan hubungan antara τ dan γ̇, material cetak konstruksi dibedakan atas fluida Newtonian dan fluida non-Newtonian bertipe Bingham. Suspensi semen sangat encer mendekati perilaku Newtonian dengan viskositas dinamis konstan (μ), di mana kurva tegangannya berawal dari titik asal (0, 0). Sebaliknya, mortar cetak-3D dirancang sebagai fluida Bingham agar mampu menahan berat lapisan di atasnya tanpa runtuh ketika sudah keluar dari nosel. Mortar ini memiliki tegangan luluh kritis (τ_y = 120 Pa): selama τ ≤ τ_y, material bersifat menyerupai padatan kaku sehingga laju regangan geser bernilai nol; begitu τ melampaui τ_y, mortar mengalir mengikuti hubungan linear τ = τ_y + μ_p·γ̇ dengan viskositas plastis konstan μ_p = 3,0 Pa·s.',
    ],
    graph: {
      title: 'Kurva Tegangan Geser terhadap Laju Regangan Geser',
      subtitle: 'Perbandingan Mortar Cetak-3D (Bingham) vs Suspensi Newtonian Referensi',
      xLabel: 'Laju regangan geser γ̇ (s⁻¹)',
      yLabel: 'Tegangan geser τ (Pa)',
      xMax: 100,
      yMax: 500,
      yieldMarkerLabel: 'τ_y = 120 Pa',
      yieldMarkerValue: 120,
      equationNote:
        'Mortar Cetak-3D (Bingham): τ = 120 + 3,0·γ̇   |   Suspensi Newtonian: τ = 4,5·γ̇   |   Titik potong: (80 s⁻¹, 360 Pa)',
      caption:
        'Mortar Cetak-3D baru mulai mengalir saat tegangan geser melewati 120 Pa, sedangkan suspensi Newtonian mengalir segera pada tegangan positif kecil dan memiliki kemiringan kurva lebih curam sehingga berpotongan tepat di γ̇ = 80 s⁻¹ dan τ = 360 Pa.',
      series: [
        {
          id: 'bingham',
          label: 'Mortar Cetak-3D (Bingham)',
          color: '#22d3ee',
          yieldStress: 120,
          slope: 3.0,
          annotationX: 28,
          annotationY: 255,
        },
        {
          id: 'newtonian',
          label: 'Suspensi Newtonian',
          color: '#f5b942',
          yieldStress: 0,
          slope: 4.5,
          annotationX: 54,
          annotationY: 190,
        },
      ],
    },
  },
  {
    id: 3,
    label: 'Teks 3',
    title: 'Transmisi Skistosomiasis di Lanskap Sawah Irigasi Dataran Tinggi',
    domain: 'Biologi & Ekologi Kesehatan',
    questionRange: [9, 12],
    stimulusType: 'passage',
    language: 'id-ID',
    sourceNote: 'Diadaptasi dari laporan epidemiologi penyakit tropis terabaikan (2025)',
    headerMotivation:
      'SNBT bukan ajang menebak nasib seperti lempar koin, melainkan pembuktian nalar yang terlatih!',
    footerMotivation:
      'Putus rantai miskonsepsi di kepala sebagaimana epidemiolog memutus rantai parasit!',
    paragraphs: [
      'Di sejumlah lembah pertanian beririgasi dangkal di kawasan tropis, masalah kesehatan masyarakat kerap terkait erat dengan siklus biologis cacing pipih parasit (filum Platyhelminthes) dari genus Schistosoma. Berbeda dengan cacing hati Fasciola yang menular melalui konsumsi tumbuhan air yang ditempeli metaserkaria, Schistosoma japonicum memicu penyakit skistosomiasis (demam keong) melalui penetrasi langsung ke kulit manusia maupun mamalia ternak. Cacing dewasa menetap berpasangan di pembuluh darah vena mesenterika dekat usus dan hati inang definitif. Panjang tubuhnya berkisar antara 1 hingga 2,5 cm dengan bentuk pipih memanjang yang memungkinkan aliran darah tetap melintas di sekitarnya.',
      'Rantai penularan berawal ketika telur cacing yang dikeluarkan melalui feses inang definitif mencemari saluran irigasi, genangan sawah, atau sungai beraliran lambat. Di dalam air tawar, telur menetas menjadi larva bersilia bernama mirasidium yang berenang aktif mencari inang perantara spesifik, yaitu siput amfibi berukuran kecil dari genus Oncomelania. Di dalam tubuh siput tersebut, mirasidium bermetamorfosis melalui fase sporokista dan berkembang biak secara aseksual hingga melepaskan ribuan larva berekor bercabang yang disebut serkaria. Serkaria yang terapung di perairan sawah selanjutnya menembus kulit petani yang beraktivitas tanpa alas pelindung, bermigrasi lewat sistem peredaran darah menuju paru-paru lalu hati untuk tumbuh dewasa, dan kembali bertelur di pembuluh vena usus.',
    ],
  },
  {
    id: 4,
    label: 'Teks 4',
    title: 'Deklarasi Djuanda 1957 hingga Diplomasi Hukum Laut UNCLOS 1982',
    domain: 'Sejarah & Diplomasi Hukum',
    questionRange: [13, 17],
    stimulusType: 'passage',
    language: 'id-ID',
    sourceNote: 'Diadaptasi dari kajian sejarah diplomasi maritim Indonesia (2024)',
    headerMotivation:
      'Jangan menyerah sebelum mencoba; bahkan WiFi kosan pun tak pernah berhenti mencari koneksi!',
    footerMotivation:
      'Pahami alur sejarah seperti membaca peta strategi: sebab, kompromi, lalu dampak jangka panjang.',
    paragraphs: [
      'Pengumuman Deklarasi Djuanda pada 13 Desember 1957 menandai salah satu pertaruhan diplomasi paling berani dalam sejarah Republik Indonesia. Sebelum deklarasi tersebut, wilayah perairan Indonesia masih tunduk pada Ordonansi Hindia Belanda 1939 yang menetapkan batas laut teritorial hanya sejauh tiga mil dari garis pantai masing-masing pulau. Ketentuan warisan kolonial itu menciptakan kantong-kantong "laut bebas" di antara pulau-pulau nusantara, sehingga kapal perang asing leluasa berlayar membelah perairan domestik dan menyulitkan koordinasi keamanan maupun pengawasan sumber daya laut nasional.',
      'Melalui konsep negara kepulauan (archipelagic state), pemerintah Indonesia secara sepihak menarik garis pangkal lurus yang menghubungkan titik-titik terluar pulau terluar. Dengan konstruksi baru ini, laut bukan lagi diposisikan sebagai pemisah, melainkan pemersatu daratan yang utuh. Langkah tersebut memicu penolakan tajam dari negara-negara maritim besar yang mengkhawatirkan terganggunya kebebasan navigasi militer dan perdagangan global. Indonesia berulang kali menghadapi tekanan diplomatik agar membatalkan klaim sepihak itu dan kembali pada rezim laut terbuka klasik.',
      'Ketegangan baru mencair ketika tim diplomat Indonesia, termasuk Mochtar Kusumaatmadja dan Hasjim Djalal, menggeser pendekatan dari konfrontasi menuju negosiasi multilateral yang pragmatis. Dalam perundingan Konvensi PBB tentang Hukum Laut (UNCLOS) yang berlangsung panjang hingga disahkan pada 1982, Indonesia mempertahankan kedaulatan penuh atas perairan kepulauan, namun secara bijaksana menerima kompromi "hak lintas damai yang bersyarat" serta koridor Alur Laut Kepulauan Indonesia (ALKI) bagi kapal dan pesawat asing yang melintas secara terus-menerus dan cepat tanpa mengancam keamanan negara pantai.',
      'Kompromi tersebut akhirnya mengantar doktrin negara kepulauan masuk ke dalam hukum internasional mengikat dan melipatgandakan luas wilayah yurisdiksi laut Indonesia secara sah. Lebih jauh lagi, sikap konsisten Indonesia memadukan ketegasan kedaulatan dengan tanggung jawab terhadap pelayaran dunia membuktikan bahwa negara berkembang mampu ikut merancang tata kelola hukum global yang berkeadilan dan stabil.',
    ],
  },
  {
    id: 5,
    label: 'Teks 5',
    title: 'Ekonomi Rilis Terbatas dan Fenomena Mystery Pack di Pasar Koleksi Digital-Fisik',
    domain: 'Ekonomi Perilaku & Pasar',
    questionRange: [18, 21],
    stimulusType: 'passage',
    language: 'id-ID',
    sourceNote: 'Diadaptasi dari analisis ekonomi konsumen dan industri kreatif Asia (2026)',
    headerMotivation:
      'Satu soal sulit bukan akhir perjuangan; bisa jadi itu justru tiket naik skor ke zona 700+!',
    footerMotivation:
      'Jangan terkecoh FOMO saat memilih opsi; cek apakah kurva benar-benar geser ke kiri atau kanan!',
    paragraphs: [
      'Lonjakan popularitas koleksi miniatur hibrida digital-fisik (phygital collectibles) besutan studio desain KronoArt sepanjang dua tahun terakhir mengubah peta konsumsi hiburan kalangan muda perkotaan. Setiap figur vinil berukuran mungil dilengkapi cip autentikasi NFC yang terhubung ke arsip karakter naratif daring, lengkap dengan ilustrasi edisi seniman dan riwayat kepemilikan berantai. Meski demikian, para pengamat pemasaran menegaskan bahwa pesona estetika dan cerita karakter bukanlah satu-satunya motor utama ledakan permintaan.',
      'Mekanisme pengungkit terkuat yang digunakan perusahaan adalah sistem "mystery pack" atau kemasan tertutup acak yang tidak memperlihatkan varian figur di dalamnya hingga segel dibuka. Dari sudut pandang ekonomi perilaku, ketidakpastian hasil memicu imbalan psikologis tak menentu (intermittent reward). Ketika seorang pembeli gagal mendapatkan figur rahasia berprobabilitas satu banding tujuh puluh dua, bias keengganan rugi (loss aversion) mendorongnya mengulang pembelian demi menutup rasa penasaran dan menjaga ekspektasi keberuntungan.',
      'Arus permintaan memuncak pesat setelah sejumlah kreator gaya hidup dan musisi regional mengunggah video pembukaan kotak (unboxing) koleksi langka tersebut di media sosial. Paparan visual berulang ini membentuk norma selera baru sekaligus mengaktifkan fenomena takut ketinggalan (fear of missing out) di kalangan penggemar baru. Dalam sekejap, minat pasar bergeser jauh melampaui segmen kolektor awalnya.',
      'Guna mengunci momentum, KronoArt menerapkan disiplin kuota produksi melalui strategi rilis bertahap (batch drop) berjumlah sangat terbatas dan tanpa pencetakan ulang. Pembatasan pasokan di tengah gelombang antusiasme viral segera menciptakan antrean panjang, mendorong aktivitas spekulasi di pasar sekunder, dan mengerek harga jual kembali beberapa kali lipat dari harga ritel resmi.',
    ],
  },
  {
    id: 6,
    label: 'Teks 6',
    title: 'Ekspansi Tambak Udang Intensif, Benteng Karbon Biru, dan Dilema Ekonomi Pesisir',
    domain: 'Lingkungan & Kebijakan Publik',
    questionRange: [22, 25],
    stimulusType: 'passage',
    language: 'id-ID',
    sourceNote: 'Diadaptasi dari kajian kebijakan tata ruang pesisir berkelanjutan (2025)',
    headerMotivation:
      'Baca teks seperti detektif, bukan seperti sedang membaca chat grup kelas pas jam dua pagi!',
    footerMotivation:
      'Argumen kuat selalu seimbang: jaga ekosistem, hitung ekonomi, dan dengarkan suara pesisir.',
    paragraphs: [
      'Perluasan tambak udang superintensif di sepanjang garis pantai utara dan timur kepulauan Indonesia telah lama memicu perdebatan tajam antara target pertumbuhan ekspor perikanan dan ketahanan ekologis pesisir. Pembukaan lahan berskala masif dengan menebang ekosistem mangrove menghilangkan akar penahan gelombang, mempercepat intrusi air asin ke sumur penduduk, dan merusak tempat pemijahan alami ikan karang maupun udang liar. Hilangnya vegetasi ini juga meruntuhkan fungsi mangrove sebagai "benteng karbon biru" yang mampu menyimpan cadangan karbon per hektare beberapa kali lebih padat dibandingkan hutan daratan tropis.',
      'Berbagai kajian lingkungan menekankan bahwa pelarangan tambak secara mutlak bukanlah jalan keluar yang realistis bagi daerah yang menggantungkan pendapatan fiskal serta lapangan kerja pada sektor akuakultur. Solusi yang selaras dengan prinsip pembangunan berkelanjutan justru menuntut tata kelola terintegrasi yang menyeimbangkan produktivitas ekonomi, perlindungan keanekaragaman hayati, dan keadilan sosial bagi nelayan tradisional maupun perempuan pengolah hasil laut yang kerap menanggung dampak pencemaran limbah pakan terlebih dahulu.',
      'Salah satu instrumen kebijakan yang mulai didorong adalah skema zonasi pesisir ketat berbasis daya dukung lingkungan serta model wanamina (silvofishery), yaitu budi daya perikanan rendah kepadatan yang terintegrasi langsung dengan jalur sabuk hijau mangrove. Penerapan model ini idealnya diperkuat oleh mekanisme insentif fiskal seperti pembayaran jasa lingkungan dan audit baku mutu air limbah di hulu maupun muara agar pencemaran terakumulasi tidak lolos ke perairan umum.',
      'Namun, aturan teknis di atas kertas terbukti rapuh apabila dirancang secara sepihak tanpa keterlibatan komunitas lokal. Melalui pendidikan ekologi praktis, penguatan koperasi pesisir, dan akses pengawasan bersama, masyarakat tidak lagi ditempatkan sebagai objek regulasi, melainkan penjaga garis pantai yang menikmati manfaat ekonomi sekaligus keamanan lingkungan dalam jangka panjang.',
    ],
  },
  {
    id: 7,
    label: 'Teks 7',
    title: 'Surat Undangan dari Kota Pelabuhan',
    domain: 'Sastra & Apresiasi Cerpen',
    questionRange: [26, 30],
    stimulusType: 'literary-prose',
    language: 'id-ID',
    sourceNote: 'Karya fiksi orisinal untuk latihan literasi sastra SNBT 2027',
    headerMotivation:
      'Majas itu seperti kode perasaan dalam cerpen: yang tersurat sederhana, yang tersirat dalam banget.',
    footerMotivation:
      'Di balik dilema tokoh fiksi, ada latihan empati dan logika yang mengasah skor literasimu!',
    paragraphs: [
      'Sudah hampir enam pekan aku tinggal di kota pelabuhan berkabut ini, menyelesaikan residensi restorasi arsip maritim. Tujuh hari lagi kontrakku berakhir dan tiket kepulangan ke kota kecil di kaki bukit sudah menanti di laci meja. Anehnya, dadaku justru terasa sesak oleh dua tarikan yang saling mematahkan. Di satu sisi, aku merindukan aroma tumis kencur dari dapur ibu, derit pintu kayu toko buku tua di seberang alun-alun, dan sapaan hangat warga kampung tanpa perlu tergesa. Namun, di sudut lain tumbuh keengganan pekat untuk kembali menghadapi rutinitas yang mengekang serta tatapan skeptis para tetua lingkungan yang selalu menganggap mimpi besar sebagai pemborosan waktu. Orang sering menasihati bahwa hujan kerikil di negeri sendiri jauh lebih mulia daripada hujan emas di negeri seberang; bagiku, petuah manis itu kerap terdengar seperti penghiburan bagi mereka yang takut menguji seberapa jauh sayapnya sanggup membentang.',
      'Awalnya, bukan namaku yang tercantum pada surat undangan yayasan pelestarian naskah internasional itu. Jatah keberangkatan semula milik Bram, staf senior balai arsip yang lihai merangkai laporan memikat sekaligus akrab di lingkaran rapat pimpinan. Namun, sebulan sebelum keberangkatan, seorang anggota dewan pengawas membongkar adanya proyek kembar yang melibatkan perusahaan kerabat Bram sehingga panitia pusat mencoret namanya demi menjaga kredibilitas. Kursi itu lalu berpindah kepada Dara, peneliti muda berbakat yang diam-diam kukagumi ketekunannya. Sayangnya, dua pekan sebelum jadwal terbang, kesehatan ayah Dara merosot tajam sehingga ia memilih melepas tiket demi menjaga keluarga. Aku sempat merasa canggung menerima kursi ketiga yang tampak seperti sisa undian, tetapi di kota pelabuhan inilah aku menyadari betapa sering nasib mengetuk pintu manusia justru tanpa jadwal, lalu menyeret langkah seseorang melampaui garis aman yang pernah digambarnya sendiri.',
    ],
  },
];
