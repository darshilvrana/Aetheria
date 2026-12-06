import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_IMAGES_DIR = path.resolve(__dirname, '../images');

function aetheriaRootImagesPlugin() {
  const mimeByExt = {
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.png': 'image/png',
    '.webp': 'image/webp',
    '.svg': 'image/svg+xml',
  };

  return {
    name: 'aetheria-root-images',
    configureServer(server) {
      server.middlewares.use('/images', (req, res, next) => {
        const cleanUrl = (req.url || '/').split('?')[0].replace(/^\/+/, '');
        const target = path.resolve(ROOT_IMAGES_DIR, cleanUrl);
        if (!target.startsWith(ROOT_IMAGES_DIR) || !fs.existsSync(target) || fs.statSync(target).isDirectory()) {
          return next();
        }
        const ext = path.extname(target).toLowerCase();
        res.setHeader('Content-Type', mimeByExt[ext] || 'application/octet-stream');
        fs.createReadStream(target).pipe(res);
      });
    },
    closeBundle() {
      const charSrc = path.join(ROOT_IMAGES_DIR, 'characters');
      const distCharDest = path.resolve(__dirname, './dist/images/characters');
      if (fs.existsSync(charSrc)) {
        for (const sub of ['icons', 'full-body']) {
          const fromDir = path.join(charSrc, sub);
          const toDir = path.join(distCharDest, sub);
          if (fs.existsSync(fromDir)) {
            fs.mkdirSync(toDir, { recursive: true });
            fs.cpSync(fromDir, toDir, { recursive: true, force: true });
          }
        }
      }

      const relSrc = path.join(ROOT_IMAGES_DIR, 'reliquary');
      const distRelDest = path.resolve(__dirname, './dist/images/reliquary');
      if (fs.existsSync(relSrc)) {
        fs.mkdirSync(distRelDest, { recursive: true });
        fs.cpSync(relSrc, distRelDest, {
          recursive: true,
          force: true,
          filter: (srcPath) => !srcPath.toLowerCase().endsWith('.json'),
        });
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), aetheriaRootImagesPlugin()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  build: {
    target: 'es2020',
    cssCodeSplit: true,
    chunkSizeWarningLimit: 1200,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('three') || id.includes('@react-three')) {
              return 'three-vendor';
            }
            if (id.includes('framer-motion')) {
              return 'motion-vendor';
            }
            if (id.includes('lucide-react')) {
              return 'icons-vendor';
            }
            if (id.includes('react') || id.includes('react-dom') || id.includes('react-router-dom')) {
              return 'react-vendor';
            }
          }
        },
      },
    },
  },
  server: {
    port: 3000,
    open: false,
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true,
      },
    },
  },
});
