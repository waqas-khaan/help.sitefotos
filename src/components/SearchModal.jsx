import React, { useEffect, useMemo, useRef, useState } from 'react';
import { BookOpen, GitBranch, Image as ImageIcon, Search, X } from 'lucide-react';

function extractSnippet(article, query) {
  if (!query) return article.summary;
  const q = query.toLowerCase();
  const idx = article.searchText.indexOf(q);
  if (idx === -1) return article.summary;
  const start = Math.max(0, idx - 50);
  const end = Math.min(article.searchText.length, idx + 115);
  const prefix = start > 0 ? '...' : '';
  const suffix = end < article.searchText.length ? '...' : '';
  return `${prefix}${article.searchText.slice(start, end)}${suffix}`;
}

export default function SearchModal({
  isOpen,
  onClose,
  kbData,
  onOpenArticle,
  onOpenLightbox,
}) {
  const inputRef = useRef(null);
  const [query, setQuery] = useState('');
  const [tab, setTab] = useState('all'); // 'all' | 'guides' | 'diagrams' | 'screenshots'
  const [selectedIndex, setSelectedIndex] = useState(0);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 20);
      setSelectedIndex(0);
    }
  }, [isOpen]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const out = [];

    if (tab === 'all' || tab === 'guides') {
      const matchedGuides = kbData.articles
        .filter((a) => !q || a.searchText.includes(q))
        .slice(0, tab === 'guides' ? 40 : 12)
        .map((a) => ({
          kind: 'guide',
          key: `g:${a.id}`,
          title: `#${a.number} ${a.title}`,
          subtitle: a.moduleName,
          snippet: extractSnippet(a, q),
          articleId: a.id,
          meta: `${a.screenshotCount} img • ${a.diagramCount} flow`,
        }));
      out.push(...matchedGuides);
    }

    if (tab === 'all' || tab === 'diagrams') {
      const matchedDiagrams = kbData.allDiagrams
        .filter((d) => {
          if (!q) return true;
          return (
            d.title.toLowerCase().includes(q) ||
            d.articleTitle.toLowerCase().includes(q) ||
            d.moduleName.toLowerCase().includes(q) ||
            d.code.toLowerCase().includes(q)
          );
        })
        .slice(0, tab === 'diagrams' ? 35 : 8)
        .map((d) => ({
          kind: 'diagram',
          key: `d:${d.id}`,
          title: d.title,
          subtitle: `${d.moduleName} • Guide #${d.articleNumber}`,
          snippet: `Interactive Mermaid flowchart inside "${d.articleTitle}"`,
          articleId: d.articleId,
        }));
      out.push(...matchedDiagrams);
    }

    if (tab === 'all' || tab === 'screenshots') {
      const matchedImages = kbData.allImages
        .filter((img) => {
          if (!q) return true;
          return (
            img.alt.toLowerCase().includes(q) ||
            img.articleTitle.toLowerCase().includes(q) ||
            img.moduleName.toLowerCase().includes(q)
          );
        })
        .slice(0, tab === 'screenshots' ? 35 : 8)
        .map((img) => ({
          kind: 'screenshot',
          key: `i:${img.id}`,
          title: img.alt,
          subtitle: `${img.moduleName} • #${img.articleNumber} ${img.articleTitle}`,
          snippet: img.src,
          imageItem: img,
          articleId: img.articleId,
        }));
      out.push(...matchedImages);
    }

    return out;
  }, [kbData, query, tab]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query, tab]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((idx) => (results.length ? (idx + 1) % results.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((idx) =>
          results.length ? (idx - 1 + results.length) % results.length : 0
        );
      } else if (e.key === 'Enter' && results[selectedIndex]) {
        e.preventDefault();
        handleSelect(results[selectedIndex]);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  if (!isOpen) return null;

  const handleSelect = (item) => {
    if (item.kind === 'screenshot' && item.imageItem) {
      const idx = kbData.allImages.findIndex((i) => i.id === item.imageItem.id);
      onOpenLightbox(kbData.allImages, Math.max(0, idx));
      onClose();
      return;
    }
    onOpenArticle(item.articleId);
    onClose();
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" onClick={onClose}>
      <div className="search-modal" onClick={(e) => e.stopPropagation()}>
        <div className="search-input-row">
          <Search size={18} style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
          <input
            ref={inputRef}
            className="search-modal-input"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`Search ${kbData.stats.articleCount} guides, Urdglish explanations, diagrams, or screenshots...`}
          />
          {query && (
            <button type="button" className="mini-tool-btn" onClick={() => setQuery('')}>
              Clear
            </button>
          )}
          <button type="button" className="mini-tool-btn" onClick={onClose}>
            <X size={15} />
            <span>Esc</span>
          </button>
        </div>

        <div className="search-tabs-row">
          {[
            { id: 'all', label: 'All Results' },
            { id: 'guides', label: `Guides (${kbData.stats.articleCount})` },
            { id: 'diagrams', label: `Diagrams (${kbData.stats.diagramCount})` },
            { id: 'screenshots', label: `Screenshots (${kbData.stats.screenshotCount})` },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              className={`filter-pill ${tab === t.id ? 'active' : ''}`}
              onClick={() => setTab(t.id)}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="search-results-list">
          {results.length === 0 ? (
            <div style={{ padding: '28px 16px', textAlign: 'center', color: 'var(--text-muted)' }}>
              No matches found for &ldquo;{query}&rdquo;. Try keywords like{' '}
              <code>QuickBooks</code>, <code>NTE</code>, <code>Company ID</code>, or{' '}
              <code>Snow</code>.
            </div>
          ) : (
            results.map((item, idx) => (
              <button
                key={item.key}
                type="button"
                className={`search-result-item ${idx === selectedIndex ? 'selected' : ''}`}
                onMouseEnter={() => setSelectedIndex(idx)}
                onClick={() => handleSelect(item)}
              >
                <div className="search-result-top">
                  <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    {item.kind === 'guide' && (
                      <BookOpen size={15} style={{ color: 'var(--brand-primary)', flexShrink: 0 }} />
                    )}
                    {item.kind === 'diagram' && (
                      <GitBranch size={15} style={{ color: 'var(--mod-violet)', flexShrink: 0 }} />
                    )}
                    {item.kind === 'screenshot' && (
                      <ImageIcon size={15} style={{ color: 'var(--brand-accent)', flexShrink: 0 }} />
                    )}
                    <span className="search-result-title">{item.title}</span>
                  </span>
                  <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)', flexShrink: 0 }}>
                    {item.subtitle}
                  </span>
                </div>
                <span className="search-result-snippet">{item.snippet}</span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
