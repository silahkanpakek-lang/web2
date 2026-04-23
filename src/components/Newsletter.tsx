import { useState } from 'react';
import { Mail, Check, ArrowRight, Star, Bell, BookOpen, Zap } from 'lucide-react';

const benefits = [
  { icon: <BookOpen className="w-5 h-5" />, title: 'Rangkuman Mingguan', desc: 'Kumpulan artikel terbaik pilihan editor, dikirim setiap Senin pagi.' },
  { icon: <Zap className="w-5 h-5" />, title: 'Konten Eksklusif', desc: 'Analisis dan opini mendalam yang hanya tersedia untuk subscriber newsletter.' },
  { icon: <Bell className="w-5 h-5" />, title: 'Notifikasi Artikel Baru', desc: 'Dapatkan pemberitahuan segera ketika artikel topik favoritmu diterbitkan.' },
  { icon: <Star className="w-5 h-5" />, title: 'Akses Prioritas', desc: 'Akses lebih awal ke konten premium dan event diskusi eksklusif.' },
];

const testimonials = [
  { name: 'Rina Amalia', role: 'Mahasiswi Universitas Indonesia', text: 'Newsletter Nusantara Insight adalah yang terbaik yang pernah saya baca. Selalu informatif dan menginspirasi setiap minggunya!', avatar: '👩‍🎓' },
  { name: 'Dimas Prakoso', role: 'Software Developer', text: 'Artikel teknologinya sangat dalam dan relevan. Saya selalu menunggu edisi mingguan dengan antusias.', avatar: '👨‍💻' },
  { name: 'Laila Putri', role: 'Guru SMA Negeri', text: 'Kontennya membantu saya mengikuti perkembangan dunia pendidikan terkini. Sangat bermanfaat untuk guru seperti saya.', avatar: '👩‍🏫' },
];

const editions = [
  { week: 'Edisi #48', topic: 'Revolusi AI dalam Dunia Kerja Indonesia', date: '9 Des 2024', reads: '24K' },
  { week: 'Edisi #47', topic: 'Budaya Lokal di Era Globalisasi: Melindungi atau Membiarkan?', date: '2 Des 2024', reads: '18K' },
  { week: 'Edisi #46', topic: 'Startup Indonesia: Antara Mimpi dan Realita Pasar', date: '25 Nov 2024', reads: '21K' },
];

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [interests, setInterests] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);

  const topicOptions = ['Teknologi', 'Budaya', 'Pendidikan', 'Keuangan', 'Opini', 'Startup'];

  const toggleInterest = (topic: string) => {
    setInterests((prev) =>
      prev.includes(topic) ? prev.filter((t) => t !== topic) : [...prev, topic]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes('@')) return;
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#f8f7f4] pt-20">
      {/* Hero */}
      <div className="relative overflow-hidden bg-gradient-to-br from-[#1a1a2e] via-[#16213e] to-[#0f3460] py-20">
        <div className="absolute inset-0 bg-batik opacity-10" />
        <div className="absolute top-10 right-10 w-64 h-64 bg-red-500/20 rounded-full blur-3xl" />
        <div className="absolute bottom-10 left-10 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl" />

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full border border-white/20 text-white/90 text-sm font-medium mb-6">
            <Mail className="w-4 h-4" />
            <span>Lebih dari 45.000 pembaca aktif</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight mb-6">
            Selalu Terdepan dengan{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-300 to-red-400">
              Newsletter Mingguan
            </span>
          </h1>
          <p className="text-white/70 text-lg leading-relaxed max-w-2xl mx-auto">
            Rangkuman artikel terpilih, analisis mendalam, dan wawasan terkini tentang Indonesia—langsung ke inbox-mu setiap Senin pagi. Gratis selamanya.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Form */}
          <div>
            {submitted ? (
              <div className="bg-white rounded-3xl p-10 border border-gray-100 shadow-lg text-center">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Check className="w-10 h-10 text-green-600" />
                </div>
                <h2 className="text-2xl font-extrabold text-gray-900 mb-3">Selamat Bergabung! 🎉</h2>
                <p className="text-gray-600 leading-relaxed mb-6">
                  Email konfirmasi telah dikirim ke <strong>{email}</strong>. Cek inbox-mu dan klik link konfirmasi untuk mulai menerima newsletter.
                </p>
                <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-sm text-amber-700">
                  💡 <strong>Tips:</strong> Tambahkan nusantarainsight@newsletter.id ke kontak email-mu agar newsletter tidak masuk ke folder spam.
                </div>
                <button
                  onClick={() => { setSubmitted(false); setEmail(''); setInterests([]); }}
                  className="mt-6 text-sm text-red-600 font-semibold hover:text-red-700"
                >
                  Daftar dengan email lain →
                </button>
              </div>
            ) : (
              <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-lg">
                <h2 className="text-2xl font-extrabold text-gray-900 mb-2">Daftar Newsletter</h2>
                <p className="text-gray-500 text-sm mb-8">Isi form di bawah dan mulai perjalanan pengetahuanmu bersama kami.</p>

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Nama Lengkap</label>
                    <input
                      type="text"
                      placeholder="Masukkan nama lengkapmu"
                      className="w-full px-4 py-3.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-red-300 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Alamat Email *</label>
                    <div className="relative">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <input
                        type="email"
                        placeholder="emailmu@contoh.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        className="w-full pl-11 pr-4 py-3.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-red-300 transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Topik yang kamu minati{' '}
                      <span className="text-gray-400 font-normal">(opsional)</span>
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {topicOptions.map((topic) => (
                        <button
                          type="button"
                          key={topic}
                          onClick={() => toggleInterest(topic)}
                          className={`px-4 py-2 rounded-xl text-sm font-semibold border transition-all ${
                            interests.includes(topic)
                              ? 'bg-red-600 text-white border-red-600'
                              : 'bg-gray-50 text-gray-600 border-gray-200 hover:border-red-300 hover:text-red-600'
                          }`}
                        >
                          {interests.includes(topic) && <span className="mr-1">✓</span>}
                          {topic}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Frekuensi Pengiriman</label>
                    <div className="grid grid-cols-2 gap-3">
                      {['Mingguan (Senin)', 'Dua Mingguan'].map((freq) => (
                        <label key={freq} className="flex items-center gap-2 p-3 border border-gray-200 rounded-xl cursor-pointer hover:border-red-300 transition-colors">
                          <input type="radio" name="freq" defaultChecked={freq === 'Mingguan (Senin)'} className="text-red-600" />
                          <span className="text-sm text-gray-700">{freq}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 py-4 bg-gradient-to-r from-red-600 to-orange-500 text-white font-bold rounded-xl hover:from-red-700 hover:to-orange-600 transition-all shadow-lg shadow-red-200 hover:shadow-red-300 hover:translate-y-[-1px]"
                  >
                    <Mail className="w-5 h-5" />
                    Mulai Langganan Gratis
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <p className="text-center text-xs text-gray-400">
                    🔒 Privasi terjamin. Tidak ada spam. Berhenti berlangganan kapan saja.
                  </p>
                </form>
              </div>
            )}
          </div>

          {/* Right side */}
          <div className="space-y-8">
            {/* Benefits */}
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-5">Apa yang kamu dapatkan?</h3>
              <div className="grid sm:grid-cols-2 gap-4">
                {benefits.map((b) => (
                  <div key={b.title} className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
                    <div className="w-10 h-10 bg-red-50 text-red-600 rounded-xl flex items-center justify-center mb-3">
                      {b.icon}
                    </div>
                    <h4 className="font-bold text-gray-900 text-sm mb-1">{b.title}</h4>
                    <p className="text-gray-500 text-xs leading-relaxed">{b.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Editions */}
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-5">Edisi Terbaru</h3>
              <div className="space-y-3">
                {editions.map((ed) => (
                  <div key={ed.week} className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm flex items-center justify-between gap-3">
                    <div className="flex-1">
                      <p className="text-xs text-red-600 font-bold mb-0.5">{ed.week} · {ed.date}</p>
                      <p className="text-sm text-gray-800 font-semibold leading-snug">{ed.topic}</p>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <p className="text-xs text-gray-400">{ed.reads}</p>
                      <p className="text-xs text-gray-400">pembaca</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Testimonials */}
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-5">Kata Pembaca</h3>
              <div className="space-y-4">
                {testimonials.map((t) => (
                  <div key={t.name} className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
                    <div className="flex items-center gap-2 mb-1">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star key={s} className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                    <p className="text-gray-600 text-sm italic mb-3">"{t.text}"</p>
                    <div className="flex items-center gap-2">
                      <span className="text-xl">{t.avatar}</span>
                      <div>
                        <p className="text-sm font-bold text-gray-900">{t.name}</p>
                        <p className="text-xs text-gray-400">{t.role}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
