import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import {defineConfig} from 'vite';
import {tenantsPlugin} from './tenants-plugin';

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      tenantsPlugin(),
    ],
    // Pre-bundle pre-installed React hook libraries at boot so lazy discovery
    // cannot split React across mismatched .vite/deps hashes.
    optimizeDeps: {
      include: ['react', 'react-dom', 'react-dom/client', 'lucide-react'],
    },
    resolve: {
      dedupe: ['react', 'react-dom'],
    },
    server: {
      // Never serve the password hash to browsers (the first entries are Vite's defaults).
      fs: {deny: ['.env', '.env.*', '*.{crt,pem}', '**/.git/**', 'admin-auth.ts']},
    },
  };
});
