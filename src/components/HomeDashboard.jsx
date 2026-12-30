import React, { useMemo } from 'react';
import {
  ArrowRight,
  BookOpen,
  Compass,
  GitBranch,
  Image as ImageIcon,
  Layers,
  Search,
  Sparkles,
} from 'lucide-react';

const LEARNING_TRACKS = [
  {
    title: 'Chris Flows: Scope 1 → 3 Rollout Blueprints',
    accent: 'teal',
    badge: 'Chris Flows',
    desc: 'Basic Operations, Pricing Modules aur Full Suite ke mukammal 3-stage onboarding blueprints aur checklists.',
    slugs: [
      'onboarding-flow-1-basic-operations-scope-1-of-3',
      'onboarding-flow-2-pricing-modules-scope-2-of-3',
      'onboarding-flow-3-full-suite-scope-3-of-3',
    ],
  },
  {
    title: 'Account Launch & First Field Report',
    accent: 'emerald',
    badge: 'Start Here',
    desc: 'Sites, Companies/Clients, Contractors, Forms aur Mobile App se pehli live report tak step-by-step path.',
    slugs: [
      'getting-started-with-sitefotos',
      'adding-sites',
      'full-setup-walkthrough',
      'contractor-mobile-app-access',
      'billing-and-subscription-faq',
    ],
  },
  {
    title: 'Snow Command Center 2 (4-Phase Mastery)',
    accent: 'blue',
    badge: 'Winter Ops',
    desc: 'Storm readiness se Service Levels, Live Desk reading, Weather Callouts, Escalations aur Reports tak.',
    slugs: [
      'snow-command-center-2-for-vendors-phase-1-getting-ready',
      'snow-command-center-2-for-vendors-phase-2-reading-the-desk',
      'snow-command-center-2-for-vendors-phase-3-running-a-storm',
      'snow-command-center-2-for-vendors-phase-4-escalations-communication-and-reports',
      'creating-service-levels',
    ],
  },
  {
    title: 'Resource Catalog → Estimate → Invoice & QuickBooks',
    accent: 'amber',
    badge: 'Pricing & Accounting',
    desc: 'Catalog setup, Proposals, Pricing Contracts, Invoices, Bills aur QuickBooks Online sync workflow.',
    slugs: [
      'resource-catalog-creating-and-managing-items',
      'estimates-and-emailing-proposals',
      'pricing-invoicing-billing-phase-1',
      'accounting-invoices-bills',
      'quickbooks-and-sitefotos-sync',
    ],
  },
  {
    title: 'Mobile App Field Execution & Troubleshooting',
    accent: 'orange',
    badge: 'Field Crews',
    desc: 'Company ID sign-in, Check-in/out flow, stuck form Clear karna, Camera aur site visibility fixes.',
    slugs: [
      'mobile-app-sign-in',
      'complete-a-form-on-site',
      'clear-out-of-a-form',
      'site-or-form-not-showing',
      'mobile-app-faq',
    ],
  },
];

export default function HomeDashboard({
  kbData,
  onOpenArticle,
  onNavigateView,
  onOpenSearch,
}) {
  const articlesById = useMemo(() => {
    const map = {};
    for (const a of kbData.articles) map[a.id] = a;
    return map;
  }, [kbData]);

  const firstGuideId = kbData.articles[0]?.id;

  return (
    <div className="page-container">
      <section className="hero-banner">
        <div>
          <span className="hero-eyebrow">
            <Sparkles size={14} />
            Sitefotos Urdglish Knowledge Base • Visual Edition
          </span>
          <h1 className="hero-title">
            Interactive Docs, Live Flowcharts &amp; Annotated Screenshots
          </h1>
          <p className="hero-subtitle">
            Explore all <strong>{kbData.stats.articleCount} Sitefotos Urdglish guides</strong>{' '}
            across <strong>{kbData.stats.moduleCount} operational modules</strong> with{' '}
            <strong>{kbData.stats.diagramCount} zoomable Mermaid workflows</strong> and{' '}
            <strong>{kbData.stats.screenshotCount} real UI captures</strong> in one fast workspace.
          </p>
          <div className="hero-actions">
            {firstGuideId && (
              <button
                type="button"
                className="primary-btn"
                onClick={() => onOpenArticle(firstGuideId)}
              >
                <BookOpen size={17} />
                Open Docs Reader
              </button>
            )}
            <button
              type="button"
              className="secondary-btn"
              onClick={() => onNavigateView('atlas')}
            >
              <GitBranch size={17} />
              Diagram Atlas
            </button>
            <button
              type="button"
              className="secondary-btn"
              onClick={() => onNavigateView('screenshots')}
            >
              <ImageIcon size={17} />
              Screenshots
            </button>
            <button type="button" className="secondary-btn" onClick={onOpenSearch}>
              <Search size={16} />
              Search (⌘K)
            </button>
          </div>
        </div>

        <div className="stats-grid">
          <button
            type="button"
            className="stat-card"
            onClick={() => firstGuideId && onOpenArticle(firstGuideId)}
          >
            <span className="stat-value">{kbData.stats.articleCount}</span>
            <span className="stat-label">
              <BookOpen size={14} style={{ color: 'var(--brand-primary)' }} />
              Urdglish Step Guides
            </span>
          </button>

          <button
            type="button"
            className="stat-card"
            onClick={() => onNavigateView('atlas')}
          >
            <span className="stat-value">{kbData.stats.diagramCount}</span>
            <span className="stat-label">
              <GitBranch size={14} style={{ color: 'var(--mod-violet)' }} />
              Interactive Flowcharts
            </span>
          </button>

          <button
            type="button"
            className="stat-card"
            onClick={() => onNavigateView('screenshots')}
          >
            <span className="stat-value">{kbData.stats.screenshotCount}</span>
            <span className="stat-label">
              <ImageIcon size={14} style={{ color: 'var(--brand-accent)' }} />
              Backoffice &amp; App Captures
            </span>
          </button>

          <div className="stat-card">
            <span className="stat-value">{kbData.stats.moduleCount}</span>
            <span className="stat-label">
              <Layers size={14} style={{ color: 'var(--mod-emerald)' }} />
              Complete Modules
            </span>
          </div>
        </div>
      </section>

      <div className="section-header-row">
        <div>
          <h2 className="section-h2">Guided Visual Learning Tracks</h2>
          <div className="section-sub">
            Curated end-to-end sequences connecting related guides across Sitefotos modules.
          </div>
        </div>
      </div>

      <div className="tracks-grid">
        {LEARNING_TRACKS.map((track) => {
          const items = track.slugs
            .map((slug) => articlesById[kbData.urlSlugToArticleId[slug]])
            .filter(Boolean);
          return (
            <div key={track.title} className="track-card">
              <div>
                <span className={`mod-badge mod-accent-${track.accent}`}>{track.badge}</span>
                <h3 className="track-title" style={{ marginTop: 8 }}>
                  {track.title}
                </h3>
                <p className="track-desc" style={{ marginTop: 4 }}>
                  {track.desc}
                </p>
              </div>
              <div className="track-links">
                {items.map((art, i) => (
                  <button
                    key={art.id}
                    type="button"
                    className="track-link-btn"
                    onClick={() => onOpenArticle(art.id)}
                  >
                    <span
                      style={{
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {i + 1}. {art.title}
                    </span>
                    <ArrowRight size={14} style={{ flexShrink: 0 }} />
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      <div className="section-header-row">
        <div>
          <h2 className="section-h2">All Documentation Modules ({kbData.modules.length})</h2>
          <div className="section-sub">
            Jump into any module directly — every guide includes a Quick Summary, step breakdown,
            and workflow chart.
          </div>
        </div>
      </div>

      <div className="modules-bento">
        {kbData.modules.map((mod) => (
          <div key={mod.slug} className="module-card">
            <div className="module-card-head">
              <div>
                <span className={`mod-badge mod-accent-${mod.accent}`}>{mod.badge}</span>
                <h3 className="module-card-title" style={{ marginTop: 8 }}>
                  {mod.name}
                </h3>
              </div>
              {mod.articles[0] && (
                <button
                  type="button"
                  className="mini-tool-btn"
                  onClick={() => onOpenArticle(mod.articles[0].id)}
                >
                  <Compass size={13} />
                  Browse
                </button>
              )}
            </div>

            <p className="module-card-desc">{mod.description}</p>

            <div className="module-metrics">
              <span className="meta-pill">{mod.articleCount} Guides</span>
              {mod.diagramCount > 0 && (
                <span className="meta-pill">{mod.diagramCount} Flowcharts</span>
              )}
              {mod.screenshotCount > 0 && (
                <span className="meta-pill">{mod.screenshotCount} Screenshots</span>
              )}
              {mod.articles.some((a) => a.pdfUrl) && (
                <span className="meta-pill">
                  {mod.articles.filter((a) => a.pdfUrl).length} Official PDFs
                </span>
              )}
            </div>

            <div className="module-preview-list">
              {mod.articles.slice(0, 5).map((a) => (
                <button
                  key={a.id}
                  type="button"
                  className="module-preview-item"
                  onClick={() => onOpenArticle(a.id)}
                >
                  <span
                    style={{
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    #{a.number} {a.title}
                  </span>
                  <ArrowRight size={13} style={{ flexShrink: 0, opacity: 0.7 }} />
                </button>
              ))}
              {mod.articles.length > 5 && mod.articles[5] && (
                <button
                  type="button"
                  className="module-preview-item"
                  style={{ color: 'var(--brand-primary)', fontWeight: 700 }}
                  onClick={() => onOpenArticle(mod.articles[0].id)}
                >
                  <span>+ {mod.articles.length - 5} more guides in {mod.name}</span>
                  <ArrowRight size={13} />
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
