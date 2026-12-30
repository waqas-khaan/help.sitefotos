import React, { useEffect, useMemo, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calendar,
  ChevronRight,
  Clock,
  Download,
  ExternalLink,
  FileText,
  GitBranch,
  Image as ImageIcon,
  Layers,
  PlayCircle,
  ZoomIn,
} from 'lucide-react';
import MermaidBlock from './MermaidBlock.jsx';

function slugifyHeading(text) {
  return String(text || '')
    .toLowerCase()
    .replace(/[`*_~]/g, '')
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

function extractPlainText(node) {
  if (node == null || typeof node === 'boolean') return '';
  if (typeof node === 'string' || typeof node === 'number') return String(node);
  if (Array.isArray(node)) return node.map(extractPlainText).join('');
  if (typeof node === 'object' && node.props?.children !== undefined) {
    return extractPlainText(node.props.children);
  }
  return '';
}

function getCalloutKind(children) {
  const txt = extractPlainText(children).toLowerCase();
  if (
    txt.includes('important') ||
    txt.includes('warning') ||
    txt.includes('note:') ||
    txt.includes('zaroori') ||
    txt.includes('dhyan')
  ) {
    return 'callout-warning';
  }
  if (txt.includes('tip:') || txt.includes('best practice')) {
    return 'callout-tip';
  }
  return '';
}

export default function ArticleView({
  article,
  moduleMeta,
  prevArticle,
  nextArticle,
  urlSlugToArticleId,
  theme,
  onSelectArticle,
  onOpenLightbox,
  onOpenModuleOverview,
}) {
  const [viewMode, setViewMode] = useState('full'); // 'full' | 'visuals' | 'pdf'

  useEffect(() => {
    const hasVisuals = article.diagramCount + article.screenshotCount > 0;
    if (viewMode === 'pdf' && !article.pdfUrl) {
      setViewMode('full');
    } else if (viewMode === 'visuals' && !hasVisuals) {
      setViewMode('full');
    }
  }, [article.id, article.pdfUrl, article.diagramCount, article.screenshotCount, viewMode]);

  // Precompute sequential H3 anchor mapping matching build-docs-data.mjs
  const headingSlugState = useMemo(() => {
    const counts = new Map();
    const h3Map = new Map();
    for (const sec of article.sections) {
      const base = slugifyHeading(sec.rawTitle);
      const cnt = counts.get(base) || 0;
      counts.set(base, cnt + 1);
      h3Map.set(`${sec.rawTitle}::${cnt}`, sec.anchor);
    }
    return { counts, sections: article.sections };
  }, [article]);

  // Match code strings to diagram titles
  const diagramByCode = useMemo(() => {
    const map = new Map();
    for (const d of article.diagrams) {
      map.set(d.code.trim(), d);
    }
    return map;
  }, [article]);

  // Match image src strings to article image index for Lightbox
  const imageIndexBySrc = useMemo(() => {
    const map = new Map();
    article.images.forEach((img, idx) => {
      map.set(img.src, idx);
    });
    return map;
  }, [article]);

  // Track H3 occurrences per render pass cleanly
  const h3SeenInPass = new Map();

  const markdownComponents = {
    h3({ children }) {
      const raw = extractPlainText(children).trim();
      const base = slugifyHeading(raw);
      const cnt = h3SeenInPass.get(base) || 0;
      h3SeenInPass.set(base, cnt + 1);
      const id = cnt === 0 ? base : `${base}-${cnt}`;
      return <h3 id={id}>{children}</h3>;
    },
    h4({ children }) {
      const id = slugifyHeading(extractPlainText(children));
      return <h4 id={id}>{children}</h4>;
    },
    p({ node, children }) {
      const onlyImg =
        node?.children?.length === 1 && node.children[0]?.tagName === 'img';
      if (onlyImg) return <>{children}</>;
      return <p>{children}</p>;
    },
    blockquote({ children }) {
      const extraClass = getCalloutKind(children);
      return <blockquote className={`callout-box ${extraClass}`}>{children}</blockquote>;
    },
    table({ children }) {
      return (
        <div className="table-scroll-wrap">
          <table>{children}</table>
        </div>
      );
    },
    pre({ node, children }) {
      const firstChild = node?.children?.[0];
      const classes = firstChild?.properties?.className || [];
      const isMermaid =
        Array.isArray(classes) && classes.some((c) => String(c).includes('language-mermaid'));
      if (isMermaid) {
        return <>{children}</>;
      }
      return <pre>{children}</pre>;
    },
    code({ className, children, ...props }) {
      const isMermaid = /language-mermaid/.test(className || '');
      if (isMermaid) {
        const rawCode = String(children || '').replace(/\n$/, '').trim();
        const meta = diagramByCode.get(rawCode);
        return (
          <MermaidBlock
            code={rawCode}
            title={meta?.title || 'Workflow Flowchart'}
            theme={theme}
          />
        );
      }
      return (
        <code className={className} {...props}>
          {children}
        </code>
      );
    },
    img({ src, alt }) {
      const imgIdx = imageIndexBySrc.get(src) ?? 0;
      return (
        <figure className="doc-figure">
          <div
            className="doc-figure-img-wrap"
            onClick={() => onOpenLightbox(article.images, imgIdx)}
          >
            <img src={src} alt={alt || article.title} loading="lazy" />
            <span className="doc-figure-zoom-badge">
              <ZoomIn size={13} />
              Zoom
            </span>
          </div>
          <figcaption className="doc-figure-caption">
            <span>{alt || `Screenshot ${imgIdx + 1}`}</span>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.74rem' }}>
              #{imgIdx + 1} / {article.images.length}
            </span>
          </figcaption>
        </figure>
      );
    },
    a({ href, children }) {
      if (href && href.includes('help.sitefotos.com/articles/')) {
        const slug = href.split('/articles/')[1].split(/[?#]/)[0];
        const targetId = urlSlugToArticleId[slug];
        if (targetId) {
          return (
            <a
              href={`#guide/${targetId}`}
              onClick={(e) => {
                e.preventDefault();
                onSelectArticle(targetId);
              }}
            >
              {children}
            </a>
          );
        }
      }
      return (
        <a href={href} target="_blank" rel="noopener noreferrer">
          {children}
        </a>
      );
    },
  };

  return (
    <div className="article-layout">
      <div className="article-container">
        <div className="article-hero">
          <div className="article-breadcrumb">
            <button
              type="button"
              onClick={onOpenModuleOverview}
              style={{
                border: 'none',
                background: 'transparent',
                padding: 0,
                color: 'var(--brand-primary)',
                fontWeight: 600,
                fontSize: '0.8rem',
              }}
            >
              All Modules
            </button>
            <ChevronRight size={14} />
            <span className={`mod-badge mod-accent-${moduleMeta?.accent || 'blue'}`}>
              {article.moduleName}
            </span>
            <ChevronRight size={14} />
            <span>Guide #{article.number}</span>
          </div>

          <h1 className="article-title">{article.title}</h1>

          <div className="article-meta-row">
            {article.lastUpdated && (
              <span className="meta-pill">
                <Calendar size={13} />
                {article.lastUpdated}
              </span>
            )}
            <span className="meta-pill">
              <Clock size={13} />
              {article.readMinutes} min read
            </span>
            {article.diagramCount > 0 && (
              <span className="meta-pill">
                <GitBranch size={13} />
                {article.diagramCount} Flowchart{article.diagramCount === 1 ? '' : 's'}
              </span>
            )}
            {(article.screenshotCount > 0 || article.diagramCount > 0) && (
              <span className="meta-pill">
                <ImageIcon size={13} />
                {article.screenshotCount} Screenshot{article.screenshotCount === 1 ? '' : 's'}
              </span>
            )}
            {article.sourceUrl && (
              <a
                className="meta-link"
                href={article.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <ExternalLink size={13} />
                Original Help Article
              </a>
            )}
            {article.videoUrl && (
              <a
                className="meta-link"
                href={article.videoUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  color: 'var(--brand-accent)',
                  background: 'var(--brand-accent-soft)',
                }}
              >
                <PlayCircle size={13} />
                Video Walkthrough
              </a>
            )}
            {article.pdfUrl && (
              <>
                <button
                  type="button"
                  className="meta-link meta-link-btn"
                  onClick={() => setViewMode('pdf')}
                >
                  <FileText size={13} />
                  Official PDF
                </button>
                <a
                  className="meta-link"
                  href={article.pdfUrl}
                  download
                >
                  <Download size={13} />
                  Download PDF
                </a>
              </>
            )}
          </div>
        </div>

        <div className="article-view-controls">
          <div className="segmented-pills">
            <button
              type="button"
              className={`seg-btn ${viewMode === 'full' ? 'active' : ''}`}
              onClick={() => setViewMode('full')}
            >
              <BookOpen size={14} />
              Full Urdglish Guide
            </button>
            {(article.diagramCount + article.screenshotCount) > 0 && (
              <button
                type="button"
                className={`seg-btn ${viewMode === 'visuals' ? 'active' : ''}`}
                onClick={() => setViewMode('visuals')}
              >
                <Layers size={14} />
                Visuals Only ({article.diagramCount + article.screenshotCount})
              </button>
            )}
            {article.pdfUrl && (
              <button
                type="button"
                className={`seg-btn ${viewMode === 'pdf' ? 'active' : ''}`}
                onClick={() => setViewMode('pdf')}
              >
                <FileText size={14} />
                Official PDF
              </button>
            )}
          </div>
        </div>

        {viewMode === 'pdf' && article.pdfUrl ? (
          <section className="pdf-panel">
            <div className="pdf-panel-header">
              <div>
                <div className="pdf-panel-title">
                  <FileText size={16} style={{ color: 'var(--brand-primary)' }} />
                  {article.pdfTitle || `${article.title} (PDF)`}
                </div>
                <div className="pdf-panel-sub">
                  Official Sitefotos onboarding flow document (multi-page vector PDF + visual summary page).
                </div>
              </div>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                <a
                  className="mini-tool-btn"
                  href={article.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <ExternalLink size={13} />
                  Open in Tab
                </a>
                <a
                  className="mini-tool-btn"
                  href={article.pdfUrl}
                  download
                >
                  <Download size={13} />
                  Download
                </a>
              </div>
            </div>
            <iframe
              src={article.pdfUrl}
              title={article.pdfTitle || article.title}
              className="pdf-viewer-frame"
            />
          </section>
        ) : viewMode === 'full' ? (
          <>
            {article.pdfUrl && (
              <div className="pdf-banner-card">
                <div className="pdf-banner-info">
                  <div className="pdf-banner-icon">
                    <FileText size={18} />
                  </div>
                  <div>
                    <div className="pdf-banner-title">
                      {article.pdfTitle || `${article.title} (PDF)`}
                    </div>
                    <div className="pdf-banner-sub">
                      Asal multi-page Sitefotos PDF blueprint bhi yahin padhein ya download karein.
                    </div>
                  </div>
                </div>
                <div className="pdf-banner-actions">
                  <button
                    type="button"
                    className="primary-btn"
                    style={{ height: 34, padding: '0 12px', fontSize: '0.8rem' }}
                    onClick={() => setViewMode('pdf')}
                  >
                    <FileText size={14} />
                    Preview PDF
                  </button>
                  <a
                    className="secondary-btn"
                    style={{ height: 34, padding: '0 12px', fontSize: '0.8rem' }}
                    href={article.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ExternalLink size={14} />
                    Open Tab
                  </a>
                  <a
                    className="secondary-btn"
                    style={{ height: 34, padding: '0 12px', fontSize: '0.8rem' }}
                    href={article.pdfUrl}
                    download
                  >
                    <Download size={14} />
                    Download
                  </a>
                </div>
              </div>
            )}
            <article className="markdown-body">
              <ReactMarkdown remarkPlugins={[remarkGfm]} components={markdownComponents}>
                {article.bodyMarkdown}
              </ReactMarkdown>
            </article>
          </>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            {article.diagrams.length > 0 && (
              <section>
                <h2 className="section-h2" style={{ marginBottom: 12 }}>
                  Flowcharts ({article.diagrams.length})
                </h2>
                {article.diagrams.map((d) => (
                  <MermaidBlock key={d.id} code={d.code} title={d.title} theme={theme} />
                ))}
              </section>
            )}

            <section>
              <h2 className="section-h2" style={{ marginBottom: 12 }}>
                Screenshots ({article.images.length})
              </h2>
              {article.images.length === 0 ? (
                <div
                  style={{
                    background: 'var(--bg-surface)',
                    border: '1px solid var(--border-subtle)',
                    borderRadius: 14,
                    padding: 20,
                    color: 'var(--text-muted)',
                  }}
                >
                  This guide has no inline PNG/WebP screenshots — switch to Full Guide or view
                  the interactive flowchart above.
                </div>
              ) : (
                <div className="gallery-grid">
                  {article.images.map((img, idx) => (
                    <div key={img.id} className="gallery-card">
                      <div
                        className="gallery-thumb"
                        onClick={() => onOpenLightbox(article.images, idx)}
                      >
                        <img src={img.src} alt={img.alt} loading="lazy" />
                      </div>
                      <div className="gallery-body">
                        <div className="gallery-alt">{img.alt}</div>
                        <div className="gallery-footer">
                          <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                            Screenshot #{idx + 1}
                          </span>
                          <button
                            type="button"
                            className="mini-tool-btn"
                            onClick={() => onOpenLightbox(article.images, idx)}
                          >
                            <ZoomIn size={13} />
                            Zoom
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </div>
        )}

        <div className="article-footer-nav">
          {prevArticle ? (
            <button
              type="button"
              className="footer-nav-card"
              onClick={() => onSelectArticle(prevArticle.id)}
            >
              <span className="footer-nav-label">
                <ArrowLeft size={13} />
                Previous Guide ({prevArticle.moduleName})
              </span>
              <span className="footer-nav-title">
                #{prevArticle.number} {prevArticle.title}
              </span>
            </button>
          ) : (
            <div />
          )}

          {nextArticle && (
            <button
              type="button"
              className="footer-nav-card next"
              onClick={() => onSelectArticle(nextArticle.id)}
            >
              <span className="footer-nav-label">
                Next Guide ({nextArticle.moduleName})
                <ArrowRight size={13} />
              </span>
              <span className="footer-nav-title">
                #{nextArticle.number} {nextArticle.title}
              </span>
            </button>
          )}
        </div>
      </div>

      <aside className="article-toc" aria-label="On this page">
        <div className="toc-heading">On This Page</div>
        {headingSlugState.sections.length === 0 ? (
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            No sub-sections listed
          </div>
        ) : (
          <div className="toc-list">
            {headingSlugState.sections.map((sec, i) => (
              <a
                key={`${sec.anchor}-${i}`}
                href={`#${sec.anchor}`}
                className="toc-link"
                onClick={(e) => {
                  e.preventDefault();
                  setViewMode('full');
                  setTimeout(() => {
                    document.getElementById(sec.anchor)?.scrollIntoView({ behavior: 'smooth' });
                  }, 25);
                }}
              >
                {sec.title}
              </a>
            ))}
          </div>
        )}

        {article.pdfUrl && (
          <div style={{ marginTop: 18, paddingTop: 14, borderTop: '1px solid var(--border-subtle)' }}>
            <div className="toc-heading">Official Guide PDF</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <button
                type="button"
                className="secondary-btn"
                style={{ width: '100%', height: 34, fontSize: '0.78rem', justifyContent: 'center' }}
                onClick={() => setViewMode('pdf')}
              >
                <FileText size={14} />
                View Embedded PDF
              </button>
              <a
                className="secondary-btn"
                style={{ width: '100%', height: 34, fontSize: '0.78rem', justifyContent: 'center' }}
                href={article.pdfUrl}
                download
              >
                <Download size={14} />
                Download PDF
              </a>
            </div>
          </div>
        )}

        {article.images.length > 0 && (
          <div style={{ marginTop: 18, paddingTop: 14, borderTop: '1px solid var(--border-subtle)' }}>
            <div className="toc-heading">Quick Screenshots ({article.images.length})</div>
            <button
              type="button"
              className="secondary-btn"
              style={{ width: '100%', height: 34, fontSize: '0.78rem', justifyContent: 'center' }}
              onClick={() => onOpenLightbox(article.images, 0)}
            >
              <ImageIcon size={14} />
              Launch Carousel
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
