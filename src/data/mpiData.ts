import { QuizQuestion, RiverHotspot } from '../types/mpi';

export const ASSETS = {
  heroRiver: '/src/assets/images/hero_river_adventure_1795852517589.jpg',
  mascot: '/src/assets/images/student_explorer_mascot_1795852517015.jpg',
  cleanVsMurky: '/src/assets/images/clean_vs_murky_river_1795852517501.jpg',
  quizScene: '/src/assets/images/quiz_river_observation_1795852517249.jpg',
};

export const MISSION_CARDS = [
  {
    id: 1 as const,
    number: '01',
    title: 'Misteri Sungai Keruh',
    subtitle: 'Mengamati objek dan menemukan detail deskripsi.',
    stemFocus: 'Science & Math · Observasi Visual & Ukuran',
    route: 'mission-1' as const,
  },
  {
    id: 2 as const,
    number: '02',
    title: 'Kenali Ciri dan Struktur Deskripsi',
    subtitle: 'Mengenali ciri kebahasaan, kata sifat, pancaindra, dan struktur teks.',
    stemFocus: 'Technology · Analisis Teks Digital',
    route: 'mission-2' as const,
  },
  {
    id: 3 as const,
    number: '03',
    title: 'Rancang Deskripsi Sungai',
    subtitle: 'Merancang kerangka dan menulis teks deskripsi berdasarkan pengamatan.',
    stemFocus: 'Engineering · Gagasan Perbaikan Lingkungan',
    route: 'mission-3' as const,
  },
  {
    id: 4 as const,
    number: '04',
    title: 'Kuis Deskripsi',
    subtitle: 'Evaluasi pemahaman melalui 10 tantangan interaktif.',
    stemFocus: 'Evaluasi STEM & Bahasa Indonesia',
    route: 'mission-4' as const,
  },
];

export const RIVER_HOTSPOTS: RiverHotspot[] = [
  {
    id: 'air-cokelat',
    title: 'Air Sungai Berwarna Cokelat',
    sense: 'Penglihatan',
    stemTag: 'Science · Kekeruhan Air',
    stemFact: 'Warna cokelat keruh menandakan tingginya partikel lumpur dan limbah terlarut sehingga cahaya matahari sulit menembus dasar sungai (jarak pandang < 10 cm).',
    questions: [
      'Apa warna air sungai yang kamu lihat?',
      'Bagaimana kondisi permukaan airnya?',
    ],
    observationSummary: 'Air sungai berwarna cokelat pekat, tampak keruh, dan permukaannya dipenuhi benda kecil yang mengambang.',
  },
  {
    id: 'sampah-plastik',
    title: 'Sampah Plastik di Tepi Sungai',
    sense: 'Penglihatan',
    stemTag: 'Math · Hitung Kepadatan Sampah',
    stemFact: 'Teramati 5–7 sampah plastik (botol bekas dan bungkus makanan) menumpuk hanya pada area tepi sepanjang 2 meter.',
    questions: [
      'Apa saja benda yang terdapat di tepi sungai?',
      'Bagian mana yang menunjukkan bahwa sungai tersebut tidak bersih?',
    ],
    observationSummary: 'Di tepi sungai tersangkut botol plastik, kantong kresek, dan bungkus makanan ringan yang menghambat aliran air.',
  },
  {
    id: 'batu-pinggir',
    title: 'Batu-Batu di Pinggir Sungai',
    sense: 'Perabaan',
    stemTag: 'Science · Permukaan & Lumut',
    stemFact: 'Batu kali bertekstur kasar dan berpori, sebagian tertutup lapisan lumut basah yang terasa licin akibat air tenang dan lembap.',
    questions: [
      'Bagaimana tekstur permukaan batu di pinggir sungai?',
      'Bagaimana warna batu yang terendam sebagian air?',
    ],
    observationSummary: 'Batu-batu berwarna abu-abu kecokelatan tersusun di tepian; permukaannya terasa kasar dan licin oleh lumut basah.',
  },
  {
    id: 'tanaman-sekitar',
    title: 'Tanaman di Sekitar Sungai',
    sense: 'Penglihatan',
    stemTag: 'Science · Vegetasi Tepian',
    stemFact: 'Semak liar dan rumput tumbuh rapat hingga menjuntai ke air, sebagian daunnya tampak kusam terkena cipratan air keruh.',
    questions: [
      'Bagaimana keadaan tumbuhan di sekitar sungai?',
      'Apakah tanaman tumbuh teratur atau liar?',
    ],
    observationSummary: 'Pepohonan dan semak liar tumbuh rapat di tebing sungai dengan beberapa daun layu menjuntai ke arah permukaan air.',
  },
  {
    id: 'bau-tidak-sedap',
    title: 'Bau Tidak Sedap',
    sense: 'Penciuman',
    stemTag: 'Science · Dekomposisi Organik',
    stemFact: 'Sampah yang membusuk di air yang mengalir lambat menghasilkan gas berbau menyengat yang tercium hingga jarak ± 3 meter.',
    questions: [
      'Aroma apa yang tercium saat angin bertiup dari arah sungai?',
      'Dari mana sumber bau tersebut berasal?',
    ],
    observationSummary: 'Aroma asam dan tidak sedap tercium menyengat dari tumpukan sampah basah ketika angin bertiup dari arah sungai.',
  },
  {
    id: 'lingkungan-sekitar',
    title: 'Kondisi Lingkungan & Aliran Sungai',
    sense: 'Pendengaran',
    stemTag: 'Math · Estimasi Lebar & Arus',
    stemFact: 'Sungai kecil ini memiliki lebar sekitar 3,5 meter dengan aliran pelan, suara gemericik air terdengar lirih karena tertahan tumpukan ranting.',
    questions: [
      'Bagaimana suara aliran air sungai yang terdengar?',
      'Bagaimana kesan keseluruhan suasana lingkungan sekitar sungai?',
    ],
    observationSummary: 'Suasana di tepi sungai selebar sekitar 3,5 meter itu tampak memprihatinkan dengan suara gemericik air yang terdengar pelan.',
  },
];

export const MISSION1_DETAIL_CHOICES = [
  {
    id: 'd1',
    text: 'Air sungai berwarna cokelat keruh dan permukaannya dipenuhi benda kecil yang mengambang.',
    isAccurate: true,
    reason: 'Tepat! Kalimat ini menggambarkan warna dan kondisi permukaan air secara terperinci melalui indra penglihatan.',
  },
  {
    id: 'd2',
    text: 'Sungai itu sangat jelek dan tidak ada gunanya sama sekali.',
    isAccurate: false,
    reason: 'Kurang tepat. Ini adalah pendapat pribadi yang terlalu umum, belum menggambarkan ciri fisik yang dapat diamati pancaindra.',
  },
  {
    id: 'd3',
    text: 'Di tepi sungai sepanjang dua meter tampak botol plastik, bungkus makanan, dan ranting kering.',
    isAccurate: true,
    reason: 'Tepat! Kalimat ini memuat benda-benda spesifik di tepi sungai beserta ukuran pengamatan sederhana.',
  },
  {
    id: 'd4',
    text: 'Aroma busuk dan menyengat tercium ketika angin bertiup dari arah genangan tepi sungai.',
    isAccurate: true,
    reason: 'Tepat! Detail ini memanfaatkan indra penciuman sehingga pembaca ikut merasakan suasana sungai.',
  },
  {
    id: 'd5',
    text: 'Banyak siswa berjalan pulang melewati gerbang depan sekolah setiap sore.',
    isAccurate: false,
    reason: 'Kurang tepat. Detail ini menceritakan aktivitas di gerbang depan, bukan kondisi sungai di belakang sekolah.',
  },
  {
    id: 'd6',
    text: 'Batu-batu di pinggir sungai terasa kasar di bagian kering dan licin berlumut di bagian yang basah.',
    isAccurate: true,
    reason: 'Tepat! Kalimat ini menggambarkan tekstur objek secara konkret menggunakan indra perabaan.',
  },
];

export const ADJECTIVES_DATA = [
  { word: 'keruh', meaning: 'tidak jernih karena tercampur kotoran atau lumpur', example: 'Air sungai tampak keruh setelah hujan.' },
  { word: 'jernih', meaning: 'bening, bersih, dan tembus pandang', example: 'Mata air pegunungan terlihat sangat jernih.' },
  { word: 'luas', meaning: 'lapang dan lebar ukurannya', example: 'Halaman sekolah itu cukup luas untuk upacara.' },
  { word: 'sempit', meaning: 'tidak lebar; terbatas ruangnya', example: 'Gang menuju tepi sungai terasa sempit.' },
  { word: 'harum', meaning: 'berbau sedap atau wangi', example: 'Bunga melati di taman menebarkan aroma harum.' },
  { word: 'busuk', meaning: 'berbau tidak sedap karena rusak atau membusuk', example: 'Tumpukan sampah basah menimbulkan bau busuk.' },
  { word: 'lembut', meaning: 'halus dan enak diraba', example: 'Lumut tipis di atas tanah terasa lembut.' },
  { word: 'kasar', meaning: 'tidak halus; kesat bila diraba', example: 'Permukaan batu kali itu terasa kasar.' },
  { word: 'rindang', meaning: 'banyak cabang dan daun sehingga teduh', example: 'Pepohonan rindang menaungi tebing sungai.' },
  { word: 'sunyi', meaning: 'sepi dan tidak banyak suara gaduh', example: 'Suasana di sudut kebun terasa sunyi.' },
];

export const SENSES_EXAMPLES = [
  {
    sense: 'Penglihatan',
    example: 'Air berwarna cokelat.',
    cue: 'Menggambarkan warna, bentuk, ukuran, dan posisi benda.',
  },
  {
    sense: 'Penciuman',
    example: 'Aroma tidak sedap tercium dari tepi sungai.',
    cue: 'Menggambarkan bau yang terhirup di sekitar objek.',
  },
  {
    sense: 'Pendengaran',
    example: 'Suara gemericik air terdengar pelan.',
    cue: 'Menggambarkan bunyi atau suasana suara di lokasi.',
  },
  {
    sense: 'Perabaan',
    example: 'Permukaan batu terasa kasar.',
    cue: 'Menggambarkan tekstur, suhu, atau kelembapan benda.',
  },
];

export const SAMPLE_PARAGRAPHS = [
  {
    id: 'p1',
    correctStructure: 'Identifikasi' as const,
    title: 'Paragraf 1',
    text: 'Sungai kecil di belakang sekolah kami mengalir di antara pepohonan dan semak-semak. Sungai tersebut dahulu terlihat bersih, tetapi sekarang airnya berubah menjadi cokelat keruh.',
    explanation: 'Paragraf 1 memperkenalkan objek yang digambarkan, yaitu sungai kecil di belakang sekolah beserta lokasi dan gambaran umumnya.',
  },
  {
    id: 'p2',
    correctStructure: 'Deskripsi Bagian' as const,
    title: 'Paragraf 2',
    text: 'Di sepanjang tepi sungai terdapat plastik, bungkus makanan, dan beberapa ranting kering. Aroma tidak sedap tercium ketika angin bertiup dari arah sungai. Permukaan air tampak dipenuhi benda-benda kecil yang mengambang. Di beberapa bagian, tumbuhan liar tumbuh menjuntai ke arah air.',
    explanation: 'Paragraf 2 merinci bagian-bagian sungai: sampah di tepi, bau tidak sedap, permukaan air, dan tumbuhan liar di sekitarnya.',
  },
  {
    id: 'p3',
    correctStructure: 'Penutup atau Kesan' as const,
    title: 'Paragraf 3',
    text: 'Sungai itu terlihat memprihatinkan. Lingkungannya yang dahulu nyaman kini membutuhkan perhatian dan perawatan agar kembali bersih.',
    explanation: 'Paragraf 3 menyampaikan kesan dan perasaan penulis terhadap kondisi sungai yang memprihatinkan sekaligus harapan perbaikannya.',
  },
];

export const INTERACTIVE_ADJECTIVE_TARGETS = [
  'kecil',
  'bersih',
  'cokelat',
  'keruh',
  'kering',
  'sedap',
  'liar',
  'memprihatinkan',
  'nyaman',
];

export const SENSE_MATCH_ITEMS = [
  {
    id: 'sm1',
    quote: '“...airnya berubah menjadi cokelat keruh.”',
    correctSense: 'Penglihatan',
  },
  {
    id: 'sm2',
    quote: '“Aroma tidak sedap tercium ketika angin bertiup dari arah sungai.”',
    correctSense: 'Penciuman',
  },
  {
    id: 'sm3',
    quote: '“Permukaan air tampak dipenuhi benda-benda kecil yang mengambang.”',
    correctSense: 'Penglihatan',
  },
];

export const WRITING_OBJECTS = [
  {
    id: 'Sungai',
    label: 'Sungai di Belakang Sekolah',
    promptTip: 'Amati warna air, benda di tepian, aroma udara, suara aliran, dan ukuran lebar sungai.',
    engineeringTip: 'Gagasan STEM: Pembuatan saringan batu-kerikil sederhana dan penanaman tanaman penyerap polutan di tepi sungai.',
  },
  {
    id: 'Taman sekolah',
    label: 'Taman Sekolah',
    promptTip: 'Amati warna bunga, kerimbunan tanaman, wangi daun, suara burung atau angin, dan tekstur bangku taman.',
    engineeringTip: 'Gagasan STEM: Pembuatan lubang biopori atau penyiram tetes otomatis dari botol bekas.',
  },
  {
    id: 'Ruang kelas',
    label: 'Ruang Kelas',
    promptTip: 'Amati tata letak meja, pencahayaan jendela, warna dinding, suara kipas atau langkah, dan kerapian sudut baca.',
    engineeringTip: 'Gagasan STEM: Penataan ventilasi silang agar kelas sejuk tanpa boros listrik.',
  },
  {
    id: 'Kantin',
    label: 'Kantin Sekolah',
    promptTip: 'Amati deretan meja makan, warna kemasan makanan, aroma masakan, suasana ramai saat istirahat, dan kebersihan tempat cuci.',
    engineeringTip: 'Gagasan STEM: Pemilahan wadah sampah organik dan plastik dengan label warna yang jelas.',
  },
  {
    id: 'Pohon di halaman sekolah',
    label: 'Pohon di Halaman Sekolah',
    promptTip: 'Amati tinggi batang, kerindangan daun, tekstur kulit kayu yang kasar, suara gesekan dedaunan, dan kesejukan di bawahnya.',
    engineeringTip: 'Gagasan STEM: Pembuatan area resapan air hujan melingkar di sekitar akar pohon.',
  },
];

export const HELPER_ADJECTIVES = [
  'keruh', 'jernih', 'cokelat', 'hijau', 'rindang', 'kasar',
  'licin', 'lembap', 'kotor', 'bersih', 'tenang', 'pelan',
  'menyengat', 'sejuk', 'asri', 'memprihatinkan',
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    type: 'single',
    category: 'Detail Pengamatan',
    prompt: 'Manakah detail pengamatan yang paling tepat untuk menggambarkan kondisi sungai yang tercemar secara konkret?',
    options: [
      { id: 'a', text: 'Sungai itu merupakan sungai yang paling buruk di seluruh kota.' },
      { id: 'b', text: 'Air sungai berwarna cokelat pekat dengan botol plastik tersangkut di tepian berlumut.' },
      { id: 'c', text: 'Siswa kelas VII sebaiknya tidak mendekati area belakang sekolah.' },
      { id: 'd', text: 'Lingkungan sekolah seharusnya selalu dijaga setiap hari Senin.' },
    ],
    correctOptionId: 'b',
    successFeedback: 'Tepat sekali! Pilihan B menyebut warna air, jenis sampah, dan kondisi tepian secara nyata dan terperinci.',
    hintFeedback: 'Petunjuk: Detail pengamatan yang baik menyebutkan apa yang benar-benar terlihat, tercium, atau teraba—bukan sekadar ajakan atau penilaian umum.',
  },
  {
    id: 2,
    type: 'single',
    category: 'Kata Sifat',
    prompt: 'Perhatikan kalimat berikut: “Batu-batu besar di tepi sungai terasa kasar dan ditumbuhi lumut licin.” Kata mana saja yang merupakan kata sifat pada kalimat tersebut?',
    options: [
      { id: 'a', text: 'batu-batu, sungai, lumut' },
      { id: 'b', text: 'di, tepi, dan' },
      { id: 'c', text: 'besar, kasar, licin' },
      { id: 'd', text: 'terasa, ditumbuhi, sungai' },
    ],
    correctOptionId: 'c',
    successFeedback: 'Benar! Kata “besar”, “kasar”, dan “licin” menerangkan ukuran dan keadaan permukaan benda.',
    hintFeedback: 'Petunjuk: Kata sifat adalah kata yang menjelaskan ciri, bentuk, ukuran, warna, atau tekstur suatu benda (misalnya batu dan lumut).',
  },
  {
    id: 3,
    type: 'single',
    category: 'Pancaindra',
    prompt: 'Kalimat “Suara gemericik air sungai terdengar lirih di sela-sela rimbunnya semak” melibatkan pancaindra...',
    options: [
      { id: 'a', text: 'Penglihatan' },
      { id: 'b', text: 'Penciuman' },
      { id: 'c', text: 'Perabaan' },
      { id: 'd', text: 'Pendengaran' },
    ],
    correctOptionId: 'd',
    successFeedback: 'Benar! Kata “suara gemericik” dan “terdengar lirih” menunjukkan penggunaan indra pendengaran.',
    hintFeedback: 'Petunjuk: Perhatikan kata kuncinya, yaitu “suara gemericik” dan “terdengar lirih”. Indra apa yang menangkap bunyi?',
  },
  {
    id: 4,
    type: 'single',
    category: 'Struktur Teks',
    prompt: 'Bacalah paragraf berikut: “Taman baca di sudut halaman sekolah kami berukuran sekitar 4 x 5 meter. Di tengahnya berdiri sebuah pohon mangga berdaun lebat.” Paragraf ini termasuk bagian struktur...',
    options: [
      { id: 'a', text: 'Identifikasi' },
      { id: 'b', text: 'Deskripsi Bagian' },
      { id: 'c', text: 'Penutup atau Kesan' },
      { id: 'd', text: 'Daftar Pustaka' },
    ],
    correctOptionId: 'a',
    successFeedback: 'Tepat! Paragraf tersebut memperkenalkan objek (taman baca), letak, dan gambaran umumnya.',
    hintFeedback: 'Petunjuk: Bagian awal yang memperkenalkan nama objek, lokasi, dan gambaran umum disebut apa?',
  },
  {
    id: 5,
    type: 'single',
    category: 'Memperbaiki Kalimat',
    prompt: 'Kalimat “Sungai itu kotor sekali” masih terlalu umum. Manakah perbaikan kalimat deskripsi yang paling hidup dan jelas?',
    options: [
      { id: 'a', text: 'Sungai itu sangat tidak bersih sehingga orang tidak suka.' },
      { id: 'b', text: 'Permukaan air sungai tampak cokelat keruh, berbuih tipis, dan dipenuhi bungkus plastik di tepiannya.' },
      { id: 'c', text: 'Semua warga sekolah wajib membersihkan sungai kotor itu bersama-sama.' },
      { id: 'd', text: 'Kotoran di sungai terjadi karena banyak orang membuang sampah.' },
    ],
    correctOptionId: 'b',
    successFeedback: 'Hebat! Perbaikan pada pilihan B membuat pembaca langsung membayangkan warna, buih, dan sampah di permukaan air.',
    hintFeedback: 'Petunjuk: Pilih kalimat yang menggantikan kata “kotor sekali” dengan rincian visual yang konkret agar pembaca seolah melihat sendiri.',
  },
  {
    id: 6,
    type: 'fill',
    category: 'Melengkapi Kalimat',
    prompt: 'Lengkapilah kalimat deskripsi berikut dengan satu kata sifat yang paling tepat dari pilihan di bawah: “Setelah dibersihkan dan dipasang saringan batu, air sungai kini tampak ______ sehingga ikan kecil terlihat berenang.”',
    options: [
      { id: 'jernih', text: 'jernih' },
      { id: 'busuk', text: 'busuk' },
      { id: 'sempit', text: 'sempit' },
      { id: 'kasar', text: 'kasar' },
    ],
    correctBlankAnswers: ['jernih'],
    successFeedback: 'Tepat! Kata sifat “jernih” sesuai dengan petunjuk kalimat bahwa ikan kecil dapat terlihat berenang.',
    hintFeedback: 'Petunjuk: Karena ikan kecil di dalam air dapat terlihat jelas, berarti keadaan airnya bersih dan tembus pandang.',
  },
  {
    id: 7,
    type: 'single',
    category: 'Kejelasan Gambaran',
    prompt: 'Manakah kalimat yang paling membuat pembaca seolah-olah merasakan langsung suasana di tepi sungai?',
    options: [
      { id: 'a', text: 'Sungai memiliki lebar sekitar tiga meter dan panjang ratusan meter.' },
      { id: 'b', text: 'Angin sore membawa bau menyengat dari tumpukan sampah basah sementara air keruh mengalir pelan melewati batu berlumut.' },
      { id: 'c', text: 'Kita harus menjaga kelestarian air sungai untuk masa depan bumi.' },
      { id: 'd', text: 'Sungai adalah aliran air alami yang bermuara ke laut atau danau.' },
    ],
    correctOptionId: 'b',
    successFeedback: 'Sempurna! Pilihan B memadukan indra penciuman (bau menyengat), penglihatan (air keruh, batu berlumut), dan gerak aliran.',
    hintFeedback: 'Petunjuk: Kalimat deskriptif yang kuat menggabungkan pancaindra (bau, penglihatan, atau suara), bukan sekadar definisi atau imbauan.',
  },
  {
    id: 8,
    type: 'multi',
    category: 'Menentukan Detail Relevan',
    prompt: 'Pilihlah DUA detail pengamatan yang relevan untuk mendeskripsikan proyek saringan batu (biofilter) sederhana di tepi sungai:',
    options: [
      { id: 'm1', text: 'Susunan batu kali dan kerikil berlapis rapi di saluran masuk air berdiameter setengah meter.' },
      { id: 'm2', text: 'Harga tas sekolah baru yang dijual di toko buku dekat pasar.' },
      { id: 'm3', text: 'Tanaman air hijau tumbuh subur di atas lapisan pasir untuk membantu menjernihkan aliran.' },
      { id: 'm4', text: 'Jadwal pelajaran Matematika kelas VII pada hari Rabu pagi.' },
    ],
    correctOptionIds: ['m1', 'm3'],
    successFeedback: 'Benar! Kedua detail tersebut langsung menggambarkan bentuk fisik, susunan bahan, dan fungsi tanaman pada saringan air.',
    hintFeedback: 'Petunjuk: Fokuslah hanya pada detail benda, ukuran, dan tanaman yang berkaitan langsung dengan saringan air sungai.',
  },
  {
    id: 9,
    type: 'order',
    category: 'Mengurutkan Struktur Teks',
    prompt: 'Urutkan tiga potongan paragraf berikut agar membentuk struktur teks deskripsi yang runtut (Identifikasi → Deskripsi Bagian → Penutup/Kesan)!',
    orderItems: [
      {
        id: 'o-penutup',
        label: 'Potongan A',
        text: 'Melihat kebun yang kembali asri itu membuat hati terasa sejuk dan bangga terhadap kerja sama warga sekolah.',
      },
      {
        id: 'o-identifikasi',
        label: 'Potongan B',
        text: 'Di samping lapangan upacara sekolah terdapat kebun toga kecil yang baru saja ditata ulang oleh siswa kelas VII.',
      },
      {
        id: 'o-deskripsi',
        label: 'Potongan C',
        text: 'Deretan tanaman jahe, kunyit, dan serai berdaun hijau segar tumbuh teratur di dalam pot batu berwarna abu-abu.',
      },
    ],
    correctOrder: ['o-identifikasi', 'o-deskripsi', 'o-penutup'],
    successFeedback: 'Urutanmu tepat! Identifikasi memperkenalkan kebun toga, Deskripsi Bagian merinci tanamannya, dan Penutup menyampaikan kesan penulis.',
    hintFeedback: 'Petunjuk: Mulailah dari paragraf yang memperkenalkan lokasi objek (Identifikasi), lanjutkan dengan rincian tanaman (Deskripsi Bagian), lalu akhiri dengan perasaan penulis (Penutup/Kesan).',
  },
  {
    id: 10,
    type: 'write',
    category: 'Menulis Berdasarkan Gambar',
    prompt: 'Amati gambar tepi sungai di bawah ini! Tulislah 1–2 kalimat deskripsi yang jelas menggunakan minimal satu kata sifat dan satu detail pancaindra (misalnya warna, batu, tumbuhan paku, atau jembatan kayu).',
    imageSrc: ASSETS.quizScene,
    imageAlt: 'Ilustrasi tepi sungai dengan batu abu-abu, tanaman paku hijau, aliran air, dan jembatan kayu',
    successFeedback: 'Bagus sekali! Kalimatmu sudah menggambarkan objek pada gambar dengan detail pancaindra dan kata sifat yang jelas.',
    hintFeedback: 'Petunjuk: Pastikan tulisanmu minimal 8 kata dan menyebut objek yang tampak pada gambar (seperti air, batu, tanaman paku, atau jembatan) beserta kata sifatnya (misalnya hijau, kasar, jernih, kecokelatan, atau tenang).',
  },
];
