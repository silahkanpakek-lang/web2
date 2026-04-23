import { useState, useEffect } from 'react';
import { ArrowRight, TrendingUp, Users, BookOpen, Star } from 'lucide-react';
import { articles, stats } from '../data/articles';

interface HeroProps {
  setCurrentPage: (page: string) => void;
  setSelectedArticleId: (id: number) => void;
}

export default function Hero({ setCurrentPage, setSelectedArticleId }: HeroProps) {
  const featuredArticles = articles.filter((a) => a.featured);
  const [current, setCurrent] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsAnimating(true);
      setTimeout(() => {
        setCurrent((prev) => (prev + 1) % featuredArticles.length);
        setIsAnimating(false);
      }, 300);
    }, 6000);
    return () => clearInterval(interval);
  }, [featuredArticles.length]);

  const article = featuredArticles[current];

  const handleReadArticle = (id: number) => {
    setSelectedArticleId(id);
    setCurrentPage('article');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const categoryColors: Record<string, string> = {
    edukasi: 'bg-emerald-400/20 text-emerald-200 border border-emerald-400/30',
    teknologi: 'bg-blue-400/20 text-blue-200 border border-blue-400/30',
    budaya: 'bg-amber-400/20 text-amber-200 border border-amber-400/30',
    opini: 'bg-purple-400/20 text-purple-200 border border-purple-400/30',
    forum: 'bg-rose-400/20 text-rose-200 border border-rose-400/30',
  };

  const categoryLabels: Record<string, string> = {
    edukasi: '📚 Artikel Edukasi',
    teknologi: '🚀 Teknologi & Inovasi',
    budaya: '🏛️ Budaya Lokal',
    opini: '💡 Opini & Analisis',
    forum: '💬 Forum',
  };

  return (
    <section className="relative min-h-screen overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="/images/hero-bg.jpg"
          alt="Hero Background"
          className="w-full h-full object-cover transition-opacity duration-700"
          style={{ opacity: 0.35 }}
        />
        <div className="absolute inset-0 hero-gradient opacity-90" />
        {/* Batik pattern overlay */}
        <div className="absolute inset-0 bg-batik opacity-20" />
        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-[#f8f7f4] to-transparent" />
      </div>

      {/* Decorative circles */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-red-500/10 rounded-full blur-3xl animate-pulse-slow" />
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse-slow" />

      {/* Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 lg:pt-36 pb-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column */}
          <div className="space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 backdrop-blur-sm">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
              <span className="text-white/90 text-sm font-medium">Platform Digital Generasi Indonesia</span>
            </div>

            {/* Headline */}
            <div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight">
                Wawasan{' '}
                <span className="relative inline-block">
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-300 to-red-400">
                    Nusantara
                  </span>
                  <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-orange-300 to-red-400 rounded-full opacity-60"></span>
                </span>{' '}
                untuk Generasi{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-cyan-300">
                  Masa Depan
                </span>
              </h1>
              <p className="mt-6 text-lg text-white/75 leading-relaxed max-w-lg">
                Eksplorasi pengetahuan lintas bidang—teknologi, budaya, pendidikan, dan pengembangan diri—dalam satu platform yang dirancang untuk generasi muda Indonesia.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => { setCurrentPage('home'); window.scrollTo({ top: 600, behavior: 'smooth' }); }}
                className="flex items-center gap-2 px-6 py-3.5 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-xl shadow-lg shadow-red-900/30 hover:shadow-red-900/50 transition-all duration-200 hover:translate-y-[-1px]"
              >
                Jelajahi Artikel
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => setCurrentPage('newsletter')}
                className="flex items-center gap-2 px-6 py-3.5 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-xl border border-white/20 backdrop-blur-sm transition-all duration-200"
              >
                <Star className="w-4 h-4 text-yellow-300" />
                Daftar Newsletter
              </button>
            </div>

            {/* Stats Row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="text-2xl font-extrabold text-white">{stat.value}</div>
                  <div className="text-xs text-white/60 mt-0.5">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - Featured Article Card */}
          <div className={`transition-all duration-300 ${isAnimating ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'}`}>
            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl overflow-hidden shadow-2xl">
              {/* Article Image */}
              <div className="relative h-52 overflow-hidden">
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute top-4 left-4">
                  <span className={`category-pill ${categoryColors[article.category]}`}>
                    {categoryLabels[article.category]}
                  </span>
                </div>
                <div className="absolute bottom-4 left-4 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-orange-400 rounded-full"></span>
                  <span className="text-white/80 text-xs">Artikel Unggulan</span>
                </div>
              </div>

              {/* Article Content */}
              <div className="p-6">
                <h3 className="text-white font-bold text-lg leading-snug line-clamp-2 mb-3">
                  {article.title}
                </h3>
                <p className="text-white/60 text-sm leading-relaxed line-clamp-2 mb-4">
                  {article.excerpt}
                </p>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-base">
                      {article.author.avatar}
                    </div>
                    <div>
                      <p className="text-white text-xs font-semibold">{article.author.name}</p>
                      <p className="text-white/50 text-xs">{article.date} · {article.readTime}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => handleReadArticle(article.id)}
                    className="flex items-center gap-1 px-4 py-2 bg-white/20 hover:bg-white/30 text-white text-sm font-semibold rounded-xl transition-all"
                  >
                    Baca
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Indicators */}
                <div className="flex items-center justify-center gap-2 mt-4">
                  {featuredArticles.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCurrent(idx)}
                      className={`transition-all rounded-full ${
                        idx === current
                          ? 'w-6 h-1.5 bg-white'
                          : 'w-1.5 h-1.5 bg-white/40'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Quick stats floating card */}
            <div className="mt-4 grid grid-cols-3 gap-3">
              {[
                { icon: <TrendingUp className="w-4 h-4 text-green-400" />, label: 'Trending Hari Ini', value: '24 Artikel' },
                { icon: <Users className="w-4 h-4 text-blue-400" />, label: 'Online Sekarang', value: '3.2K Pembaca' },
                { icon: <BookOpen className="w-4 h-4 text-orange-400" />, label: 'Baru Diterbitkan', value: '7 Artikel' },
              ].map((item) => (
                <div key={item.label} className="bg-white/10 backdrop-blur-sm border border-white/15 rounded-2xl p-3 text-center">
                  <div className="flex justify-center mb-1">{item.icon}</div>
                  <div className="text-white font-bold text-sm">{item.value}</div>
                  <div className="text-white/50 text-xs">{item.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
