import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs';
import path from 'node:path';

export default defineConfig({
  base: './',
  plugins: [
    react(),
    {
      name: 'dev-webgl-capture-saver',
      configureServer(server) {
        server.middlewares.use('/__dev_capture', (req, res) => {
          if (req.method !== 'POST') {
            res.statusCode = 405;
            res.end('Method Not Allowed');
            return;
          }
          let body = '';
          req.on('data', (chunk) => {
            body += chunk;
          });
          req.on('end', () => {
            try {
              const { name, dataUrl } = JSON.parse(body) as { name: string; dataUrl: string };
              const safeName = path.basename(name);
              const base64 = dataUrl.replace(/^data:image\/png;base64,/, '');
              const outDir = path.resolve(process.cwd(), 'public', 'captures');
              fs.mkdirSync(outDir, { recursive: true });
              fs.writeFileSync(path.join(outDir, safeName), Buffer.from(base64, 'base64'));
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({ ok: true, saved: safeName }));
            } catch (err) {
              res.statusCode = 500;
              res.end(String(err));
            }
          });
        });
      },
    },
  ],
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false,
    chunkSizeWarningLimit: 1000,
  },
});

