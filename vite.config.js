import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs';
import path from 'node:path';
import { buildDocsData } from './scripts/build-docs-data.mjs';

function docsAssetsAndDataPlugin() {
  let projectRoot = process.cwd();
  const mimeTypes = {
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.webp': 'image/webp',
    '.svg': 'image/svg+xml',
    '.gif': 'image/gif',
  };

  function serveMiddleware(req, res, next) {
    if (!req.url || !req.url.startsWith('/images/')) return next();
    const imagesDir = path.resolve(projectRoot, 'images');
    const cleanRel = decodeURIComponent(req.url.split('?')[0].replace(/^\/images\//, ''));
    const filePath = path.resolve(imagesDir, cleanRel);
    if (!filePath.startsWith(imagesDir + path.sep) || !fs.existsSync(filePath)) {
      return next();
    }
    const ext = path.extname(filePath).toLowerCase();
    res.setHeader('Content-Type', mimeTypes[ext] || 'application/octet-stream');
    fs.createReadStream(filePath).pipe(res);
  }

  return {
    name: 'docs-assets-and-data',
    configResolved(config) {
      projectRoot = config.root;
      buildDocsData(projectRoot);
    },
    configureServer(server) {
      server.middlewares.use(serveMiddleware);
    },
    configurePreviewServer(server) {
      server.middlewares.use(serveMiddleware);
    },
    closeBundle() {
      const imagesDir = path.resolve(projectRoot, 'images');
      const distImages = path.resolve(projectRoot, 'dist', 'images');
      if (fs.existsSync(imagesDir)) {
        fs.cpSync(imagesDir, distImages, { recursive: true, force: true });
      }
    },
  };
}

export default defineConfig({
  plugins: [
    react({
      babel: {
        babelrc: false,
        configFile: false,
      },
    }),
    docsAssetsAndDataPlugin(),
  ],
  publicDir: false,
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    chunkSizeWarningLimit: 2500,
    rollupOptions: {
      output: {
        manualChunks(id) {
          const norm = id.replace(/\\/g, '/');
          if (norm.includes('/src/data/kbData.json')) return 'kb-data';
          if (norm.includes('/node_modules/react-dom/') || norm.includes('/node_modules/react/')) {
            return 'react-vendor';
          }
          if (norm.includes('/node_modules/react-markdown/') || norm.includes('/node_modules/remark-')) {
            return 'markdown-vendor';
          }
        },
      },
    },
  },
});
