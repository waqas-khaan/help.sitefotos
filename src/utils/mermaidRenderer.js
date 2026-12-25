import mermaid from 'mermaid';

let activeTheme = null;
let renderQueue = Promise.resolve();
let seq = 0;

function configureMermaid(theme) {
  if (activeTheme === theme) return;
  activeTheme = theme;
  const isDark = theme === 'dark';

  mermaid.initialize({
    startOnLoad: false,
    securityLevel: 'loose',
    theme: 'base',
    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    flowchart: {
      htmlLabels: true,
      curve: 'basis',
      padding: 14,
      useMaxWidth: false,
    },
    themeVariables: isDark
      ? {
          darkMode: true,
          background: '#111827',
          primaryColor: '#1e3a8a',
          primaryTextColor: '#f8fafc',
          primaryBorderColor: '#60a5fa',
          secondaryColor: '#1e293b',
          secondaryTextColor: '#e2e8f0',
          secondaryBorderColor: '#475569',
          tertiaryColor: '#27203a',
          tertiaryTextColor: '#e2e8f0',
          lineColor: '#94a3b8',
          textColor: '#f1f5f9',
          nodeTextColor: '#f8fafc',
          edgeLabelBackground: '#111827',
          clusterBkg: '#0f172a',
          clusterBorder: '#334155',
        }
      : {
          darkMode: false,
          background: '#ffffff',
          primaryColor: '#eff6ff',
          primaryTextColor: '#0f172a',
          primaryBorderColor: '#2563eb',
          secondaryColor: '#f8fafc',
          secondaryTextColor: '#1e293b',
          secondaryBorderColor: '#94a3b8',
          tertiaryColor: '#fff7ed',
          tertiaryTextColor: '#0f172a',
          lineColor: '#475569',
          textColor: '#0f172a',
          nodeTextColor: '#0f172a',
          edgeLabelBackground: '#ffffff',
          clusterBkg: '#f8fafc',
          clusterBorder: '#cbd5e1',
        },
  });
}

export function renderMermaidQueued(code, theme) {
  const job = renderQueue.then(async () => {
    configureMermaid(theme);
    const id = `sf-mermaid-${++seq}`;
    const { svg } = await mermaid.render(id, code);
    return svg;
  });

  // Prevent queue breakage if one diagram errors
  renderQueue = job.catch(() => {});
  return job;
}
