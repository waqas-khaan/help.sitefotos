import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const DEFAULT_ROOT = process.cwd();

const MODULES_CONFIG = [
  {
    slug: 'getting-started',
    name: 'Getting Started',
    file: 'getting-started.md',
    description: 'Account setup, billing blocks ($3/site), adding sites & geofences, full Ridge Works walkthrough, and contractor app onboarding.',
    accent: 'emerald',
    badge: 'Foundation',
  },
  {
    slug: 'chris-flows',
    name: 'Chris Flows',
    file: 'chris-flows.md',
    description: 'Scope 1–3 onboarding flow blueprints (Basic Operations, Pricing Modules, Full Suite) with end-to-end visual diagrams, checklists, and official v2 PDFs.',
    accent: 'teal',
    badge: 'Flow Blueprints',
  },
  {
    slug: 'onboarding-guides',
    name: 'Onboarding Guides',
    file: 'onboarding-guides.md',
    description: 'Deep operational playbooks: API integrations, Proposals, Snow Command Center 2 (Phases 1–4), Resource Catalog, Pricing & Payroll, QuickBooks, and Tables.',
    accent: 'blue',
    badge: 'Core Playbooks',
  },
  {
    slug: 'general',
    name: 'General',
    file: 'general.md',
    description: 'Work order lifecycle rules, Form Builder field types, email delivery troubleshooting, Snow Command FAQ, Pricing & Service History statuses.',
    accent: 'amber',
    badge: 'Operations & FAQ',
  },
  {
    slug: 'mobile-app',
    name: 'Mobile App',
    file: 'mobile-app.md',
    description: 'Crew sign-in (Company ID), checking in/out, clearing stuck forms, camera troubleshooting, and site/form visibility gates.',
    accent: 'orange',
    badge: 'Field App',
  },
  {
    slug: 'new-releases-and-updates',
    name: 'New Releases & Updates',
    file: 'new-releases-and-updates.md',
    description: 'Snow Command Center 2 release highlights, Weekly Summaries (12/04, 12/11, 12/18, 12/28), Accounting Settings, Unified Table & Map views, Compliance Map.',
    accent: 'violet',
    badge: 'Releases',
  },
];

export function slugify(text) {
  return String(text || '')
    .toLowerCase()
    .replace(/[`*_~]/g, '')
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

function unescapeDollars(str) {
  return str.replace(/\\\$/g, '$');
}

function stripMarkdownPlain(md) {
  return md
    .replace(/```mermaid[\s\S]*?```/g, ' ')
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/!\[([^\]]*)\]\([^)]+\)/g, '$1 ')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/[*_`>#~|]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function parseArticleSection(rawBlock, moduleCfg) {
  const lines = rawBlock.split(/\r?\n/);
  const titleMatch = lines[0].match(/^##\s+(\d+)\.\s+(.+)$/);
  if (!titleMatch) return null;

  const number = Number(titleMatch[1]);
  const rawTitle = unescapeDollars(titleMatch[2].trim());
  const restText = lines.slice(1).join('\n');

  // Extract metadata
  let sourceUrl = '';
  let lastUpdated = '';
  let videoUrl = '';
  let pdfUrl = '';
  let pdfTitle = '';

  const bodyLines = [];
  let inTopMeta = true;
  for (const line of lines.slice(1)) {
    const trimmed = line.trim();
    if (inTopMeta) {
      if (trimmed === '') {
        continue;
      }
      const artUrlMatch = trimmed.match(/^-\s+\*\*Article URL:\*\*\s*(https?:\/\/\S+)/i);
      if (artUrlMatch) {
        sourceUrl = artUrlMatch[1];
        continue;
      }
      const srcMatch = trimmed.match(/^(?:-\s+)?\*\*Source:\*\*\s*\[[^\]]+\]\((https?:\/\/[^)]+)\)(.*)/i);
      if (srcMatch) {
        sourceUrl = srcMatch[1];
        const vidMatch = srcMatch[2].match(/\((https?:\/\/(?:www\.)?youtube\.com\/[^)]+)\)/i);
        if (vidMatch) videoUrl = vidMatch[1];
        continue;
      }
      const pdfMatch = trimmed.match(/^(?:-\s+)?\*\*PDF:\*\*\s*\[([^\]]+)\]\(([^)]+)\)/i);
      if (pdfMatch) {
        pdfTitle = pdfMatch[1].trim();
        pdfUrl = pdfMatch[2].trim().replace(/^\.\/pdfs\//, '/pdfs/');
        continue;
      }
      const luBulletMatch = trimmed.match(/^-\s+\*\*Last Updated:\*\*\s*(.+)$/i);
      if (luBulletMatch) {
        lastUpdated = luBulletMatch[1].trim();
        continue;
      }
      const catLuMatch = trimmed.match(/^\*\*Category:\*\*[^|]*\|\s*\*\*Last Updated:\*\*\s*(.+)$/i);
      if (catLuMatch) {
        lastUpdated = catLuMatch[1].trim();
        continue;
      }
      inTopMeta = false;
    }
    bodyLines.push(line);
  }

  let bodyMarkdown = bodyLines.join('\n').trim();
  // Remove leading or trailing standalone horizontal rule dividers added between sections
  bodyMarkdown = bodyMarkdown.replace(/^---\s*\n+/, '').replace(/\n+---\s*$/, '').trim();
  // Normalize escaped dollars & relative image paths
  bodyMarkdown = unescapeDollars(bodyMarkdown);
  bodyMarkdown = bodyMarkdown
    .replace(/\]\(\.\/images\//g, '](/images/')
    .replace(/\]\(\.\/pdfs\//g, '](/pdfs/');

  const helpSlug = sourceUrl.includes('/articles/')
    ? sourceUrl.split('/articles/')[1].split(/[?#]/)[0].trim()
    : slugify(rawTitle);

  const id = `${moduleCfg.slug}/${helpSlug || `${number}-${slugify(rawTitle)}`}`;

  // Extract H3 headings for "On this page" TOC
  const sections = [];
  const headingSlugCounts = new Map();
  for (const l of bodyMarkdown.split('\n')) {
    const m = l.match(/^###\s+(.+)$/);
    if (m) {
      const headingText = m[1].replace(/^\d+\.\s*/, '').trim();
      const baseSlug = slugify(m[1]);
      const cnt = headingSlugCounts.get(baseSlug) || 0;
      headingSlugCounts.set(baseSlug, cnt + 1);
      const anchor = cnt === 0 ? baseSlug : `${baseSlug}-${cnt}`;
      sections.push({ title: headingText, rawTitle: m[1].trim(), anchor });
    }
  }

  // Extract quick summary text
  let summary = '';
  const summarySectionMatch = bodyMarkdown.match(
    /^###\s+(?:\d+\.\s+)?Quick Summary[^\n]*\n([\s\S]*?)(?=\n(?:---|###)\s|\n*$)/im
  );
  if (summarySectionMatch) {
    summary = stripMarkdownPlain(summarySectionMatch[1]).slice(0, 260);
  } else {
    const firstPara = stripMarkdownPlain(bodyMarkdown).slice(0, 220);
    summary = firstPara;
  }
  if (summary.length >= 255) summary = summary.slice(0, 252).trim() + '...';

  // Extract Mermaid diagrams with their closest preceding H3/H4 title
  const diagrams = [];
  const bodyLinesList = bodyMarkdown.split('\n');
  let currentHeading = rawTitle;
  for (let i = 0; i < bodyLinesList.length; i++) {
    const line = bodyLinesList[i];
    const hMatch = line.match(/^#{3,4}\s+(.+)$/);
    if (hMatch) {
      currentHeading = hMatch[1].replace(/`/g, '').trim();
    }
    if (line.trim().startsWith('```mermaid')) {
      const codeLines = [];
      let j = i + 1;
      while (j < bodyLinesList.length && !bodyLinesList[j].trim().startsWith('```')) {
        codeLines.push(bodyLinesList[j]);
        j++;
      }
      const code = codeLines.join('\n').trim();
      if (code) {
        diagrams.push({
          id: `${id}::diagram-${diagrams.length + 1}`,
          title: currentHeading,
          code,
          articleId: id,
          articleTitle: rawTitle,
          articleNumber: number,
          moduleSlug: moduleCfg.slug,
          moduleName: moduleCfg.name,
        });
      }
      i = j;
    }
  }

  // Extract Images
  const images = [];
  const imgRegex = /!\[([^\]]*)\]\(([^)]+)\)/g;
  let imgMatch;
  while ((imgMatch = imgRegex.exec(bodyMarkdown)) !== null) {
    const alt = (imgMatch[1] || rawTitle).trim();
    const src = imgMatch[2].trim();
    images.push({
      id: `${id}::img-${images.length + 1}`,
      src,
      alt,
      articleId: id,
      articleTitle: rawTitle,
      articleNumber: number,
      moduleSlug: moduleCfg.slug,
      moduleName: moduleCfg.name,
    });
  }

  const wordCount = stripMarkdownPlain(bodyMarkdown).split(/\s+/).filter(Boolean).length;
  const readMinutes = Math.max(1, Math.ceil(wordCount / 185));

  return {
    id,
    slug: helpSlug || `${number}-${slugify(rawTitle)}`,
    number,
    title: rawTitle,
    moduleSlug: moduleCfg.slug,
    moduleName: moduleCfg.name,
    sourceUrl,
    videoUrl,
    pdfUrl,
    pdfTitle,
    lastUpdated,
    summary,
    bodyMarkdown,
    sections,
    diagrams,
    images,
    screenshotCount: images.length,
    diagramCount: diagrams.length,
    readMinutes,
    searchText: `${rawTitle} ${moduleCfg.name} ${stripMarkdownPlain(bodyMarkdown)}`.toLowerCase(),
  };
}

export function buildDocsData(rootDir = DEFAULT_ROOT) {
  const outFile = path.join(rootDir, 'src', 'data', 'kbData.json');
  const modules = [];
  const articles = [];
  const allDiagrams = [];
  const allImages = [];
  const urlSlugToArticleId = {};
  const titleToArticleId = {};

  for (const cfg of MODULES_CONFIG) {
    const fullPath = path.join(rootDir, cfg.file);
    if (!fs.existsSync(fullPath)) {
      throw new Error(`Missing module file: ${fullPath}`);
    }
    const content = fs.readFileSync(fullPath, 'utf8');
    const blocks = content.split(/(?=^## \d+\. )/m).slice(1);
    const modArticles = [];

    for (const block of blocks) {
      const parsed = parseArticleSection(block, cfg);
      if (!parsed) continue;
      modArticles.push({
        id: parsed.id,
        slug: parsed.slug,
        number: parsed.number,
        title: parsed.title,
        lastUpdated: parsed.lastUpdated,
        summary: parsed.summary,
        screenshotCount: parsed.screenshotCount,
        diagramCount: parsed.diagramCount,
        readMinutes: parsed.readMinutes,
      });
      articles.push(parsed);
      allDiagrams.push(...parsed.diagrams);
      allImages.push(...parsed.images);
      if (parsed.slug) urlSlugToArticleId[parsed.slug] = parsed.id;
      titleToArticleId[parsed.title.toLowerCase()] = parsed.id;
    }

    modules.push({
      slug: cfg.slug,
      name: cfg.name,
      description: cfg.description,
      accent: cfg.accent,
      badge: cfg.badge,
      articleCount: modArticles.length,
      screenshotCount: modArticles.reduce((acc, a) => acc + a.screenshotCount, 0),
      diagramCount: modArticles.reduce((acc, a) => acc + a.diagramCount, 0),
      articles: modArticles,
    });
  }

  const outDir = path.dirname(outFile);
  fs.mkdirSync(outDir, { recursive: true });

  const payload = {
    generatedAt: new Date().toISOString(),
    stats: {
      moduleCount: modules.length,
      articleCount: articles.length,
      screenshotCount: allImages.length,
      diagramCount: allDiagrams.length,
    },
    modules,
    articles,
    allDiagrams,
    allImages,
    urlSlugToArticleId,
    titleToArticleId,
  };

  fs.writeFileSync(outFile, JSON.stringify(payload), 'utf8');
  console.log(
    `[kbData] Generated ${payload.stats.articleCount} articles across ${payload.stats.moduleCount} modules (${payload.stats.screenshotCount} screenshots, ${payload.stats.diagramCount} Mermaid diagrams)`
  );
  return payload;
}

const isDirectRun =
  process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isDirectRun) {
  buildDocsData();
}
