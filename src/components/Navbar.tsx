import { useState, useEffect } from 'react';
import { Menu, X, Search, Bell, User, ChevronDown, BookOpen } from 'lucide-react';
import { categories } from '../data/articles';

interface NavbarProps {
  activeCategory: string;
  setActiveCategory: (cat: string) => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  currentPage: string;
  setCurrentPage: (page: string) => void;
}

export default function Navbar({
  activeCategory,
  setActiveCategory,
  searchQuery,
  setSearchQuery,
  currentPage,
  setCurrentPage,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleCategoryClick = (catId: string) => {
    setActiveCategory(catId);
    setCurrentPage('home');
    setMobileOpen(false);
    setDropdownOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLogoClick = () => {
    setActiveCategory('');
    setCurrentPage('home');
    setSearchQuery('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'nav-blur bg-white/90 shadow-lg border-b border-gray-100'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <button
            onClick={handleLogoClick}
            className="flex items-center gap-2 group"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-red-600 to-orange-500 flex items-center justify-center shadow-md group-hover:shadow-lg transition-shadow">
              <BookOpen className="w-5 h-5 text-white" />
            </div>
            <div className="flex flex-col leading-none">
              <span
                className={`font-extrabold text-lg tracking-tight transition-colors ${
                  scrolled ? 'text-gray-900' : 'text-white'
                }`}
              >
                Nusantara
              </span>
              <span
                className={`font-light text-xs tracking-widest uppercase transition-colors ${
                  scrolled ? 'text-red-600' : 'text-orange-300'
                }`}
              >
                Insight
              </span>
            </div>
          </button>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            <button
              onClick={handleLogoClick}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                currentPage === 'home' && !activeCategory
                  ? scrolled
                    ? 'bg-red-50 text-red-600'
                    : 'bg-white/20 text-white'
                  : scrolled
                  ? 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                  : 'text-white/80 hover:text-white hover:bg-white/10'
              }`}
            >
              Beranda
            </button>

            {/* Kategori dropdown */}
            <div className="relative">
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className={`flex items-center gap-1 px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                  activeCategory
                    ? scrolled
                      ? 'bg-red-50 text-red-600'
                      : 'bg-white/20 text-white'
                    : scrolled
                    ? 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                    : 'text-white/80 hover:text-white hover:bg-white/10'
                }`}
              >
                Kategori
                <ChevronDown className={`w-4 h-4 transition-transform ${dropdownOpen ? 'rotate-180' : ''}`} />
              </button>
              {dropdownOpen && (
                <div className="dropdown-menu absolute top-full left-0 mt-2 w-56 bg-white rounded-2xl shadow-xl border border-gray-100 py-2 overflow-hidden">
                  {categories.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => handleCategoryClick(cat.id)}
                      className={`w-full flex items-center gap-3 px-4 py-3 text-sm hover:bg-gray-50 transition-colors ${
                        activeCategory === cat.id ? 'bg-red-50 text-red-600 font-semibold' : 'text-gray-700'
                      }`}
                    >
                      <span className="text-base">{cat.icon}</span>
                      <span>{cat.label}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              onClick={() => setCurrentPage('forum')}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                currentPage === 'forum'
                  ? scrolled
                    ? 'bg-red-50 text-red-600'
                    : 'bg-white/20 text-white'
                  : scrolled
                  ? 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                  : 'text-white/80 hover:text-white hover:bg-white/10'
              }`}
            >
              Forum
            </button>

            <button
              onClick={() => setCurrentPage('newsletter')}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                currentPage === 'newsletter'
                  ? scrolled
                    ? 'bg-red-50 text-red-600'
                    : 'bg-white/20 text-white'
                  : scrolled
                  ? 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                  : 'text-white/80 hover:text-white hover:bg-white/10'
              }`}
            >
              Newsletter
            </button>
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            {/* Search */}
            <div className={`relative transition-all duration-300 ${searchOpen ? 'w-48 lg:w-64' : 'w-9'}`}>
              {searchOpen ? (
                <input
                  type="text"
                  autoFocus
                  placeholder="Cari artikel..."
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setCurrentPage('home');
                    setActiveCategory('');
                  }}
                  onBlur={() => { if (!searchQuery) setSearchOpen(false); }}
                  className="w-full pl-4 pr-9 py-2 rounded-xl border border-gray-200 bg-white text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-red-300"
                />
              ) : null}
              <button
                onClick={() => { setSearchOpen(!searchOpen); if (searchOpen) setSearchQuery(''); }}
                className={`${searchOpen ? 'absolute right-2 top-1/2 -translate-y-1/2' : ''} p-2 rounded-lg transition-all ${
                  scrolled || searchOpen
                    ? 'text-gray-600 hover:bg-gray-100'
                    : 'text-white hover:bg-white/10'
                }`}
              >
                {searchOpen ? <X className="w-4 h-4" /> : <Search className="w-5 h-5" />}
              </button>
            </div>

            <button
              onClick={() => setCurrentPage('dashboard')}
              className={`hidden sm:flex p-2 rounded-lg transition-all relative ${
                scrolled ? 'text-gray-600 hover:bg-gray-100' : 'text-white hover:bg-white/10'
              }`}
            >
              <Bell className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>

            <button
              onClick={() => setCurrentPage('dashboard')}
              className={`hidden sm:flex items-center gap-2 px-3 py-2 rounded-xl transition-all text-sm font-semibold ${
                scrolled
                  ? 'bg-red-600 text-white hover:bg-red-700'
                  : 'bg-white text-red-600 hover:bg-white/90'
              }`}
            >
              <User className="w-4 h-4" />
              <span>Masuk</span>
            </button>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className={`lg:hidden p-2 rounded-lg transition-all ${
                scrolled ? 'text-gray-600 hover:bg-gray-100' : 'text-white hover:bg-white/10'
              }`}
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 shadow-xl">
          <div className="px-4 py-4 space-y-1">
            <button
              onClick={handleLogoClick}
              className="w-full text-left px-4 py-3 rounded-xl text-sm font-semibold text-gray-700 hover:bg-gray-50"
            >
              🏠 Beranda
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => handleCategoryClick(cat.id)}
                className={`w-full text-left px-4 py-3 rounded-xl text-sm font-semibold transition-colors ${
                  activeCategory === cat.id
                    ? 'bg-red-50 text-red-600'
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                {cat.icon} {cat.label}
              </button>
            ))}
            <button
              onClick={() => { setCurrentPage('forum'); setMobileOpen(false); }}
              className="w-full text-left px-4 py-3 rounded-xl text-sm font-semibold text-gray-700 hover:bg-gray-50"
            >
              💬 Forum Diskusi
            </button>
            <button
              onClick={() => { setCurrentPage('newsletter'); setMobileOpen(false); }}
              className="w-full text-left px-4 py-3 rounded-xl text-sm font-semibold text-gray-700 hover:bg-gray-50"
            >
              📬 Newsletter
            </button>
            <div className="pt-2 border-t border-gray-100">
              <input
                type="text"
                placeholder="Cari artikel..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setCurrentPage('home');
                  setActiveCategory('');
                }}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-red-300"
              />
            </div>
          </div>
        </div>
      )}

      {/* Backdrop */}
      {dropdownOpen && (
        <div
          className="fixed inset-0 z-[-1]"
          onClick={() => setDropdownOpen(false)}
        />
      )}
    </nav>
  );
}
