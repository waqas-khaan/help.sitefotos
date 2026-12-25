import React, { useMemo, useState } from 'react';
import { ArrowUpRight, Image as ImageIcon, Search, ZoomIn } from 'lucide-react';

export default function ScreenshotGalleryView({ kbData, onOpenArticle, onOpenLightbox }) {
  const [selectedModule, setSelectedModule] = useState('all');
  const [query, setQuery] = useState('');
  const [visibleLimit, setVisibleLimit] = useState(24);

  const moduleAccentMap = useMemo(() => {
    const map = {};
    for (const m of kbData.modules) map[m.slug] = m.accent;
    return map;
  }, [kbData]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return kbData.allImages.filter((img) => {
      if (selectedModule !== 'all' && img.moduleSlug !== selectedModule) return false;
      if (!q) return true;
      return (
        img.alt.toLowerCase().includes(q) ||
        img.articleTitle.toLowerCase().includes(q) ||
        img.moduleName.toLowerCase().includes(q)
      );
    });
  }, [kbData, selectedModule, query]);

  const shown = filtered.slice(0, visibleLimit);

  return (
    <div className="page-container">
      <div className="section-header-row" style={{ marginTop: 0 }}>
        <div>
          <h1 className="hero-title" style={{ fontSize: '1.8rem', marginBottom: 4 }}>
            Sitefotos UI Screenshot Explorer
          </h1>
          <div className="section-sub">
            Inspect all {kbData.stats.screenshotCount} annotated backoffice &amp; mobile app UI
            captures from the documentation — click any capture for full-screen zoom carousel.
          </div>
        </div>
        <span className="mod-badge mod-accent-orange">
          <ImageIcon size={13} />
          {filtered.length} screenshot{filtered.length === 1 ? '' : 's'}
        </span>
      </div>

      <div className="filter-toolbar">
        <div className="filter-pills">
          <button
            type="button"
            className={`filter-pill ${selectedModule === 'all' ? 'active' : ''}`}
            onClick={() => {
              setSelectedModule('all');
              setVisibleLimit(24);
            }}
          >
            All ({kbData.stats.screenshotCount})
          </button>
          {kbData.modules.map((m) => (
            <button
              key={m.slug}
              type="button"
              className={`filter-pill ${selectedModule === m.slug ? 'active' : ''}`}
              onClick={() => {
                setSelectedModule(m.slug);
                setVisibleLimit(24);
              }}
            >
              {m.name} ({m.screenshotCount})
            </button>
          ))}
        </div>

        <div className="sidebar-filter-box">
          <Search size={15} className="sidebar-filter-icon" />
          <input
            type="text"
            className="inline-search-input"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setVisibleLimit(24);
            }}
            placeholder="Search captions or screens..."
          />
        </div>
      </div>

      {shown.length === 0 ? (
        <div
          style={{
            background: 'var(--bg-surface)',
            border: '1px solid var(--border-subtle)',
            borderRadius: 16,
            padding: 36,
            textAlign: 'center',
            color: 'var(--text-muted)',
          }}
        >
          No screenshots match &ldquo;{query}&rdquo;.
        </div>
      ) : (
        <div className="gallery-grid">
          {shown.map((img, idx) => (
            <div key={img.id} className="gallery-card">
              <div className="gallery-thumb" onClick={() => onOpenLightbox(filtered, idx)}>
                <img src={img.src} alt={img.alt} loading="lazy" />
                <span className="doc-figure-zoom-badge">
                  <ZoomIn size={12} />
                  Zoom
                </span>
              </div>
              <div className="gallery-body">
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span className={`mod-badge mod-accent-${moduleAccentMap[img.moduleSlug] || 'blue'}`}>
                    {img.moduleName}
                  </span>
                  <span style={{ fontSize: '0.73rem', color: 'var(--text-muted)' }}>
                    Guide #{img.articleNumber}
                  </span>
                </div>
                <div className="gallery-alt" title={img.alt}>
                  {img.alt}
                </div>
                <div className="gallery-footer">
                  <button
                    type="button"
                    style={{
                      border: 'none',
                      background: 'transparent',
                      padding: 0,
                      color: 'var(--text-muted)',
                      fontSize: '0.76rem',
                      fontWeight: 600,
                      textAlign: 'left',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap',
                      flex: 1,
                    }}
                    onClick={() => onOpenArticle(img.articleId)}
                    title={img.articleTitle}
                  >
                    {img.articleTitle}
                  </button>
                  <button
                    type="button"
                    className="mini-tool-btn"
                    onClick={() => onOpenArticle(img.articleId)}
                  >
                    <ArrowUpRight size={13} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {visibleLimit < filtered.length && (
        <div className="load-more-row">
          <button
            type="button"
            className="primary-btn"
            onClick={() => setVisibleLimit((v) => v + 24)}
          >
            Load More Screenshots ({filtered.length - visibleLimit} remaining)
          </button>
        </div>
      )}
    </div>
  );
}
