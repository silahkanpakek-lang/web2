export type Category = 'edukasi' | 'teknologi' | 'budaya' | 'opini' | 'forum';

export interface Author {
  name: string;
  avatar: string;
  role: string;
}

export interface Article {
  id: number;
  title: string;
  excerpt: string;
  content: string;
  category: Category;
  author: Author;
  date: string;
  readTime: string;
  image: string;
  featured: boolean;
  tags: string[];
  views: number;
  comments: number;
}

export const categories = [
  { id: 'edukasi', label: 'Artikel Edukasi', icon: '📚', color: 'bg-emerald-100 text-emerald-700', accent: '#059669' },
  { id: 'teknologi', label: 'Teknologi & Inovasi', icon: '🚀', color: 'bg-blue-100 text-blue-700', accent: '#2563eb' },
  { id: 'budaya', label: 'Budaya Lokal', icon: '🏛️', color: 'bg-amber-100 text-amber-700', accent: '#d97706' },
  { id: 'opini', label: 'Opini & Analisis', icon: '💡', color: 'bg-purple-100 text-purple-700', accent: '#7c3aed' },
  { id: 'forum', label: 'Forum Diskusi', icon: '💬', color: 'bg-rose-100 text-rose-700', accent: '#e11d48' },
];

export const authors: Author[] = [
  { name: 'Dr. Ayu Rahmawati', avatar: '👩‍🏫', role: 'Pakar Pendidikan' },
  { name: 'Rizky Pratama', avatar: '👨‍💻', role: 'Software Engineer' },
  { name: 'Sari Kusuma Dewi', avatar: '👩‍🎨', role: 'Budayawan & Penulis' },
  { name: 'Ahmad Fauzi', avatar: '👨‍⚖️', role: 'Analis Kebijakan' },
  { name: 'Indah Permatasari', avatar: '👩‍🔬', role: 'Peneliti AI' },
  { name: 'Bagas Wicaksono', avatar: '👨‍🎓', role: 'Mahasiswa S3 UI' },
];

export const articles: Article[] = [
  {
    id: 1,
    title: 'Kecerdasan Buatan dan Masa Depan Pendidikan Indonesia: Peluang atau Ancaman?',
    excerpt: 'Di era revolusi industri 4.0, kecerdasan buatan (AI) mulai merambah dunia pendidikan. Bagaimana Indonesia harus bersiap menghadapi transformasi besar ini? Sebuah analisis mendalam tentang peluang dan tantangan yang menanti.',
    content: `Kecerdasan buatan (Artificial Intelligence/AI) bukan lagi sekadar konsep futuristik dalam film-film science fiction. Ia telah menjadi realitas yang nyata dan semakin mengintegrasikan dirinya ke dalam berbagai aspek kehidupan, termasuk dunia pendidikan.

Di Indonesia, transformasi digital dalam sektor pendidikan semakin terasa signifikan. Mulai dari platform pembelajaran online yang semakin canggih, sistem penilaian otomatis, hingga asisten virtual yang mampu menjawab pertanyaan siswa kapan saja dan di mana saja.

**Peluang yang Menanti**

Personalisasi pembelajaran menjadi salah satu keunggulan terbesar AI dalam konteks pendidikan. Sistem AI mampu menganalisis gaya belajar setiap siswa, mengidentifikasi kelemahan dan kekuatan mereka, serta menyajikan materi yang disesuaikan secara individual. Ini adalah sesuatu yang hampir mustahil dilakukan secara manual oleh guru dengan rasio siswa yang tinggi.

**Tantangan yang Harus Dihadapi**

Namun, adopsi AI dalam pendidikan Indonesia juga menghadirkan tantangan yang tidak bisa diabaikan. Kesenjangan digital antara daerah perkotaan dan pedesaan masih sangat lebar. Infrastruktur internet yang belum merata menjadi hambatan utama.

Sebagai bangsa yang besar dengan keberagaman luar biasa, Indonesia memiliki tantangan unik dalam mengadopsi AI untuk pendidikan. Diperlukan kebijakan yang holistik dan komprehensif untuk memastikan teknologi ini benar-benar memberikan manfaat bagi seluruh lapisan masyarakat.`,
    category: 'teknologi',
    author: authors[4],
    date: '15 Desember 2024',
    readTime: '8 menit',
    image: '/images/tech-hero.jpg',
    featured: true,
    tags: ['AI', 'Pendidikan', 'Teknologi', 'Inovasi'],
    views: 12450,
    comments: 87,
  },
  {
    id: 2,
    title: 'Filosofi Gotong Royong: Warisan Leluhur yang Relevan di Era Digital',
    excerpt: 'Gotong royong bukan sekadar tradisi, melainkan sistem nilai yang mengakar kuat dalam identitas Indonesia. Bagaimana kearifan lokal ini bisa menjadi fondasi pembangunan ekosistem digital yang inklusif?',
    content: `Gotong royong adalah jiwa dari Indonesia. Lebih dari sekadar kerja bersama, ia merepresentasikan filosofi hidup yang mengutamakan kepentingan kolektif tanpa mengorbankan nilai-nilai individual.

Dalam era digital yang sering kali mendorong individualisme dan kompetisi, gotong royong menawarkan perspektif alternatif yang menarik untuk dikaji ulang.

**Akar Historis yang Dalam**

Jauh sebelum Indonesia merdeka, gotong royong telah menjadi sistem sosial yang menggerakkan kehidupan masyarakat Nusantara. Dari membangun rumah bersama hingga mengolah sawah secara kolektif, semangat ini telah teruji selama berabad-abad.

Bung Karno sendiri menempatkan gotong royong sebagai inti dari filsafat Pancasila. Ia menyebutnya sebagai "kepribadian bangsa yang paling dalam," sebuah fondasi yang membedakan Indonesia dari bangsa-bangsa lain.

**Relevansi di Era Digital**

Menariknya, di era internet dan media sosial, semangat gotong royong tidak hilang, melainkan berevolusi. Kita menyaksikan fenomena open-source software, crowdfunding, hingga gerakan komunitas digital yang pada dasarnya adalah manifestasi modern dari gotong royong.`,
    category: 'budaya',
    author: authors[2],
    date: '12 Desember 2024',
    readTime: '6 menit',
    image: '/images/culture-hero.jpg',
    featured: true,
    tags: ['Budaya', 'Gotong Royong', 'Filosofi', 'Digital'],
    views: 9823,
    comments: 64,
  },
  {
    id: 3,
    title: 'Metode Belajar Aktif: Mengapa Sistem Pendidikan Indonesia Perlu Berubah',
    excerpt: 'Sistem pendidikan konvensional yang berfokus pada hafalan terbukti kurang efektif mempersiapkan generasi menghadapi tantangan abad ke-21. Saatnya kita bicara tentang revolusi metodologi pembelajaran.',
    content: `Selama puluhan tahun, sistem pendidikan Indonesia berjalan di atas rel yang sama: guru mengajar, siswa mendengarkan, ujian dilaksanakan, nilai dikeluarkan. Siklus ini berulang tanpa banyak perubahan berarti.

Namun penelitian terbaru dalam ilmu kognitif dan neurosains pendidikan menunjukkan bahwa pendekatan ini sangat tidak optimal untuk bagaimana otak manusia sesungguhnya belajar.

**Belajar Aktif vs Belajar Pasif**

Penelitian menunjukkan bahwa manusia hanya mengingat sekitar 10% dari apa yang dibaca, 20% dari apa yang didengar, namun hingga 90% dari apa yang dilakukan dan diajarkan kepada orang lain.

Metode belajar aktif—yang melibatkan diskusi, pemecahan masalah, simulasi, dan proyek kolaboratif—terbukti secara ilmiah jauh lebih efektif dalam membangun pemahaman yang mendalam dan keterampilan yang bisa ditransfer ke kehidupan nyata.`,
    category: 'edukasi',
    author: authors[0],
    date: '10 Desember 2024',
    readTime: '7 menit',
    image: '/images/education-hero.jpg',
    featured: false,
    tags: ['Pendidikan', 'Metodologi', 'Kurikulum', 'Inovasi'],
    views: 7651,
    comments: 43,
  },
  {
    id: 4,
    title: 'Keamanan Siber di Indonesia: Ancaman Nyata yang Sering Diabaikan',
    excerpt: 'Serangan siber terhadap institusi Indonesia meningkat drastis dalam dua tahun terakhir. Namun kesadaran publik masih sangat rendah. Inilah analisis komprehensif tentang lanskap ancaman digital yang perlu kita pahami.',
    content: `Indonesia adalah salah satu target utama serangan siber di Asia Tenggara. Data dari Badan Siber dan Sandi Negara (BSSN) menunjukkan bahwa jutaan serangan siber terjadi setiap tahunnya di Indonesia.

Namun ironisnya, tingkat kesadaran masyarakat tentang keamanan digital masih tergolong rendah. Banyak yang menganggap ancaman siber hanya relevan bagi perusahaan besar atau instansi pemerintah.

**Realitas Ancaman**

Faktanya, setiap individu yang menggunakan smartphone atau laptop terhubung ke internet adalah target potensial. Phishing, ransomware, dan pencurian data pribadi adalah ancaman yang semakin canggih dan sulit dideteksi.

Kasus kebocoran data besar-besaran yang melibatkan data jutaan warga Indonesia dalam beberapa tahun terakhir seharusnya menjadi wake-up call bagi kita semua.`,
    category: 'teknologi',
    author: authors[1],
    date: '8 Desember 2024',
    readTime: '9 menit',
    image: '/images/tech-hero.jpg',
    featured: false,
    tags: ['Siber', 'Keamanan', 'Teknologi', 'Digital'],
    views: 11203,
    comments: 72,
  },
  {
    id: 5,
    title: 'Mengapa Generasi Z Indonesia Harus Melek Literasi Keuangan Sejak Dini',
    excerpt: 'Survei terbaru menunjukkan bahwa tingkat literasi keuangan pemuda Indonesia masih di bawah rata-rata ASEAN. Inilah konsekuensinya dan bagaimana kita bisa mengubah situasi ini bersama-sama.',
    content: `Literasi keuangan adalah kemampuan seseorang untuk memahami dan menggunakan berbagai keterampilan keuangan secara efektif. Ini mencakup pengelolaan keuangan pribadi, penganggaran, investasi, dan perencanaan masa depan.

Ironisnya, meski Indonesia adalah salah satu ekonomi terbesar di dunia, tingkat literasi keuangan masyarakatnya masih tergolong rendah, terutama di kalangan generasi muda.

**Data yang Mengkhawatirkan**

Berdasarkan Survei Nasional Literasi dan Inklusi Keuangan (SNLIK) OJK, indeks literasi keuangan Indonesia masih perlu ditingkatkan secara signifikan. Banyak anak muda yang terjebak dalam gaya hidup konsumtif, utang kartu kredit, hingga investasi ilegal.

Fenomena FOMO (Fear of Missing Out) yang semakin menguat di media sosial turut mendorong perilaku finansial yang tidak sehat di kalangan Gen Z.`,
    category: 'opini',
    author: authors[3],
    date: '5 Desember 2024',
    readTime: '5 menit',
    image: '/images/opinion-hero.jpg',
    featured: false,
    tags: ['Keuangan', 'Gen Z', 'Literasi', 'Investasi'],
    views: 8934,
    comments: 56,
  },
  {
    id: 6,
    title: 'Tari Saman dan Diplomasi Budaya: Ketika Warisan Nusantara Bicara di Panggung Dunia',
    excerpt: 'UNESCO mengakui Tari Saman sebagai Warisan Budaya Tak Benda yang membutuhkan perlindungan segera. Bagaimana Indonesia memanfaatkan kekayaan budaya sebagai instrumen soft power di kancah internasional?',
    content: `Pada tahun 2011, UNESCO menetapkan Tari Saman dari Aceh sebagai Warisan Budaya Tak Benda yang membutuhkan perlindungan mendesak. Pengakuan ini bukan sekadar penghargaan—ia merupakan pengingat tentang tanggung jawab kolektif kita terhadap warisan leluhur.

Tari Saman, dengan gerakan tangan yang luar biasa cepat dan sinkron, telah memukau penonton dari berbagai penjuru dunia. Keindahan estetisnya yang unik menjadi jendela bagi dunia untuk memahami kekayaan budaya Indonesia.

**Soft Power Melalui Budaya**

Dalam studi hubungan internasional, soft power—kemampuan suatu negara untuk mempengaruhi pihak lain melalui daya tarik budaya, nilai, dan kebijakan—semakin diakui sebagai instrumen diplomasi yang penting.

Korea Selatan telah membuktikan ini dengan luar biasa melalui Hallyu (Korean Wave). Apakah Indonesia bisa melakukan hal serupa dengan kekayaan budayanya yang jauh lebih beragam?`,
    category: 'budaya',
    author: authors[2],
    date: '3 Desember 2024',
    readTime: '6 menit',
    image: '/images/culture-hero.jpg',
    featured: false,
    tags: ['Budaya', 'Diplomasi', 'UNESCO', 'Tari'],
    views: 6712,
    comments: 38,
  },
  {
    id: 7,
    title: 'Startup Lokal vs Raksasa Global: Dapatkah Ekosistem Teknologi Indonesia Berdiri Sendiri?',
    excerpt: 'Dominasi perusahaan teknologi global di pasar Indonesia semakin menguat. Di tengah situasi ini, startup lokal berjuang keras untuk bertahan dan berinovasi. Apakah ada jalan menuju kemandirian teknologi?',
    content: `Indonesia memiliki ekosistem startup yang cukup dinamis—unicorn seperti Gojek, Tokopedia, dan Traveloka menjadi bukti bahwa talenta digital lokal mampu bersaing di level global.

Namun di balik kisah sukses tersebut, terdapat realitas yang lebih kompleks: dominasi platform teknologi global semakin menguat, dan startup lokal harus berjuang keras di lapangan yang tidak selalu level.

**Ketergantungan yang Mengkhawatirkan**

Sebagian besar infrastruktur digital Indonesia bergantung pada cloud server milik perusahaan asing. Data pengguna Indonesia mengalir ke server yang berada di luar yurisdiksi hukum nasional.`,
    category: 'teknologi',
    author: authors[1],
    date: '1 Desember 2024',
    readTime: '7 menit',
    image: '/images/tech-hero.jpg',
    featured: false,
    tags: ['Startup', 'Teknologi', 'Ekonomi Digital', 'Inovasi'],
    views: 10567,
    comments: 91,
  },
  {
    id: 8,
    title: 'Pendidikan Karakter: Mengintegrasikan Nilai Pancasila dalam Kurikulum Modern',
    excerpt: 'Di tengah arus globalisasi yang deras, nilai-nilai Pancasila harus hadir bukan sebagai hafalan, melainkan sebagai landasan hidup. Bagaimana sekolah bisa mewujudkan ini secara autentik?',
    content: `Pendidikan karakter di Indonesia sering kali terjebak dalam formalitas. Siswa menghafal nilai-nilai Pancasila untuk ujian, namun tidak benar-benar memahami atau menginternalisasinya dalam kehidupan sehari-hari.

Ini adalah tantangan mendalam yang harus dijawab oleh sistem pendidikan kita—bagaimana mengubah pendidikan karakter dari sekadar ritual menjadi proses transformatif yang nyata.`,
    category: 'edukasi',
    author: authors[0],
    date: '28 November 2024',
    readTime: '6 menit',
    image: '/images/education-hero.jpg',
    featured: false,
    tags: ['Pendidikan', 'Karakter', 'Pancasila', 'Kurikulum'],
    views: 5891,
    comments: 29,
  },
];

export const forumTopics = [
  {
    id: 1,
    title: 'Bagaimana AI akan mengubah dunia kerja di Indonesia dalam 10 tahun ke depan?',
    author: 'RizkySaputra92',
    replies: 47,
    views: 1203,
    lastActivity: '2 jam lalu',
    category: 'Teknologi',
    hot: true,
  },
  {
    id: 2,
    title: 'Apakah bahasa daerah perlu diajarkan secara wajib di sekolah nasional?',
    author: 'NusantaraLover',
    replies: 89,
    views: 2340,
    lastActivity: '5 jam lalu',
    category: 'Budaya',
    hot: true,
  },
  {
    id: 3,
    title: 'Tips memulai investasi saham untuk mahasiswa dengan modal minimal',
    author: 'InvestorMuda_ID',
    replies: 34,
    views: 876,
    lastActivity: '1 hari lalu',
    category: 'Keuangan',
    hot: false,
  },
  {
    id: 4,
    title: 'Sistem zonasi PPDB: Lebih banyak mudharat daripada manfaat?',
    author: 'GuruBerprestasi',
    replies: 112,
    views: 3421,
    lastActivity: '3 jam lalu',
    category: 'Pendidikan',
    hot: true,
  },
  {
    id: 5,
    title: 'Rekomendasi buku untuk memahami sejarah Indonesia dari perspektif berbeda',
    author: 'PecintaSejarah',
    replies: 28,
    views: 654,
    lastActivity: '2 hari lalu',
    category: 'Edukasi',
    hot: false,
  },
];

export const stats = [
  { label: 'Artikel Diterbitkan', value: '2.400+' },
  { label: 'Pembaca Aktif', value: '150K+' },
  { label: 'Kontributor', value: '380+' },
  { label: 'Topik Diskusi', value: '5.200+' },
];
