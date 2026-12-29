import React, { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  ChevronDown,
  ChevronRight,
  Compass,
  GitBranch,
  Image as ImageIcon,
  Layers,
  Menu,
  Moon,
  Search,
  Sun,
  X,
} from 'lucide-react';
import kbData from './data/kbData.json';
import HomeDashboard from './components/HomeDashboard.jsx';
import ArticleView from './components/ArticleView.jsx';
import VisualAtlasView from './components/VisualAtlasView.jsx';
import ScreenshotGalleryView from './components/ScreenshotGalleryView.jsx';
import SearchModal from './components/SearchModal.jsx';
import LightboxModal from './components/LightboxModal.jsx';

function parseHashRoute(articlesById, defaultArticleId) {
  const hash = window.location.hash || '#home';
  if (hash === '#atlas') return { view: 'atlas', articleId: defaultArticleId };
  if (hash === '#screenshots') return { view: 'screenshots', articleId: defaultArticleId };
  if (hash.startsWith('#guide/')) {
    const id = decodeURIComponent(hash.slice('#guide/'.length));
    if (articlesById[id]) {
      return { view: 'guide', articleId: id };
    }
  }
  return { view: 'home', articleId: defaultArticleId };
}

export default function App() {
  const articlesById = useMemo(() => {
    const map = {};
    for (const a of kbData.articles) map[a.id] = a;
    return map;
  }, []);

  const modulesBySlug = useMemo(() => {
    const map = {};
    for (const m of kbData.modules) map[m.slug] = m;
    return map;
  }, []);

  const defaultArticleId = kbData.articles[0]?.id || '';

  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem('sf-docs-theme');
      if (saved === 'dark' || saved === 'light') return saved;
    } catch {
      // ignore storage errors
    }
    return 'light';
  });

  const initialRoute = useMemo(
    () => parseHashRoute(articlesById, defaultArticleId),
    [articlesById, defaultArticleId]
  );

  const [view, setView] = useState(initialRoute.view); // 'home' | 'guide' | 'atlas' | 'screenshots'
  const [activeArticleId, setActiveArticleId] = useState(initialRoute.articleId);
  const [sidebarFilter, setSidebarFilter] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [expandedModules, setExpandedModules] = useState(() => {
    const activeMod = articlesById[initialRoute.articleId]?.moduleSlug || kbData.modules[0]?.slug;
    const init = {};
    for (const m of kbData.modules) {
      init[m.slug] = m.slug === activeMod;
    }
    return init;
  });

  const [searchOpen, setSearchOpen] = useState(false);
  const [lightboxState, setLightboxState] = useState({ items: null, index: 0 });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('sf-docs-theme', theme);
    } catch {
      // ignore
    }
  }, [theme]);

  useEffect(() => {
    const onHashChange = () => {
      const next = parseHashRoute(articlesById, defaultArticleId);
      setView(next.view);
      if (next.articleId) {
        setActiveArticleId(next.articleId);
        const modSlug = articlesById[next.articleId]?.moduleSlug;
        if (modSlug) {
          setExpandedModules((prev) => ({ ...prev, [modSlug]: true }));
        }
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, [articlesById, defaultArticleId]);

  useEffect(() => {
    const onGlobalKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onGlobalKey);
    return () => window.removeEventListener('keydown', onGlobalKey);
  }, []);

  const navigateView = (nextView) => {
    setView(nextView);
    setMobileMenuOpen(false);
    if (nextView === 'home') window.location.hash = '#home';
    else if (nextView === 'atlas') window.location.hash = '#atlas';
    else if (nextView === 'screenshots') window.location.hash = '#screenshots';
    else if (nextView === 'guide' && activeArticleId) {
      window.location.hash = `#guide/${encodeURIComponent(activeArticleId)}`;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openArticle = (articleId) => {
    const art = articlesById[articleId];
    if (!art) return;
    setActiveArticleId(articleId);
    setView('guide');
    setMobileMenuOpen(false);
    setExpandedModules((prev) => ({ ...prev, [art.moduleSlug]: true }));
    window.location.hash = `#guide/${encodeURIComponent(articleId)}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openLightbox = (items, index = 0) => {
    if (!items || !items.length) return;
    setLightboxState({ items, index });
  };

  const activeArticle = articlesById[activeArticleId] || kbData.articles[0];
  const activeIndex = kbData.articles.findIndex((a) => a.id === activeArticle?.id);
  const prevArticle = activeIndex > 0 ? kbData.articles[activeIndex - 1] : null;
  const nextArticle =
    activeIndex >= 0 && activeIndex < kbData.articles.length - 1
      ? kbData.articles[activeIndex + 1]
      : null;

  const filteredModules = useMemo(() => {
    const q = sidebarFilter.trim().toLowerCase();
    if (!q) return kbData.modules;
    return kbData.modules
      .map((mod) => ({
        ...mod,
        articles: mod.articles.filter(
          (a) =>
            a.title.toLowerCase().includes(q) ||
            String(a.number).includes(q) ||
            mod.name.toLowerCase().includes(q)
        ),
      }))
      .filter((mod) => mod.articles.length > 0);
  }, [sidebarFilter]);

  return (
    <div className="app-shell">
      <header className="top-header">
        <div className="top-header-inner">
          <div className="header-left">
            {view === 'guide' && (
              <button
                type="button"
                className="mobile-menu-btn"
                onClick={() => setMobileMenuOpen((v) => !v)}
                aria-label="Toggle module navigation"
              >
                {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
              </button>
            )}

            <button
              type="button"
              className="brand-btn"
              onClick={() => navigateView('home')}
            >
              <span className="brand-logo">
                <Layers size={18} />
              </span>
              <span className="brand-title-group">
                <span className="brand-title">Sitefotos Visual Docs</span>
                <span className="brand-sub">
                  {kbData.stats.articleCount} Urdglish Guides • {kbData.stats.diagramCount} Diagrams
                </span>
              </span>
            </button>
          </div>

          <nav className="header-nav" aria-label="Primary sections">
            <button
              type="button"
              className={`nav-tab ${view === 'home' ? 'active' : ''}`}
              onClick={() => navigateView('home')}
            >
              <Compass size={15} />
              <span className="nav-label">Overview</span>
            </button>
            <button
              type="button"
              className={`nav-tab ${view === 'guide' ? 'active' : ''}`}
              onClick={() => navigateView('guide')}
            >
              <BookOpen size={15} />
              <span className="nav-label">Guides</span>
              <span className="nav-count">{kbData.stats.articleCount}</span>
            </button>
            <button
              type="button"
              className={`nav-tab ${view === 'atlas' ? 'active' : ''}`}
              onClick={() => navigateView('atlas')}
            >
              <GitBranch size={15} />
              <span className="nav-label">Flowcharts</span>
              <span className="nav-count">{kbData.stats.diagramCount}</span>
            </button>
            <button
              type="button"
              className={`nav-tab ${view === 'screenshots' ? 'active' : ''}`}
              onClick={() => navigateView('screenshots')}
            >
              <ImageIcon size={15} />
              <span className="nav-label">Screenshots</span>
              <span className="nav-count">{kbData.stats.screenshotCount}</span>
            </button>
          </nav>

          <div className="header-right">
            <button
              type="button"
              className="search-trigger"
              onClick={() => setSearchOpen(true)}
              aria-label="Search documentation"
            >
              <span className="search-trigger-left">
                <Search size={15} />
                <span className="search-trigger-label">Search docs &amp; visuals...</span>
              </span>
              <span className="kbd-chip">⌘K</span>
            </button>

            <button
              type="button"
              className="icon-btn"
              onClick={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
              title={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
              aria-label="Toggle color theme"
            >
              {theme === 'light' ? <Moon size={17} /> : <Sun size={17} />}
            </button>
          </div>
        </div>
      </header>

      {view === 'home' && (
        <HomeDashboard
          kbData={kbData}
          onOpenArticle={openArticle}
          onNavigateView={navigateView}
          onOpenSearch={() => setSearchOpen(true)}
        />
      )}

      {view === 'atlas' && (
        <VisualAtlasView kbData={kbData} theme={theme} onOpenArticle={openArticle} />
      )}

      {view === 'screenshots' && (
        <ScreenshotGalleryView
          kbData={kbData}
          onOpenArticle={openArticle}
          onOpenLightbox={openLightbox}
        />
      )}

      {view === 'guide' && activeArticle && (
        <div className="docs-workspace">
          <aside className={`sidebar ${mobileMenuOpen ? 'open' : ''}`}>
            <div className="sidebar-filter-box">
              <Search size={14} className="sidebar-filter-icon" />
              <input
                type="text"
                className="sidebar-filter-input"
                value={sidebarFilter}
                onChange={(e) => setSidebarFilter(e.target.value)}
                placeholder={`Filter ${kbData.stats.articleCount} guide titles...`}
              />
              {sidebarFilter && (
                <button
                  type="button"
                  className="sidebar-filter-clear"
                  onClick={() => setSidebarFilter('')}
                  aria-label="Clear filter"
                >
                  <X size={13} />
                </button>
              )}
            </div>

            {filteredModules.map((mod) => {
              const isExpanded = sidebarFilter.trim().length > 0 || !!expandedModules[mod.slug];
              return (
                <div key={mod.slug} className="sidebar-module">
                  <button
                    type="button"
                    className="sidebar-module-btn"
                    onClick={() =>
                      setExpandedModules((prev) => ({
                        ...prev,
                        [mod.slug]: !prev[mod.slug],
                      }))
                    }
                  >
                    <span className="sidebar-module-left">
                      {isExpanded ? <ChevronDown size={15} /> : <ChevronRight size={15} />}
                      <span className={`sidebar-dot ${mod.accent}`} />
                      <span
                        style={{
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {mod.name}
                      </span>
                    </span>
                    <span className="sidebar-mod-count">{mod.articles.length}</span>
                  </button>

                  {isExpanded && (
                    <div className="sidebar-article-list">
                      {mod.articles.map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          className={`sidebar-article-btn ${
                            item.id === activeArticle.id ? 'active' : ''
                          }`}
                          onClick={() => openArticle(item.id)}
                        >
                          <span className="sidebar-article-num">{item.number}.</span>
                          <span className="sidebar-article-title">{item.title}</span>
                          {item.screenshotCount > 0 && (
                            <span className="sidebar-mini-badges" title={`${item.screenshotCount} screenshots`}>
                              <ImageIcon size={11} />
                              {item.screenshotCount}
                            </span>
                          )}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </aside>

          <main className="main-pane">
            <ArticleView
              article={activeArticle}
              moduleMeta={modulesBySlug[activeArticle.moduleSlug]}
              prevArticle={prevArticle}
              nextArticle={nextArticle}
              urlSlugToArticleId={kbData.urlSlugToArticleId}
              theme={theme}
              onSelectArticle={openArticle}
              onOpenLightbox={openLightbox}
              onOpenModuleOverview={() => navigateView('home')}
            />
          </main>
        </div>
      )}

      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        kbData={kbData}
        onOpenArticle={openArticle}
        onOpenLightbox={openLightbox}
      />

      <LightboxModal
        items={lightboxState.items}
        index={lightboxState.index}
        onClose={() => setLightboxState({ items: null, index: 0 })}
        onChangeIndex={(nextIdx) => setLightboxState((prev) => ({ ...prev, index: nextIdx }))}
        onOpenArticle={openArticle}
      />
    </div>
  );
}
