import React, { useEffect, useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from 'lucide-react';

export default function LightboxModal({ items, index, onClose, onChangeIndex, onOpenArticle }) {
  const [actualSize, setActualSize] = useState(false);

  const item = items?.[index];

  useEffect(() => {
    setActualSize(false);
  }, [index]);

  useEffect(() => {
    if (!item) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && items.length > 1) {
        onChangeIndex((index - 1 + items.length) % items.length);
      }
      if (e.key === 'ArrowRight' && items.length > 1) {
        onChangeIndex((index + 1) % items.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [item, index, items, onClose, onChangeIndex]);

  if (!item) return null;

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" onClick={onClose}>
      {items.length > 1 && (
        <>
          <button
            type="button"
            className="lightbox-nav-btn prev"
            onClick={(e) => {
              e.stopPropagation();
              onChangeIndex((index - 1 + items.length) % items.length);
            }}
            aria-label="Previous screenshot"
          >
            <ChevronLeft size={22} />
          </button>
          <button
            type="button"
            className="lightbox-nav-btn next"
            onClick={(e) => {
              e.stopPropagation();
              onChangeIndex((index + 1) % items.length);
            }}
            aria-label="Next screenshot"
          >
            <ChevronRight size={22} />
          </button>
        </>
      )}

      <div className="lightbox-shell" onClick={(e) => e.stopPropagation()}>
        <div className="lightbox-top">
          <div style={{ minWidth: 0 }}>
            <div style={{ fontSize: '0.78rem', color: '#94a3b8', fontWeight: 600 }}>
              Screenshot {index + 1} of {items.length}
              {item.moduleName ? ` • ${item.moduleName}` : ''}
              {item.articleTitle ? ` • #${item.articleNumber} ${item.articleTitle}` : ''}
            </div>
            <div style={{ fontSize: '0.94rem', fontWeight: 600, marginTop: 2 }}>
              {item.alt}
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
            {onOpenArticle && item.articleId && (
              <button
                type="button"
                className="mini-tool-btn"
                onClick={() => {
                  onOpenArticle(item.articleId);
                  onClose();
                }}
              >
                <span>Open Guide</span>
                <ArrowUpRight size={14} />
              </button>
            )}
            <button
              type="button"
              className="mini-tool-btn"
              onClick={() => setActualSize((v) => !v)}
            >
              {actualSize ? <ZoomOut size={14} /> : <ZoomIn size={14} />}
              <span>{actualSize ? 'Fit Screen' : '1:1 Zoom'}</span>
            </button>
            <button type="button" className="mini-tool-btn" onClick={onClose}>
              <X size={15} />
              <span>Close</span>
            </button>
          </div>
        </div>

        <div className={`lightbox-stage ${actualSize ? 'actual-size' : ''}`}>
          <img src={item.src} alt={item.alt} />
        </div>
      </div>
    </div>
  );
}
