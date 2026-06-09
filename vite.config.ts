import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig, loadEnv} from 'vite';

export default defineConfig(({mode}) => {
  const env = loadEnv(mode, '.', '');
  return {
    plugins: [react(), tailwindcss()],
    define: {
      'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY),
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
    },
    build: {
      target: 'esnext',
      minify: 'esbuild',
      cssMinify: true,
      cssCodeSplit: false, // Bundle style rules in a single stylesheet to remove multiple CSS blocks
      assetsInlineLimit: 8192, // Inline smaller local assets as Base64 to skip separate request handshakes
      chunkSizeWarningLimit: 1000,
    },
    esbuild: {
      legalComments: 'none',
      drop: ['debugger', 'console'], // Clean up debug loggers to squeeze JS payload further
      minifySyntax: true,
      minifyWhitespace: true,
      minifyIdentifiers: true,
    },
  };
});
