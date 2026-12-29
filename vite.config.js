import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// The ticker reads the headlines of reineke-technik.de. Browsers may not do that from another address yet,
// so the local servers pass the request on.
const proxy = { '/api/news': { target: 'https://www.reineke-technik.de', changeOrigin: true } };

export default defineConfig({
  plugins: [react()],
  base: '/',
  build: { manifest: true },
  server: { proxy },
  preview: { proxy },
});
