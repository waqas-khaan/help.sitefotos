import React, { useMemo, useState } from 'react';
import { ArrowUpRight, GitBranch, Search } from 'lucide-react';
import MermaidBlock from './MermaidBlock.jsx';

export default function VisualAtlasView({ kbData, theme, onOpenArticle }) {
  const [selectedModule, setSelectedModule] = useState('all');
  const [query, setQuery] = useState('');
  const [visibleLimit, setVisibleLimit] = useState(12);

  const moduleAccentMap = useMemo(() => {
    const map = {};
    for (const m of kbData.modules) map[m.slug] = m.accent;
    return map;
  }, [kbData]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return kbData.allDiagrams.filter((d) => {
      if (selectedModule !== 'all' && d.moduleSlug !== selectedModule) return false;
      if (!q) return true;
      return (
        d.title.toLowerCase().includes(q) ||
        d.articleTitle.toLowerCase().includes(q) ||
        d.moduleName.toLowerCase().includes(q) ||
        d.code.toLowerCase().includes(q)
      );
    });
  }, [kbData, selectedModule, query]);

  const shown = filtered.slice(0, visibleLimit);

  return (
    <div className="page-container">
      <div className="section-header-row" style={{ marginTop: 0 }}>
        <div>
          <h1 className="hero-title" style={{ fontSize: '1.8rem', marginBottom: 4 }}>
            Visual Workflow &amp; Architecture Atlas
          </h1>
          <div className="section-sub">
            Browse all {kbData.stats.diagramCount} interactive Mermaid flowcharts across the{' '}
            {kbData.stats.moduleCount} Sitefotos documentation modules — zoom, inspect source, or
            jump straight to the guide.
          </div>
        </div>
        <span className="mod-badge mod-accent-blue">
          <GitBranch size={13} />
          {filtered.length} matching flowchart{filtered.length === 1 ? '' : 's'}
        </span>
      </div>

      <div className="filter-toolbar">
        <div className="filter-pills">
          <button
            type="button"
            className={`filter-pill ${selectedModule === 'all' ? 'active' : ''}`}
            onClick={() => {
              setSelectedModule('all');
              setVisibleLimit(12);
            }}
          >
            All ({kbData.stats.diagramCount})
          </button>
          {kbData.modules
            .filter((m) => m.diagramCount > 0)
            .map((m) => (
            <button
              key={m.slug}
              type="button"
              className={`filter-pill ${selectedModule === m.slug ? 'active' : ''}`}
              onClick={() => {
                setSelectedModule(m.slug);
                setVisibleLimit(12);
              }}
            >
              {m.name} ({m.diagramCount})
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
              setVisibleLimit(12);
            }}
            placeholder="Filter flowcharts..."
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
          No flowcharts match &ldquo;{query}&rdquo;.
        </div>
      ) : (
        <div className="atlas-grid">
          {shown.map((diag) => (
            <div key={diag.id} className="atlas-card">
              <div className="atlas-card-head">
                <div style={{ minWidth: 0 }}>
                  <span className={`mod-badge mod-accent-${moduleAccentMap[diag.moduleSlug] || 'blue'}`}>
                    {diag.moduleName} • Guide #{diag.articleNumber}
                  </span>
                  <h3 style={{ margin: '6px 0 0', fontSize: '1rem', fontWeight: 700 }}>
                    {diag.articleTitle}
                  </h3>
                </div>
                <button
                  type="button"
                  className="mini-tool-btn"
                  onClick={() => onOpenArticle(diag.articleId)}
                >
                  <span>Open Guide</span>
                  <ArrowUpRight size={13} />
                </button>
              </div>
              <MermaidBlock
                code={diag.code}
                title={diag.title}
                theme={theme}
                compact
              />
            </div>
          ))}
        </div>
      )}

      {visibleLimit < filtered.length && (
        <div className="load-more-row">
          <button
            type="button"
            className="primary-btn"
            onClick={() => setVisibleLimit((v) => v + 12)}
          >
            Load More Flowcharts ({filtered.length - visibleLimit} remaining)
          </button>
        </div>
      )}
    </div>
  );
}
