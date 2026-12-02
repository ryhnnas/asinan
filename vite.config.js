import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    assetsDir: 'aset',
    rollupOptions: {
      output: {
        assetFileNames: (assetInfo) => {
          const fileName = assetInfo.names?.[0] || assetInfo.name || '';
          if (/\.(png|jpe?g|webp|svg|gif|ico)$/i.test(fileName)) {
            return 'aset/[name][extname]';
          }
          return 'aset/[name]-[hash][extname]';
        },
        chunkFileNames: 'aset/[name]-[hash].js',
        entryFileNames: 'aset/[name]-[hash].js',
      },
    },
  },
});
