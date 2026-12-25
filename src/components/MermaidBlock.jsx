import React, { useEffect, useRef, useState } from 'react';
import {
  Check,
  Code2,
  Copy,
  GitBranch,
  Maximize2,
  Minus,
  Plus,
  RotateCcw,
  X,
} from 'lucide-react';
import { renderMermaidQueued } from '../utils/mermaidRenderer.js';

export default function MermaidBlock({ code, title = 'Workflow Diagram', theme = 'light', compact = false }) {
  const hostRef = useRef(null);
  const [svg, setSvg] = useState('');
  const [error, setError] = useState('');
  const [zoom, setZoom] = useState(1);
  const [showSource, setShowSource] = useState(false);
  const [copied, setCopied] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const [visible, setVisible] = useState(!compact);

  useEffect(() => {
    if (visible) return;
    const node = hostRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: '220px' }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [visible]);

  useEffect(() => {
    if (!visible || !code) return;
    let cancelled = false;
    setError('');

    renderMermaidQueued(code, theme)
      .then((renderedSvg) => {
        if (!cancelled) setSvg(renderedSvg);
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err?.message || 'Unable to parse diagram');
        }
      });

    return () => {
      cancelled = true;
    };
  }, [code, theme, visible]);

  useEffect(() => {
    if (!fullscreen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setFullscreen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [fullscreen]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard blocked in non-HTTPS contexts
    }
  };

  return (
    <>
      <div ref={hostRef} className="mermaid-card">
        <div className="mermaid-toolbar">
          <div className="mermaid-toolbar-left">
            <span className="mermaid-pill">
              <GitBranch size={12} />
              Flowchart
            </span>
            <span className="mermaid-title-text" title={title}>
              {title}
            </span>
          </div>

          <div className="mermaid-toolbar-actions">
            <button
              type="button"
              className="mini-tool-btn"
              onClick={() => setZoom((z) => Math.max(0.55, +(z - 0.15).toFixed(2)))}
              title="Zoom out"
            >
              <Minus size={13} />
            </button>
            <button
              type="button"
              className="mini-tool-btn"
              onClick={() => setZoom(1)}
              title="Reset zoom"
            >
              {Math.round(zoom * 100)}%
            </button>
            <button
              type="button"
              className="mini-tool-btn"
              onClick={() => setZoom((z) => Math.min(2.2, +(z + 0.15).toFixed(2)))}
              title="Zoom in"
            >
              <Plus size={13} />
            </button>
            <button
              type="button"
              className="mini-tool-btn"
              onClick={() => setShowSource((v) => !v)}
              title="Toggle Mermaid source"
            >
              <Code2 size={13} />
              <span>{showSource ? 'Hide' : 'Code'}</span>
            </button>
            <button
              type="button"
              className="mini-tool-btn"
              onClick={handleCopy}
              title="Copy Mermaid source"
            >
              {copied ? <Check size={13} /> : <Copy size={13} />}
            </button>
            <button
              type="button"
              className="mini-tool-btn"
              onClick={() => setFullscreen(true)}
              title="Fullscreen viewer"
            >
              <Maximize2 size={13} />
              <span>Expand</span>
            </button>
          </div>
        </div>

        <div className="mermaid-viewport">
          {error ? (
            <div className="mermaid-error-box">
              <strong>Diagram render fallback:</strong> {error}
            </div>
          ) : !svg ? (
            <div style={{ color: 'var(--text-muted)', fontSize: '0.84rem', padding: '18px 0' }}>
              Rendering interactive flowchart...
            </div>
          ) : (
            <div
              className="mermaid-svg-stage"
              style={{ transform: `scale(${zoom})` }}
              dangerouslySetInnerHTML={{ __html: svg }}
            />
          )}
        </div>

        {(showSource || error) && (
          <pre className="mermaid-source-pre">
            <code>{code}</code>
          </pre>
        )}
      </div>

      {fullscreen && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={() => setFullscreen(false)}
        >
          <div className="diagram-modal" onClick={(e) => e.stopPropagation()}>
            <div className="mermaid-toolbar">
              <div className="mermaid-toolbar-left">
                <span className="mermaid-pill">
                  <GitBranch size={12} />
                  Fullscreen Flowchart
                </span>
                <span className="mermaid-title-text">{title}</span>
              </div>
              <div className="mermaid-toolbar-actions">
                <button
                  type="button"
                  className="mini-tool-btn"
                  onClick={() => setZoom((z) => Math.max(0.5, +(z - 0.2).toFixed(2)))}
                >
                  <Minus size={14} />
                </button>
                <button type="button" className="mini-tool-btn" onClick={() => setZoom(1)}>
                  <RotateCcw size={13} />
                  <span>{Math.round(zoom * 100)}%</span>
                </button>
                <button
                  type="button"
                  className="mini-tool-btn"
                  onClick={() => setZoom((z) => Math.min(2.6, +(z + 0.2).toFixed(2)))}
                >
                  <Plus size={14} />
                </button>
                <button
                  type="button"
                  className="mini-tool-btn"
                  onClick={() => setFullscreen(false)}
                >
                  <X size={15} />
                  <span>Close</span>
                </button>
              </div>
            </div>
            <div className="mermaid-viewport" style={{ flex: 1 }}>
              {svg && (
                <div
                  className="mermaid-svg-stage"
                  style={{ transform: `scale(${zoom})` }}
                  dangerouslySetInnerHTML={{ __html: svg }}
                />
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
