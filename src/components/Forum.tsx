import { useState } from 'react';
import { MessageCircle, Eye, TrendingUp, Plus, Search, Users, Flame, Clock } from 'lucide-react';
import { forumTopics } from '../data/articles';

const categoryColors: Record<string, string> = {
  Teknologi: 'bg-blue-100 text-blue-700',
  Budaya: 'bg-amber-100 text-amber-700',
  Keuangan: 'bg-green-100 text-green-700',
  Pendidikan: 'bg-purple-100 text-purple-700',
  Edukasi: 'bg-emerald-100 text-emerald-700',
};

const allCategories = ['Semua', 'Teknologi', 'Budaya', 'Keuangan', 'Pendidikan', 'Edukasi'];

export default function Forum() {
  const [activeTab, setActiveTab] = useState('Semua');
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [newTopic, setNewTopic] = useState({ title: '', category: 'Teknologi', content: '' });
  const [userTopics, setUserTopics] = useState<typeof forumTopics>([]);

  const allTopics = [...forumTopics, ...userTopics];

  const filtered = allTopics.filter((t) => {
    const matchCat = activeTab === 'Semua' || t.category === activeTab;
    const matchSearch = !search || t.title.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  const handleSubmit = () => {
    if (!newTopic.title.trim()) return;
    const topic = {
      id: Date.now(),
      title: newTopic.title,
      author: 'Kamu',
      replies: 0,
      views: 1,
      lastActivity: 'Baru saja',
      category: newTopic.category,
      hot: false,
    };
    setUserTopics((prev) => [topic, ...prev]);
    setNewTopic({ title: '', category: 'Teknologi', content: '' });
    setShowModal(false);
  };

  return (
    <div className="min-h-screen bg-[#f8f7f4] pt-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-red-700 to-red-500 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/20 rounded-full text-sm font-medium mb-4">
                <Users className="w-4 h-4" />
                <span>4.200+ Anggota Aktif</span>
              </div>
              <h1 className="text-4xl font-extrabold mb-2">Forum Diskusi</h1>
              <p className="text-red-100 text-lg">
                Ruang bertukar gagasan, bertanya, dan membangun wawasan bersama
              </p>
            </div>
            <button
              onClick={() => setShowModal(true)}
              className="flex items-center gap-2 px-6 py-3.5 bg-white text-red-600 font-bold rounded-xl hover:bg-red-50 transition-colors shadow-lg"
            >
              <Plus className="w-5 h-5" />
              Buat Topik Baru
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 mt-8">
            {[
              { label: 'Total Topik', value: '5.200+', icon: <MessageCircle className="w-5 h-5" /> },
              { label: 'Diskusi Aktif', value: '320+', icon: <Flame className="w-5 h-5" /> },
              { label: 'Anggota Bergabung', value: '12K+', icon: <Users className="w-5 h-5" /> },
            ].map((s) => (
              <div key={s.label} className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center">
                <div className="flex justify-center mb-1 text-white/70">{s.icon}</div>
                <div className="text-xl font-extrabold">{s.value}</div>
                <div className="text-red-200 text-xs">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Main */}
          <div className="flex-1">
            {/* Search & Filter */}
            <div className="flex flex-col sm:flex-row gap-3 mb-6">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Cari topik diskusi..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-red-300"
                />
              </div>
              <div className="flex items-center gap-2 bg-white rounded-xl border border-gray-200 p-1 overflow-x-auto scrollbar-hide">
                {allCategories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveTab(cat)}
                    className={`flex-shrink-0 px-3 py-2 rounded-lg text-sm font-semibold transition-all ${
                      activeTab === cat
                        ? 'bg-red-600 text-white'
                        : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Topics List */}
            <div className="space-y-3">
              {filtered.length === 0 ? (
                <div className="text-center py-16 bg-white rounded-2xl border border-gray-100">
                  <div className="text-5xl mb-3">💬</div>
                  <p className="text-gray-500 font-medium">Belum ada topik yang cocok</p>
                  <button
                    onClick={() => setShowModal(true)}
                    className="mt-4 px-5 py-2 bg-red-600 text-white rounded-xl text-sm font-semibold"
                  >
                    Mulai Diskusi
                  </button>
                </div>
              ) : (
                filtered.map((topic) => (
                  <div
                    key={topic.id}
                    className="bg-white rounded-2xl p-5 border border-gray-100 hover:border-red-200 hover:shadow-md transition-all cursor-pointer group"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-2 flex-wrap">
                          <span
                            className={`category-pill text-xs ${
                              categoryColors[topic.category] || 'bg-gray-100 text-gray-600'
                            }`}
                          >
                            {topic.category}
                          </span>
                          {topic.hot && (
                            <span className="flex items-center gap-1 text-xs text-orange-600 font-semibold bg-orange-50 px-2 py-0.5 rounded-full">
                              <Flame className="w-3 h-3" /> Hot
                            </span>
                          )}
                        </div>
                        <h3 className="font-bold text-gray-900 group-hover:text-red-600 transition-colors leading-snug">
                          {topic.title}
                        </h3>
                        <p className="text-sm text-gray-400 mt-1.5">
                          Oleh <span className="text-gray-600 font-medium">{topic.author}</span>
                        </p>
                      </div>

                      <div className="flex flex-col items-end gap-2 flex-shrink-0">
                        <div className="flex items-center gap-4 text-sm text-gray-400">
                          <div className="flex items-center gap-1">
                            <MessageCircle className="w-4 h-4" />
                            <span>{topic.replies}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Eye className="w-4 h-4" />
                            <span>{topic.views.toLocaleString()}</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-1 text-xs text-gray-400">
                          <Clock className="w-3.5 h-3.5" />
                          <span>{topic.lastActivity}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Sidebar */}
          <aside className="lg:w-72 flex-shrink-0">
            <div className="sidebar-sticky space-y-6">
              {/* Hot Topics */}
              <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
                <div className="flex items-center gap-2 mb-4">
                  <TrendingUp className="w-5 h-5 text-orange-500" />
                  <h3 className="font-bold text-gray-900">Trending Sekarang</h3>
                </div>
                <div className="space-y-3">
                  {forumTopics.filter((t) => t.hot).map((t, i) => (
                    <div key={t.id} className="flex items-start gap-2 cursor-pointer group">
                      <span className="text-orange-400 font-black text-lg w-6">#{i + 1}</span>
                      <p className="text-sm text-gray-700 group-hover:text-red-600 transition-colors font-medium line-clamp-2 leading-snug">
                        {t.title}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Rules */}
              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-5 border border-blue-100">
                <h3 className="font-bold text-gray-900 mb-3">📋 Aturan Forum</h3>
                <ul className="space-y-2 text-sm text-gray-600">
                  {[
                    'Hormati pendapat anggota lain',
                    'Gunakan bahasa yang sopan dan santun',
                    'Berikan argumen yang berdasar fakta',
                    'Dilarang menyebarkan hoaks',
                    'Fokus pada topik yang relevan',
                  ].map((rule, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-blue-500 font-bold">{i + 1}.</span>
                      {rule}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </aside>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setShowModal(false)} />
          <div className="relative bg-white rounded-3xl p-8 w-full max-w-lg shadow-2xl">
            <h2 className="text-2xl font-extrabold text-gray-900 mb-6">Buat Topik Baru</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Judul Topik *</label>
                <input
                  type="text"
                  placeholder="Tulis pertanyaan atau topik diskusimu..."
                  value={newTopic.title}
                  onChange={(e) => setNewTopic((p) => ({ ...p, title: e.target.value }))}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-red-300"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Kategori</label>
                <select
                  value={newTopic.category}
                  onChange={(e) => setNewTopic((p) => ({ ...p, category: e.target.value }))}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-red-300 bg-white"
                >
                  {allCategories.filter((c) => c !== 'Semua').map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Deskripsi</label>
                <textarea
                  placeholder="Jelaskan lebih detail tentang topik ini..."
                  value={newTopic.content}
                  onChange={(e) => setNewTopic((p) => ({ ...p, content: e.target.value }))}
                  rows={4}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-red-300 resize-none"
                />
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setShowModal(false)}
                className="flex-1 py-3 border border-gray-200 text-gray-700 font-semibold rounded-xl hover:bg-gray-50 transition-colors"
              >
                Batal
              </button>
              <button
                onClick={handleSubmit}
                disabled={!newTopic.title.trim()}
                className="flex-1 py-3 bg-red-600 text-white font-semibold rounded-xl hover:bg-red-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Publikasikan
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
