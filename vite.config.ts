import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    allowedHosts: ['.ngrok-free.app', '.loca.lt', '.cloudpub.ru'],
    cors: true,
    headers: {
      'ngrok-skip-browser-warning': 'true',
    },
  },
});
