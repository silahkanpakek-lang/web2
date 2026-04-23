import { Eye, MessageCircle, Clock } from 'lucide-react';
import { Article, categories } from '../data/articles';

interface ArticleCardProps {
  article: Article;
  onRead: (id: number) => void;
  variant?: 'default' | 'compact' | 'featured';
}

export default function ArticleCard({ article, onRead, variant = 'default' }: ArticleCardProps) {
  const cat = categories.find((c) => c.id === article.category);

  const formatViews = (n: number) => {
    if (n >= 1000) return `${(n / 1000).toFixed(1)}K`;
    return n.toString();
  };

  if (variant === 'compact') {
    return (
      <button
        onClick={() => onRead(article.id)}
        className="w-full flex items-start gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors text-left group"
      >
        <div className="w-16 h-16 rounded-xl overflow-hidden flex-shrink-0">
          <img
            src={article.image}
            alt={article.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
        <div className="flex-1 min-w-0">
          <span
            className="inline-block text-xs font-semibold px-2 py-0.5 rounded-full mb-1"
            style={{ backgroundColor: `${cat?.accent}15`, color: cat?.accent }}
          >
            {cat?.icon} {cat?.label}
          </span>
          <h4 className="text-sm font-semibold text-gray-800 line-clamp-2 group-hover:text-red-600 transition-colors leading-snug">
            {article.title}
          </h4>
          <p className="text-xs text-gray-400 mt-1">{article.readTime} baca</p>
        </div>
      </button>
    );
  }

  if (variant === 'featured') {
    return (
      <div
        className="relative rounded-3xl overflow-hidden cursor-pointer group card-hover"
        onClick={() => onRead(article.id)}
        style={{ minHeight: 400 }}
      >
        {/* Background image */}
        <div className="absolute inset-0 article-card-image">
          <img
            src={article.image}
            alt={article.title}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />

        {/* Content */}
        <div className="absolute bottom-0 left-0 right-0 p-6">
          <div className="flex items-center gap-2 mb-3">
            <span
              className="category-pill text-xs"
              style={{ backgroundColor: `${cat?.accent}25`, color: cat?.accent, borderColor: `${cat?.accent}40`, border: '1px solid' }}
            >
              {cat?.icon} {cat?.label}
            </span>
          </div>
          <h3 className="text-white font-bold text-xl leading-snug mb-2 line-clamp-2">
            {article.title}
          </h3>
          <p className="text-white/70 text-sm leading-relaxed line-clamp-2 mb-4">
            {article.excerpt}
          </p>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center text-sm">
                {article.author.avatar}
              </div>
              <span className="text-white/80 text-xs font-medium">{article.author.name}</span>
            </div>
            <div className="flex items-center gap-1 text-white/60 text-xs">
              <Eye className="w-3.5 h-3.5" />
              <span>{formatViews(article.views)}</span>
            </div>
          </div>
        </div>

        {/* Hover overlay */}
        <div className="absolute inset-0 bg-red-900/20 opacity-0 group-hover:opacity-100 transition-opacity" />
      </div>
    );
  }

  // Default card
  return (
    <div
      className="bg-white rounded-2xl overflow-hidden card-hover cursor-pointer group border border-gray-100"
      onClick={() => onRead(article.id)}
    >
      {/* Image */}
      <div className="article-card-image relative h-48">
        <img
          src={article.image}
          alt={article.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
        <div className="absolute top-3 left-3">
          <span
            className="category-pill text-xs"
            style={{ backgroundColor: `${cat?.accent}ee`, color: 'white' }}
          >
            {cat?.icon} {cat?.label}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-3">
          {article.tags.slice(0, 2).map((tag) => (
            <span key={tag} className="text-xs px-2 py-0.5 bg-gray-100 text-gray-500 rounded-full">
              #{tag}
            </span>
          ))}
        </div>

        {/* Title */}
        <h3 className="font-bold text-gray-900 text-base leading-snug mb-2 line-clamp-2 group-hover:text-red-600 transition-colors">
          {article.title}
        </h3>

        {/* Excerpt */}
        <p className="text-gray-500 text-sm leading-relaxed line-clamp-3 mb-4">
          {article.excerpt}
        </p>

        {/* Footer */}
        <div className="flex items-center justify-between pt-3 border-t border-gray-100">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-sm">
              {article.author.avatar}
            </div>
            <div>
              <p className="text-xs font-semibold text-gray-800">{article.author.name}</p>
              <p className="text-xs text-gray-400">{article.date}</p>
            </div>
          </div>

          <div className="flex items-center gap-3 text-gray-400 text-xs">
            <div className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              <span>{article.readTime}</span>
            </div>
            <div className="flex items-center gap-1">
              <Eye className="w-3.5 h-3.5" />
              <span>{formatViews(article.views)}</span>
            </div>
            <div className="flex items-center gap-1">
              <MessageCircle className="w-3.5 h-3.5" />
              <span>{article.comments}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
