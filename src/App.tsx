import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ArticleList from './components/ArticleList';
import ArticleDetail from './components/ArticleDetail';
import Forum from './components/Forum';
import Newsletter from './components/Newsletter';
import Dashboard from './components/Dashboard';
import Footer from './components/Footer';

export default function App() {
  const [currentPage, setCurrentPage] = useState<string>('home');
  const [activeCategory, setActiveCategory] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedArticleId, setSelectedArticleId] = useState<number>(0);

  // Reset search when category changes
  useEffect(() => {
    if (activeCategory) setSearchQuery('');
  }, [activeCategory]);

  const handleReadArticle = (id: number) => {
    if (id === -1) return; // placeholder click
    setSelectedArticleId(id);
    setCurrentPage('article');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBack = () => {
    setCurrentPage('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#f8f7f4]">
      <Navbar
        activeCategory={activeCategory}
        setActiveCategory={setActiveCategory}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
      />

      <main>
        {/* Home Page */}
        {currentPage === 'home' && (
          <>
            <Hero
              setCurrentPage={setCurrentPage}
              setSelectedArticleId={handleReadArticle}
            />
            <ArticleList
              activeCategory={activeCategory}
              searchQuery={searchQuery}
              onRead={handleReadArticle}
            />
          </>
        )}

        {/* Article Detail */}
        {currentPage === 'article' && (
          <div className="pt-0">
            <ArticleDetail
              articleId={selectedArticleId}
              onBack={handleBack}
              onRead={handleReadArticle}
            />
          </div>
        )}

        {/* Forum */}
        {currentPage === 'forum' && <Forum />}

        {/* Newsletter */}
        {currentPage === 'newsletter' && <Newsletter />}

        {/* Dashboard */}
        {currentPage === 'dashboard' && <Dashboard />}

        {/* Generic placeholder pages */}
        {['about', 'contribute', 'privacy'].includes(currentPage) && (
          <div className="min-h-screen pt-32 flex items-start justify-center">
            <div className="max-w-lg text-center px-4">
              <div className="text-6xl mb-4">
                {currentPage === 'about' ? '🏛️' : currentPage === 'contribute' ? '✍️' : '🔒'}
              </div>
              <h2 className="text-3xl font-extrabold text-gray-900 mb-3">
                {currentPage === 'about'
                  ? 'Tentang Nusantara Insight'
                  : currentPage === 'contribute'
                  ? 'Bergabung Menulis'
                  : 'Kebijakan Privasi'}
              </h2>
              <p className="text-gray-500 mb-6 leading-relaxed">
                {currentPage === 'about'
                  ? 'Nusantara Insight adalah platform digital yang berdedikasi untuk menyebarkan pengetahuan dan inspirasi bagi generasi muda Indonesia.'
                  : currentPage === 'contribute'
                  ? 'Bergabunglah dengan komunitas penulis kami dan bantu sebarkan wawasan untuk Indonesia yang lebih cerdas.'
                  : 'Kami berkomitmen untuk melindungi data dan privasi pengguna sesuai dengan regulasi yang berlaku di Indonesia.'}
              </p>
              <button
                onClick={() => setCurrentPage('home')}
                className="px-6 py-3 bg-red-600 text-white font-semibold rounded-xl hover:bg-red-700 transition-colors"
              >
                ← Kembali ke Beranda
              </button>
            </div>
          </div>
        )}
      </main>

      {/* Footer - shown on all pages except article detail */}
      {currentPage !== 'article' && (
        <Footer
          setCurrentPage={setCurrentPage}
          setActiveCategory={setActiveCategory}
        />
      )}
    </div>
  );
}
