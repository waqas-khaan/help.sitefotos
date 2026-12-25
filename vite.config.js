import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs';
import path from 'node:path';

function serveAndCopyRootImages() {
  const imagesDir = path.resolve(process.cwd(), 'images');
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
    name: 'serve-and-copy-root-images',
    configureServer(server) {
      server.middlewares.use(serveMiddleware);
    },
    configurePreviewServer(server) {
      server.middlewares.use(serveMiddleware);
    },
    closeBundle() {
      const distImages = path.resolve(process.cwd(), 'dist', 'images');
      if (fs.existsSync(imagesDir)) {
        fs.cpSync(imagesDir, distImages, { recursive: true });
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
    serveAndCopyRootImages(),
  ],
  publicDir: false,
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    chunkSizeWarningLimit: 2500,
  },
});
