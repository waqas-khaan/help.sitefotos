# Sitefotos Urdglish Visual Knowledge Base

Interactive documentation web app built with React, Vite, `react-markdown`, `remark-gfm`, and Mermaid (`^11.4.1`) from the 6 Sitefotos Urdglish markdown modules and annotated screenshots.

## Coverage

- **6 Modules** (`getting-started.md`, `chris-flows.md`, `onboarding-guides.md`, `general.md`, `mobile-app.md`, `new-releases-and-updates.md`)
- **93 Step-by-Step Urdglish Guides**
- **90 Interactive Mermaid Flowcharts** (`flowchart TD` / `flowchart LR`)
- **291 UI Screenshots** (`/images/...`) & **3 Official Chris Flows PDFs** (`/pdfs/chris-flows/...`)

## Quick Start

```bash
npm install
npm run dev       # Builds src/data/kbData.json and starts http://localhost:5173
```

## Production Build

```bash
npm run build     # Outputs static bundle + copied images/ into dist/
npm run preview   # Serves dist/ locally on http://localhost:4173
```
