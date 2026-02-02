/* eslint-disable @typescript-eslint/no-explicit-any */
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import type { Connect } from 'vite';
import fs from 'fs';
import path from 'path';

function bitrix24PostHandler(): { name: string; configureServer: (server: any) => void } {
  return {
    name: 'bitrix24-post-handler',
    configureServer(server: any) {
      server.middlewares.use(
        (req: Connect.IncomingMessage, res: any, next: Connect.NextFunction) => {
          if (req.method === 'POST' && req.url?.startsWith('/')) {
            const indexPath = path.resolve(server.config.root, 'index.html');
            const html = fs.readFileSync(indexPath, 'utf-8');

            server.transformIndexHtml(req.url, html).then((transformedHtml: string) => {
              res.setHeader('Content-Type', 'text/html');
              res.setHeader('Content-Security-Policy', 'frame-ancestors *');
              res.end(transformedHtml);
            });
            return;
          }
          next();
        },
      );
    },
  };
}

export default defineConfig({
  plugins: [bitrix24PostHandler(), react()],
  server: {
    port: 3000,
    host: true,
    allowedHosts: ['.ngrok-free.app', '.loca.lt', '.cloudpub.ru'],
    cors: true,
    headers: {
      'ngrok-skip-browser-warning': 'true',
      'Content-Security-Policy': 'frame-ancestors *',
    },
  },
});
