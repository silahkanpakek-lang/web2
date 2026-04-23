import { useState } from 'react';
import { BookOpen, Clock, Heart, Bookmark, TrendingUp, Bell, Settings, User, ChevronRight, Award, Zap } from 'lucide-react';
import { articles, categories } from '../data/articles';

const readHistory = [
  { ...articles[0], readAt: '2 jam lalu', progress: 100 },
  { ...articles[2], readAt: '1 hari lalu', progress: 75 },
  { ...articles[4], readAt: '3 hari lalu', progress: 45 },
];

const savedArticles = [articles[1], articles[3], articles[5]];

const notifications = [
  { id: 1, text: 'Artikel baru di kategori Teknologi: "Quantum Computing dan Indonesia"', time: '5 menit lalu', read: false, icon: '🚀' },
  { id: 2, text: 'Dr. Ayu Rahmawati menerbitkan artikel baru tentang kurikulum Merdeka Belajar', time: '2 jam lalu', read: false, icon: '📚' },
  { id: 3, text: 'Forum Diskusi: Topik yang kamu ikuti mendapat 12 balasan baru', time: '5 jam lalu', read: true, icon: '💬' },
  { id: 4, text: 'Newsletter Edisi #49 telah dikirim ke emailmu', time: '1 hari lalu', read: true, icon: '📬' },
  { id: 5, text: 'Selamat! Kamu telah membaca 50 artikel bulan ini 🎉', time: '2 hari lalu', read: true, icon: '🏆' },
];

const tabs = ['Ringkasan', 'Riwayat Baca', 'Tersimpan', 'Notifikasi', 'Pengaturan'];

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState('Ringkasan');
  const [selectedInterests, setSelectedInterests] = useState(['teknologi', 'edukasi']);

  const toggleInterest = (id: string) => {
    setSelectedInterests((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  return (
    <div className="min-h-screen bg-[#f8f7f4] pt-20">
      {/* Profile Header */}
      <div className="bg-gradient-to-r from-[#1a1a2e] to-[#0f3460] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-red-500 to-orange-400 flex items-center justify-center text-4xl shadow-xl">
              👤
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <h1 className="text-2xl font-extrabold">Selamat Datang, Pembaca!</h1>
                <span className="px-2.5 py-0.5 bg-yellow-400/20 border border-yellow-400/30 text-yellow-300 text-xs font-bold rounded-full">
                  🏅 Member Aktif
                </span>
              </div>
              <p className="text-blue-200 text-sm">Bergabung sejak Januari 2024 · Level Pembaca Mahir</p>
              <div className="flex items-center gap-1 mt-2">
                <div className="flex-1 bg-white/20 rounded-full h-2 max-w-xs">
                  <div className="bg-gradient-to-r from-yellow-400 to-orange-400 h-2 rounded-full" style={{ width: '72%' }}></div>
                </div>
                <span className="text-xs text-white/60 ml-2">720 / 1000 XP ke Level Berikutnya</span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 sm:gap-6">
              {[
                { label: 'Artikel Dibaca', value: '87' },
                { label: 'Tersimpan', value: '24' },
                { label: 'Komentar', value: '31' },
              ].map((s) => (
                <div key={s.label} className="text-center">
                  <div className="text-2xl font-extrabold">{s.value}</div>
                  <div className="text-blue-200 text-xs">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white border-b border-gray-100 sticky top-16 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-1 overflow-x-auto scrollbar-hide">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex-shrink-0 px-5 py-4 text-sm font-semibold border-b-2 transition-all ${
                  activeTab === tab
                    ? 'border-red-600 text-red-600'
                    : 'border-transparent text-gray-500 hover:text-gray-800'
                }`}
              >
                {tab}
                {tab === 'Notifikasi' && (
                  <span className="ml-1.5 px-1.5 py-0.5 bg-red-500 text-white text-xs rounded-full">2</span>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Ringkasan */}
        {activeTab === 'Ringkasan' && (
          <div className="space-y-8">
            {/* Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { icon: <BookOpen className="w-6 h-6" />, label: 'Artikel Dibaca', value: '87', change: '+12 minggu ini', color: 'text-blue-600 bg-blue-50' },
                { icon: <Clock className="w-6 h-6" />, label: 'Waktu Membaca', value: '14.2 Jam', change: 'Bulan ini', color: 'text-purple-600 bg-purple-50' },
                { icon: <Heart className="w-6 h-6" />, label: 'Artikel Disukai', value: '43', change: '+5 minggu ini', color: 'text-red-600 bg-red-50' },
                { icon: <TrendingUp className="w-6 h-6" />, label: 'Streak Baca', value: '12 Hari', change: 'Rekor terbaik!', color: 'text-green-600 bg-green-50' },
              ].map((s) => (
                <div key={s.label} className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-3 ${s.color}`}>
                    {s.icon}
                  </div>
                  <div className="text-2xl font-extrabold text-gray-900 mb-0.5">{s.value}</div>
                  <div className="text-sm font-medium text-gray-700">{s.label}</div>
                  <div className="text-xs text-green-500 font-semibold mt-1">{s.change}</div>
                </div>
              ))}
            </div>

            {/* Achievement */}
            <div className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-2xl p-6 border border-yellow-200">
              <div className="flex items-center gap-2 mb-4">
                <Award className="w-5 h-5 text-yellow-600" />
                <h3 className="font-bold text-gray-900">Pencapaian Terbaru</h3>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                  { icon: '📚', name: 'Kutu Buku', desc: 'Baca 50+ artikel', unlocked: true },
                  { icon: '🔥', name: 'On Fire', desc: 'Streak 10 hari', unlocked: true },
                  { icon: '💬', name: 'Diskutor Aktif', desc: '30+ komentar', unlocked: false },
                  { icon: '🏆', name: 'Scholar', desc: 'Baca 100 artikel', unlocked: false },
                ].map((a) => (
                  <div
                    key={a.name}
                    className={`flex flex-col items-center text-center p-4 rounded-xl border ${
                      a.unlocked
                        ? 'bg-white border-yellow-200 shadow-sm'
                        : 'bg-gray-50 border-gray-200 opacity-50 grayscale'
                    }`}
                  >
                    <span className="text-3xl mb-2">{a.icon}</span>
                    <p className="text-sm font-bold text-gray-900">{a.name}</p>
                    <p className="text-xs text-gray-500">{a.desc}</p>
                    {a.unlocked && (
                      <span className="mt-1.5 text-xs text-yellow-600 font-semibold">✓ Terbuka</span>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Recent articles */}
            <div>
              <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Clock className="w-5 h-5 text-gray-400" />
                Terakhir Dibaca
              </h3>
              <div className="space-y-3">
                {readHistory.map((a) => (
                  <div key={a.id} className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm flex items-center gap-4">
                    <img src={a.image} alt={a.title} className="w-14 h-14 rounded-xl object-cover flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-gray-900 text-sm line-clamp-1">{a.title}</p>
                      <p className="text-xs text-gray-400 mt-0.5">{a.readAt} · {a.readTime}</p>
                      <div className="flex items-center gap-2 mt-2">
                        <div className="flex-1 bg-gray-100 rounded-full h-1.5">
                          <div
                            className="bg-gradient-to-r from-red-500 to-orange-400 h-1.5 rounded-full"
                            style={{ width: `${a.progress}%` }}
                          ></div>
                        </div>
                        <span className="text-xs text-gray-400">{a.progress}%</span>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-gray-300 flex-shrink-0" />
                  </div>
                ))}
              </div>
            </div>

            {/* Personalization */}
            <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
              <div className="flex items-center gap-2 mb-2">
                <Zap className="w-5 h-5 text-red-500" />
                <h3 className="font-bold text-gray-900">Personalisasi Konten</h3>
              </div>
              <p className="text-sm text-gray-500 mb-4">Pilih topik yang kamu minati untuk mendapatkan rekomendasi yang lebih personal.</p>
              <div className="flex flex-wrap gap-2">
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => toggleInterest(cat.id)}
                    className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold border transition-all ${
                      selectedInterests.includes(cat.id)
                        ? 'bg-red-600 text-white border-red-600'
                        : 'bg-gray-50 text-gray-600 border-gray-200 hover:border-red-300'
                    }`}
                  >
                    {cat.icon}
                    {cat.label.split(' ')[0]}
                  </button>
                ))}
              </div>
              <button className="mt-4 px-5 py-2.5 bg-gray-900 text-white text-sm font-semibold rounded-xl hover:bg-gray-800 transition-colors">
                Simpan Preferensi
              </button>
            </div>
          </div>
        )}

        {/* Riwayat Baca */}
        {activeTab === 'Riwayat Baca' && (
          <div>
            <h2 className="text-xl font-bold text-gray-900 mb-6">Riwayat Artikel yang Dibaca</h2>
            <div className="space-y-4">
              {readHistory.map((a) => (
                <div key={a.id} className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm flex gap-4">
                  <img src={a.image} alt={a.title} className="w-20 h-20 rounded-xl object-cover flex-shrink-0" />
                  <div className="flex-1">
                    <p className="font-bold text-gray-900 mb-1 leading-snug">{a.title}</p>
                    <p className="text-xs text-gray-400 mb-2">{a.author.name} · {a.date} · Dibaca {a.readAt}</p>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 bg-gray-100 rounded-full h-2 max-w-xs">
                        <div
                          className="bg-gradient-to-r from-red-500 to-orange-400 h-2 rounded-full transition-all"
                          style={{ width: `${a.progress}%` }}
                        ></div>
                      </div>
                      <span className="text-xs font-semibold text-gray-600">{a.progress}% selesai</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tersimpan */}
        {activeTab === 'Tersimpan' && (
          <div>
            <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
              <Bookmark className="w-5 h-5 text-blue-500" />
              Artikel Tersimpan
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {savedArticles.map((a) => (
                <div key={a.id} className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm card-hover cursor-pointer">
                  <img src={a.image} alt={a.title} className="w-full h-40 object-cover" />
                  <div className="p-4">
                    <p className="font-bold text-gray-900 text-sm mb-2 line-clamp-2 leading-snug">{a.title}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-gray-400">{a.readTime} baca</span>
                      <button className="text-xs text-red-500 font-semibold hover:text-red-700">Hapus</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Notifikasi */}
        {activeTab === 'Notifikasi' && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                <Bell className="w-5 h-5 text-red-500" />
                Notifikasi
              </h2>
              <button className="text-sm text-red-600 font-semibold hover:text-red-700">
                Tandai semua dibaca
              </button>
            </div>
            <div className="space-y-3">
              {notifications.map((n) => (
                <div
                  key={n.id}
                  className={`flex items-start gap-4 p-4 rounded-xl border transition-all ${
                    !n.read ? 'bg-red-50 border-red-100' : 'bg-white border-gray-100'
                  }`}
                >
                  <div className="w-10 h-10 rounded-xl bg-white border border-gray-100 flex items-center justify-center text-xl flex-shrink-0">
                    {n.icon}
                  </div>
                  <div className="flex-1">
                    <p className={`text-sm leading-relaxed ${!n.read ? 'font-semibold text-gray-900' : 'text-gray-700'}`}>
                      {n.text}
                    </p>
                    <p className="text-xs text-gray-400 mt-1">{n.time}</p>
                  </div>
                  {!n.read && (
                    <div className="w-2.5 h-2.5 bg-red-500 rounded-full mt-1.5 flex-shrink-0"></div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Pengaturan */}
        {activeTab === 'Pengaturan' && (
          <div className="max-w-2xl space-y-6">
            <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
              <Settings className="w-5 h-5" />
              Pengaturan Akun
            </h2>

            {[
              {
                title: 'Profil',
                icon: <User className="w-5 h-5" />,
                fields: [
                  { label: 'Nama Lengkap', value: 'Pembaca Nusantara', type: 'text' },
                  { label: 'Email', value: 'pembaca@nusantara.id', type: 'email' },
                  { label: 'Bio', value: 'Pecinta pengetahuan dan budaya Indonesia', type: 'text' },
                ],
              },
              {
                title: 'Notifikasi',
                icon: <Bell className="w-5 h-5" />,
                toggles: [
                  { label: 'Email Notifikasi Artikel Baru', active: true },
                  { label: 'Newsletter Mingguan', active: true },
                  { label: 'Notifikasi Forum', active: false },
                  { label: 'Pemberitahuan Push Browser', active: false },
                ],
              },
            ].map((section) => (
              <div key={section.title} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                <h3 className="font-bold text-gray-900 mb-5 flex items-center gap-2 text-base">
                  <span className="text-red-500">{section.icon}</span>
                  {section.title}
                </h3>
                {'fields' in section && section.fields && (
                  <div className="space-y-4">
                    {section.fields.map((f) => (
                      <div key={f.label}>
                        <label className="block text-sm font-semibold text-gray-700 mb-1.5">{f.label}</label>
                        <input
                          type={f.type}
                          defaultValue={f.value}
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-red-300"
                        />
                      </div>
                    ))}
                    <button className="mt-2 px-5 py-2.5 bg-red-600 text-white text-sm font-semibold rounded-xl hover:bg-red-700 transition-colors">
                      Simpan Perubahan
                    </button>
                  </div>
                )}
                {'toggles' in section && section.toggles && (
                  <div className="space-y-4">
                    {section.toggles.map((t) => (
                      <div key={t.label} className="flex items-center justify-between">
                        <span className="text-sm text-gray-700">{t.label}</span>
                        <button
                          className={`relative w-11 h-6 rounded-full transition-colors ${
                            t.active ? 'bg-red-500' : 'bg-gray-200'
                          }`}
                        >
                          <div
                            className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-transform ${
                              t.active ? 'translate-x-6' : 'translate-x-1'
                            }`}
                          />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
