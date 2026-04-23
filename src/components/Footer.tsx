import { BookOpen, Mail, ArrowRight, MapPin, Phone } from 'lucide-react';
import { categories } from '../data/articles';

interface FooterProps {
  setCurrentPage: (page: string) => void;
  setActiveCategory: (cat: string) => void;
}

export default function Footer({ setCurrentPage, setActiveCategory }: FooterProps) {
  const handleCatClick = (id: string) => {
    setActiveCategory(id);
    setCurrentPage('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#1a1a2e] text-white">
      {/* Newsletter CTA Band */}
      <div className="bg-gradient-to-r from-red-700 to-orange-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-xl font-bold text-white mb-1">Jangan Lewatkan Satu Artikel pun!</h3>
              <p className="text-white/80 text-sm">Dapatkan rangkuman terbaik langsung di inbox-mu.</p>
            </div>
            <div className="flex gap-3 w-full lg:w-auto">
              <input
                type="email"
                placeholder="Masukkan email kamu..."
                className="flex-1 lg:w-72 px-4 py-3 rounded-xl bg-white/20 border border-white/30 text-white placeholder-white/60 text-sm focus:outline-none focus:bg-white/30"
              />
              <button
                onClick={() => setCurrentPage('newsletter')}
                className="flex items-center gap-2 px-5 py-3 bg-white text-red-600 font-bold rounded-xl hover:bg-white/90 transition-colors text-sm flex-shrink-0"
              >
                Daftar
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2 mb-5">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-red-600 to-orange-500 flex items-center justify-center shadow-lg">
                <BookOpen className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="font-extrabold text-lg leading-none">Nusantara</div>
                <div className="text-red-400 text-xs tracking-widest uppercase leading-none">Insight</div>
              </div>
            </div>
            <p className="text-white/60 text-sm leading-relaxed mb-5">
              Platform digital untuk informasi, edukasi, dan inspirasi generasi muda Indonesia. Membangun wawasan bersama untuk Indonesia yang lebih baik.
            </p>
            <div className="flex items-center gap-3">
              {[
                { icon: '📸', label: 'Instagram' },
                { icon: '🐦', label: 'Twitter' },
                { icon: '▶️', label: 'Youtube' },
                { icon: '✉️', label: 'Email' },
              ].map((s) => (
                <button
                  key={s.label}
                  aria-label={s.label}
                  className="w-9 h-9 rounded-lg bg-white/10 hover:bg-red-600 text-white/70 hover:text-white flex items-center justify-center transition-all"
                >
                  {s.icon}
                </button>
              ))}
            </div>
          </div>

          {/* Kategori */}
          <div>
            <h4 className="font-bold text-white mb-4 text-sm uppercase tracking-wider">Kategori</h4>
            <ul className="space-y-2.5">
              {categories.map((cat) => (
                <li key={cat.id}>
                  <button
                    onClick={() => handleCatClick(cat.id)}
                    className="flex items-center gap-2 text-white/60 hover:text-white text-sm transition-colors group"
                  >
                    <span>{cat.icon}</span>
                    <span className="group-hover:translate-x-1 transition-transform">{cat.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Platform */}
          <div>
            <h4 className="font-bold text-white mb-4 text-sm uppercase tracking-wider">Platform</h4>
            <ul className="space-y-2.5">
              {[
                { label: 'Forum Diskusi', page: 'forum' },
                { label: 'Newsletter', page: 'newsletter' },
                { label: 'Dashboard', page: 'dashboard' },
                { label: 'Tentang Kami', page: 'about' },
                { label: 'Bergabung Menulis', page: 'contribute' },
                { label: 'Kebijakan Privasi', page: 'privacy' },
              ].map((item) => (
                <li key={item.label}>
                  <button
                    onClick={() => setCurrentPage(item.page)}
                    className="text-white/60 hover:text-white text-sm transition-colors hover:translate-x-1 inline-block"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Kontak */}
          <div>
            <h4 className="font-bold text-white mb-4 text-sm uppercase tracking-wider">Kontak</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-sm text-white/60">
                <MapPin className="w-4 h-4 flex-shrink-0 mt-0.5 text-red-400" />
                <span>Jl. Sudirman No. 123, Jakarta Pusat, DKI Jakarta 10220</span>
              </li>
              <li className="flex items-center gap-2 text-sm text-white/60">
                <Mail className="w-4 h-4 flex-shrink-0 text-red-400" />
                <span>redaksi@nusantarainsight.id</span>
              </li>
              <li className="flex items-center gap-2 text-sm text-white/60">
                <Phone className="w-4 h-4 flex-shrink-0 text-red-400" />
                <span>+62 21 5555 0100</span>
              </li>
            </ul>

            {/* Partnership */}
            <div className="mt-6 p-4 bg-white/5 rounded-xl border border-white/10">
              <p className="text-xs text-white/60 mb-2">Media Terverifikasi oleh:</p>
              <div className="flex items-center gap-2">
                <div className="px-2 py-1 bg-white/10 rounded text-xs text-white/70 font-semibold">Dewan Pers RI</div>
                <div className="px-2 py-1 bg-white/10 rounded text-xs text-white/70 font-semibold">PEGI</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-white/40 text-sm">
              © 2024 Nusantara Insight. Hak cipta dilindungi undang-undang.
            </p>
            <div className="flex items-center gap-1 text-white/40 text-sm">
              <span>Dibuat dengan</span>
              <span className="text-red-400">❤</span>
              <span>untuk Indonesia</span>
              <span className="text-base">🇮🇩</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
