import { useState } from 'react';
import { Filter, TrendingUp, Clock, Eye, ChevronRight } from 'lucide-react';
import { articles, categories, Article } from '../data/articles';
import ArticleCard from './ArticleCard';

interface ArticleListProps {
  activeCategory: string;
  searchQuery: string;
  onRead: (id: number) => void;
}

type SortOption = 'latest' | 'trending' | 'views';

export default function ArticleList({ activeCategory, searchQuery, onRead }: ArticleListProps) {
  const [sort, setSort] = useState<SortOption>('latest');
  const [visibleCount, setVisibleCount] = useState(6);

  let filtered: Article[] = articles;

  if (searchQuery) {
    const q = searchQuery.toLowerCase();
    filtered = filtered.filter(
      (a) =>
        a.title.toLowerCase().includes(q) ||
        a.excerpt.toLowerCase().includes(q) ||
        a.tags.some((t) => t.toLowerCase().includes(q)) ||
        a.author.name.toLowerCase().includes(q)
    );
  }

  if (activeCategory) {
    filtered = filtered.filter((a) => a.category === activeCategory);
  }

  if (sort === 'latest') {
    filtered = [...filtered].sort((a, b) => b.id - a.id);
  } else if (sort === 'trending') {
    filtered = [...filtered].sort((a, b) => b.comments - a.comments);
  } else if (sort === 'views') {
    filtered = [...filtered].sort((a, b) => b.views - a.views);
  }

  const cat = categories.find((c) => c.id === activeCategory);
  const trendingArticles = [...articles].sort((a, b) => b.views - a.views).slice(0, 4);
  const visible = filtered.slice(0, visibleCount);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col lg:flex-row gap-10">
        {/* Main Content */}
        <div className="flex-1 min-w-0">
          {/* Header */}
          <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
            <div>
              {activeCategory ? (
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-2xl">{cat?.icon}</span>
                    <h2 className="text-2xl font-extrabold text-gray-900">{cat?.label}</h2>
                  </div>
                  <p className="text-gray-500 text-sm">{filtered.length} artikel ditemukan</p>
                </div>
              ) : searchQuery ? (
                <div>
                  <h2 className="text-2xl font-extrabold text-gray-900">
                    Hasil pencarian: "<span className="text-red-600">{searchQuery}</span>"
                  </h2>
                  <p className="text-gray-500 text-sm mt-1">{filtered.length} artikel ditemukan</p>
                </div>
              ) : (
                <div>
                  <h2 className="text-2xl font-extrabold text-gray-900">Artikel Terbaru</h2>
                  <p className="text-gray-500 text-sm mt-1">Konten pilihan untuk wawasan lebih luas</p>
                </div>
              )}
            </div>

            {/* Sort */}
            <div className="flex items-center gap-2 bg-gray-100 rounded-xl p-1">
              <Filter className="w-4 h-4 text-gray-400 ml-2" />
              {[
                { id: 'latest' as SortOption, label: 'Terbaru', icon: <Clock className="w-3.5 h-3.5" /> },
                { id: 'trending' as SortOption, label: 'Trending', icon: <TrendingUp className="w-3.5 h-3.5" /> },
                { id: 'views' as SortOption, label: 'Populer', icon: <Eye className="w-3.5 h-3.5" /> },
              ].map((s) => (
                <button
                  key={s.id}
                  onClick={() => setSort(s.id)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-semibold transition-all ${
                    sort === s.id
                      ? 'bg-white text-gray-900 shadow-sm'
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  {s.icon}
                  {s.label}
                </button>
              ))}
            </div>
          </div>

          {/* Category Tabs */}
          {!activeCategory && !searchQuery && (
            <div className="flex items-center gap-2 mb-8 overflow-x-auto scrollbar-hide pb-1">
              <button className="flex-shrink-0 px-4 py-2 rounded-xl bg-red-600 text-white text-sm font-semibold">
                Semua
              </button>
              {categories.map((c) => (
                <button
                  key={c.id}
                  onClick={() => onRead(-1)} // placeholder, handled elsewhere
                  className="flex-shrink-0 flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white border border-gray-200 text-gray-600 text-sm font-semibold hover:border-red-300 hover:text-red-600 transition-colors"
                >
                  <span>{c.icon}</span>
                  <span>{c.label.split(' ')[0]}</span>
                </button>
              ))}
            </div>
          )}

          {/* Featured row */}
          {!activeCategory && !searchQuery && (
            <div className="grid md:grid-cols-2 gap-6 mb-10">
              {articles.filter((a) => a.featured).map((a) => (
                <ArticleCard key={a.id} article={a} onRead={onRead} variant="featured" />
              ))}
            </div>
          )}

          {/* Articles Grid */}
          {filtered.length === 0 ? (
            <div className="text-center py-20">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-xl font-bold text-gray-700 mb-2">Tidak ada artikel ditemukan</h3>
              <p className="text-gray-400">Coba kata kunci lain atau pilih kategori berbeda</p>
            </div>
          ) : (
            <>
              <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {visible.map((a) => (
                  <ArticleCard key={a.id} article={a} onRead={onRead} variant="default" />
                ))}
              </div>

              {visibleCount < filtered.length && (
                <div className="text-center mt-10">
                  <button
                    onClick={() => setVisibleCount((v) => v + 6)}
                    className="inline-flex items-center gap-2 px-6 py-3 bg-white border-2 border-gray-200 hover:border-red-400 text-gray-700 hover:text-red-600 font-semibold rounded-xl transition-all"
                  >
                    Muat Lebih Banyak
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </>
          )}
        </div>

        {/* Sidebar */}
        <aside className="lg:w-80 flex-shrink-0">
          <div className="sidebar-sticky space-y-6">
            {/* Trending */}
            <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
              <div className="flex items-center gap-2 mb-5">
                <TrendingUp className="w-5 h-5 text-red-500" />
                <h3 className="font-bold text-gray-900">Artikel Populer</h3>
              </div>
              <div className="space-y-1">
                {trendingArticles.map((a, idx) => (
                  <div key={a.id} className="flex items-start gap-3 group cursor-pointer" onClick={() => onRead(a.id)}>
                    <span className={`text-2xl font-black w-8 flex-shrink-0 ${idx === 0 ? 'text-red-500' : idx === 1 ? 'text-orange-400' : idx === 2 ? 'text-yellow-500' : 'text-gray-300'}`}>
                      {idx + 1}
                    </span>
                    <div className="flex-1 pb-3 border-b border-gray-50 last:border-0">
                      <p className="text-sm font-semibold text-gray-800 group-hover:text-red-600 transition-colors line-clamp-2 leading-snug">
                        {a.title}
                      </p>
                      <p className="text-xs text-gray-400 mt-1">{(a.views / 1000).toFixed(1)}K views</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Newsletter Mini */}
            <div className="bg-gradient-to-br from-red-600 to-orange-500 rounded-2xl p-6 text-white">
              <div className="text-3xl mb-2">📬</div>
              <h3 className="font-bold text-lg mb-2">Newsletter Mingguan</h3>
              <p className="text-white/80 text-sm mb-4 leading-relaxed">
                Rangkuman artikel pilihan dikirim langsung ke emailmu setiap Senin pagi.
              </p>
              <input
                type="email"
                placeholder="emailmu@contoh.com"
                className="w-full px-3 py-2.5 rounded-xl bg-white/20 border border-white/30 text-white placeholder-white/50 text-sm focus:outline-none focus:bg-white/30 mb-3"
              />
              <button className="w-full py-2.5 bg-white text-red-600 font-bold rounded-xl text-sm hover:bg-white/90 transition-colors">
                Langganan Gratis
              </button>
            </div>

            {/* Tags Cloud */}
            <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
              <h3 className="font-bold text-gray-900 mb-4">Topik Populer</h3>
              <div className="flex flex-wrap gap-2">
                {['AI', 'Pendidikan', 'Budaya', 'Startup', 'Investasi', 'Pancasila', 'Teknologi', 'Gen Z', 'Inovasi', 'Keamanan Siber', 'Literasi', 'Digital'].map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1.5 bg-gray-100 hover:bg-red-50 hover:text-red-600 text-gray-600 text-xs font-semibold rounded-xl cursor-pointer transition-colors"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
