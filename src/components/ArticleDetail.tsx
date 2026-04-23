import { useState } from 'react';
import { ArrowLeft, Eye, MessageCircle, Clock, Share2, Bookmark, Heart, Tag } from 'lucide-react';
import { articles, categories } from '../data/articles';
import ArticleCard from './ArticleCard';

interface ArticleDetailProps {
  articleId: number;
  onBack: () => void;
  onRead: (id: number) => void;
}

const sampleComments = [
  {
    id: 1,
    author: 'BudiSantoso88',
    avatar: '👨‍💼',
    text: 'Artikel yang sangat informatif dan membuka wawasan. Setuju sekali dengan analisis tentang pentingnya adaptasi teknologi dalam konteks lokal.',
    date: '2 jam lalu',
    likes: 12,
  },
  {
    id: 2,
    author: 'MayaSari_Student',
    avatar: '👩‍🎓',
    text: 'Sebagai mahasiswa, artikel ini sangat relevan dengan apa yang sedang kami diskusikan di kelas. Terima kasih sudah menyajikannya dengan bahasa yang mudah dipahami!',
    date: '4 jam lalu',
    likes: 8,
  },
  {
    id: 3,
    author: 'TeknologiNusantara',
    avatar: '🤖',
    text: 'Perspektif yang menarik. Saya pikir kita juga perlu mempertimbangkan aspek kebijakan pemerintah dalam mendorong transformasi ini lebih jauh lagi.',
    date: '6 jam lalu',
    likes: 15,
  },
];

export default function ArticleDetail({ articleId, onBack, onRead }: ArticleDetailProps) {
  const article = articles.find((a) => a.id === articleId);
  const [liked, setLiked] = useState(false);
  const [bookmarked, setBookmarked] = useState(false);
  const [comment, setComment] = useState('');
  const [likedComments, setLikedComments] = useState<Set<number>>(new Set());

  if (!article) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">😕</div>
          <h2 className="text-2xl font-bold text-gray-700 mb-2">Artikel tidak ditemukan</h2>
          <button onClick={onBack} className="mt-4 px-6 py-2 bg-red-600 text-white rounded-xl font-semibold">
            Kembali
          </button>
        </div>
      </div>
    );
  }

  const cat = categories.find((c) => c.id === article.category);
  const related = articles.filter((a) => a.category === article.category && a.id !== article.id).slice(0, 3);

  const paragraphs = article.content.split('\n\n').filter(Boolean);

  const toggleCommentLike = (id: number) => {
    setLikedComments((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <div className="min-h-screen bg-[#f8f7f4]">
      {/* Hero */}
      <div className="relative h-72 sm:h-96 overflow-hidden">
        <img
          src={article.image}
          alt={article.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />

        {/* Back button */}
        <div className="absolute top-24 left-4 sm:left-8">
          <button
            onClick={onBack}
            className="flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-sm border border-white/30 text-white rounded-xl text-sm font-semibold hover:bg-white/30 transition-all"
          >
            <ArrowLeft className="w-4 h-4" />
            Kembali
          </button>
        </div>

        {/* Category & title */}
        <div className="absolute bottom-8 left-4 sm:left-8 right-4 sm:right-8">
          <div className="flex items-center gap-2 mb-3 flex-wrap">
            <span
              className="category-pill text-xs"
              style={{ backgroundColor: `${cat?.accent}30`, color: cat?.accent, border: `1px solid ${cat?.accent}50` }}
            >
              {cat?.icon} {cat?.label}
            </span>
            {article.tags.map((tag) => (
              <span key={tag} className="text-xs px-2 py-0.5 bg-white/20 text-white/80 rounded-full">
                #{tag}
              </span>
            ))}
          </div>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white leading-tight">
            {article.title}
          </h1>
        </div>
      </div>

      {/* Article Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col lg:flex-row gap-10">
          {/* Main */}
          <article className="flex-1 min-w-0">
            {/* Meta info */}
            <div className="bg-white rounded-2xl p-5 mb-8 border border-gray-100 shadow-sm">
              <div className="flex items-center justify-between flex-wrap gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-gray-100 flex items-center justify-center text-2xl">
                    {article.author.avatar}
                  </div>
                  <div>
                    <p className="font-bold text-gray-900">{article.author.name}</p>
                    <p className="text-sm text-gray-500">{article.author.role}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 text-sm text-gray-500">
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    <span>{article.readTime} baca</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Eye className="w-4 h-4" />
                    <span>{article.views.toLocaleString()} views</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <MessageCircle className="w-4 h-4" />
                    <span>{article.comments} komentar</span>
                  </div>
                  <span className="text-gray-300">|</span>
                  <span>{article.date}</span>
                </div>
              </div>
            </div>

            {/* Excerpt */}
            <div
              className="p-5 rounded-2xl mb-8 border-l-4"
              style={{ backgroundColor: `${cat?.accent}08`, borderColor: cat?.accent }}
            >
              <p className="text-gray-700 font-serif italic text-base leading-relaxed">
                {article.excerpt}
              </p>
            </div>

            {/* Content */}
            <div className="bg-white rounded-2xl p-6 sm:p-10 border border-gray-100 shadow-sm mb-8">
              <div className="prose max-w-none">
                {paragraphs.map((para, i) => {
                  if (para.startsWith('**') && para.endsWith('**')) {
                    return (
                      <h3 key={i} className="text-xl font-bold text-gray-900 mt-8 mb-4 first:mt-0">
                        {para.replace(/\*\*/g, '')}
                      </h3>
                    );
                  }
                  return (
                    <p key={i} className="text-gray-700 leading-relaxed text-[16px] mb-6">
                      {para}
                    </p>
                  );
                })}

                {/* Call to action inside article */}
                <div className="mt-10 p-6 bg-gradient-to-br from-red-50 to-orange-50 rounded-2xl border border-red-100">
                  <h4 className="font-bold text-gray-900 mb-2">💭 Apa Pendapatmu?</h4>
                  <p className="text-gray-600 text-sm mb-3">
                    Topik ini penting untuk didiskusikan lebih lanjut. Bagikan perspektifmu di kolom komentar!
                  </p>
                  <button
                    className="px-4 py-2 bg-red-600 text-white text-sm font-semibold rounded-xl hover:bg-red-700 transition-colors"
                    onClick={() => document.getElementById('comments')?.scrollIntoView({ behavior: 'smooth' })}
                  >
                    Tulis Komentar →
                  </button>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-3 mb-10 flex-wrap">
              <button
                onClick={() => setLiked(!liked)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm transition-all ${
                  liked
                    ? 'bg-red-600 text-white shadow-lg shadow-red-200'
                    : 'bg-white border border-gray-200 text-gray-600 hover:border-red-300 hover:text-red-600'
                }`}
              >
                <Heart className={`w-4 h-4 ${liked ? 'fill-current' : ''}`} />
                {liked ? 'Disukai' : 'Suka'} ({liked ? article.views + 1 : article.views})
              </button>
              <button
                onClick={() => setBookmarked(!bookmarked)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm transition-all ${
                  bookmarked
                    ? 'bg-blue-600 text-white'
                    : 'bg-white border border-gray-200 text-gray-600 hover:border-blue-300 hover:text-blue-600'
                }`}
              >
                <Bookmark className={`w-4 h-4 ${bookmarked ? 'fill-current' : ''}`} />
                {bookmarked ? 'Tersimpan' : 'Simpan'}
              </button>
              <button className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm bg-white border border-gray-200 text-gray-600 hover:border-green-300 hover:text-green-600 transition-all">
                <Share2 className="w-4 h-4" />
                Bagikan
              </button>

              <div className="flex items-center gap-2 ml-auto flex-wrap">
                <Tag className="w-4 h-4 text-gray-400" />
                {article.tags.map((tag) => (
                  <span key={tag} className="text-xs px-2.5 py-1 bg-gray-100 text-gray-500 rounded-full">
                    #{tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Comments Section */}
            <div id="comments" className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-100 shadow-sm">
              <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                <MessageCircle className="w-5 h-5 text-red-500" />
                Diskusi ({sampleComments.length + article.comments})
              </h3>

              {/* Comment input */}
              <div className="mb-8">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center text-lg flex-shrink-0">
                    👤
                  </div>
                  <div className="flex-1">
                    <textarea
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                      placeholder="Tulis komentar atau pendapatmu..."
                      rows={3}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-red-300 resize-none"
                    />
                    <div className="flex justify-end mt-2">
                      <button
                        onClick={() => setComment('')}
                        disabled={!comment.trim()}
                        className="px-5 py-2 bg-red-600 text-white text-sm font-semibold rounded-xl hover:bg-red-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        Kirim Komentar
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Comment List */}
              <div className="space-y-6">
                {sampleComments.map((c) => (
                  <div key={c.id} className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-lg flex-shrink-0">
                      {c.avatar}
                    </div>
                    <div className="flex-1">
                      <div className="bg-gray-50 rounded-xl p-4">
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-semibold text-gray-900 text-sm">{c.author}</span>
                          <span className="text-xs text-gray-400">{c.date}</span>
                        </div>
                        <p className="text-gray-700 text-sm leading-relaxed">{c.text}</p>
                      </div>
                      <div className="flex items-center gap-4 mt-2 ml-2">
                        <button
                          onClick={() => toggleCommentLike(c.id)}
                          className={`flex items-center gap-1 text-xs font-semibold transition-colors ${
                            likedComments.has(c.id) ? 'text-red-500' : 'text-gray-400 hover:text-red-500'
                          }`}
                        >
                          <Heart className={`w-3.5 h-3.5 ${likedComments.has(c.id) ? 'fill-current' : ''}`} />
                          {c.likes + (likedComments.has(c.id) ? 1 : 0)}
                        </button>
                        <button className="text-xs font-semibold text-gray-400 hover:text-blue-500 transition-colors">
                          Balas
                        </button>
                        <button className="text-xs font-semibold text-gray-400 hover:text-gray-600 transition-colors">
                          Laporkan
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </article>

          {/* Sidebar */}
          <aside className="lg:w-72 flex-shrink-0">
            <div className="sidebar-sticky space-y-6">
              {/* Progress bar */}
              <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
                <h4 className="font-bold text-gray-900 text-sm mb-3">Progres Membaca</h4>
                <div className="w-full bg-gray-100 rounded-full h-2 mb-2">
                  <div className="bg-gradient-to-r from-red-500 to-orange-400 h-2 rounded-full" style={{ width: '65%' }}></div>
                </div>
                <p className="text-xs text-gray-400">Estimasi tersisa: ~{article.readTime}</p>
              </div>

              {/* Author card */}
              <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
                <h4 className="font-bold text-gray-900 text-sm mb-4">Tentang Penulis</h4>
                <div className="flex flex-col items-center text-center">
                  <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center text-3xl mb-3">
                    {article.author.avatar}
                  </div>
                  <h5 className="font-bold text-gray-900">{article.author.name}</h5>
                  <p className="text-sm text-gray-500 mb-3">{article.author.role}</p>
                  <p className="text-xs text-gray-400 leading-relaxed mb-4">
                    Kontributor tetap Nusantara Insight dengan fokus pada {cat?.label}.
                  </p>
                  <button className="w-full py-2 bg-red-50 text-red-600 text-sm font-semibold rounded-xl hover:bg-red-100 transition-colors">
                    Lihat Semua Artikel
                  </button>
                </div>
              </div>

              {/* Related articles */}
              {related.length > 0 && (
                <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
                  <h4 className="font-bold text-gray-900 text-sm mb-4">Artikel Terkait</h4>
                  <div className="space-y-1">
                    {related.map((a) => (
                      <ArticleCard key={a.id} article={a} onRead={onRead} variant="compact" />
                    ))}
                  </div>
                </div>
              )}
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
