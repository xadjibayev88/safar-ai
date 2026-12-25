import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Har bir build'ning o'z versiyasi: ilova yangi versiyani o'zi aniqlab, yangilanadi.
const BUILD = new Date().toISOString().replace(/[-:.TZ]/g, '').slice(0, 14);

export default defineConfig({
  base: './',
  define: { __BUILD__: JSON.stringify(BUILD) },
  plugins: [
    react(),
    {
      name: 'voila-version',
      generateBundle() {
        this.emitFile({ type: 'asset', fileName: 'version.json', source: JSON.stringify({ build: BUILD }) });
      },
    },
    {
      // Ilova kodi (boot) kursdan keyin ishga tushadi, lekin yuklanishi darhol boshlansin: aks holda ketma-ket kutiladi.
      name: 'safar-boot-preload',
      transformIndexHtml: {
        order: 'post',
        handler(_html: string, ctx: { bundle?: Record<string, { type: string; name?: string; fileName: string }> }) {
          const boot = Object.values(ctx.bundle ?? {}).find((c) => c.type === 'chunk' && c.name === 'boot');
          return boot ? [{ tag: 'link', attrs: { rel: 'modulepreload', crossorigin: true, href: `./${boot.fileName}` }, injectTo: 'head' }] : [];
        },
      },
    },
  ],
  server: { proxy: { '/api': 'http://localhost:8787' } },
  test: { environment: 'node', setupFiles: ['./src/test-setup.ts'] },
} as any);
