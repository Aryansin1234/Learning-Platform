import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import mdx from '@mdx-js/rollup';
import remarkGfm from 'remark-gfm';
import rehypeSlug from 'rehype-slug';
import { VitePWA } from 'vite-plugin-pwa';
import fs from 'node:fs';
import path from 'node:path';

const CONTENT = path.resolve('src/content');

// Raw MDX text for search and the interview drill. A `?raw` import would be
// compiled by the MDX plugin, so serve the sources from a virtual module instead.
function mdxRawSources() {
  const id = 'virtual:mdx-raw';
  const resolved = '\0' + id;
  const metaId = 'virtual:mdx-meta';
  const metaResolved = '\0' + metaId;
  const files = () =>
    fs.readdirSync(CONTENT, { withFileTypes: true })
      .filter((d) => d.isDirectory())
      .flatMap((d) =>
        fs.readdirSync(path.join(CONTENT, d.name))
          .filter((f) => f.endsWith('.mdx'))
          .map((f) => path.join(CONTENT, d.name, f))
      );
  return {
    name: 'mdx-raw-sources',
    resolveId: (source) => (source === id ? resolved : source === metaId ? metaResolved : null),
    load(loadId) {
      if (loadId === metaResolved) {
        // Only the `export const meta = {...}` literal of each topic, so the
        // catalog stays tiny and topic bodies can be lazy-loaded.
        const entries = files().map((file) => {
          this.addWatchFile(file);
          const src = fs.readFileSync(file, 'utf8');
          const m = src.match(/^export const meta\s*=\s*(\{[\s\S]*?\n\})\s*;?/m);
          const key = `../content/${path.relative(CONTENT, file).split(path.sep).join('/')}`;
          return `${JSON.stringify(key)}: ${m ? m[1] : '{}'}`;
        });
        return `export default {\n${entries.join(',\n')}\n};`;
      }
      if (loadId !== resolved) return null;
      const out = {};
      for (const file of files()) {
        this.addWatchFile(file);
        out[`../content/${path.relative(CONTENT, file).split(path.sep).join('/')}`] = fs.readFileSync(file, 'utf8');
      }
      return `export default ${JSON.stringify(out)};`;
    },
    handleHotUpdate({ file, server }) {
      if (file.startsWith(CONTENT) && file.endsWith('.mdx')) {
        for (const r of [resolved, metaResolved]) {
          const mod = server.moduleGraph.getModuleById(r);
          if (mod) server.moduleGraph.invalidateModule(mod);
        }
      }
    },
  };
}

// base: './' keeps asset paths relative, so the build works on any
// GitHub Pages repo path (https://<user>.github.io/<repo>/) without config.
export default defineConfig({
  base: './',
  build: { chunkSizeWarningLimit: 2500 },
  plugins: [
    mdxRawSources(),
    { enforce: 'pre', ...mdx({ remarkPlugins: [remarkGfm], rehypePlugins: [rehypeSlug] }) },
    react({ include: /\.(jsx|js|mdx|md)$/ }),
    VitePWA({
      registerType: 'prompt',
      injectRegister: false,
      includeAssets: ['favicon.svg', 'apple-touch-icon.png'],
      manifest: {
        name: 'Systems Notebook',
        short_name: 'Notebook',
        description: 'System design, AI agents, HLD and LLD: diagrams, walkthroughs, simulators and interview drills. Works offline.',
        id: './',
        orientation: 'any',
        categories: ['education', 'productivity'],
        start_url: './',
        scope: './',
        display: 'standalone',
        background_color: '#f5f2ea',
        theme_color: '#f5f2ea',
        icons: [
          { src: 'icons/icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'icons/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        // Precache every page, diagram renderer chunk and icon so the whole notebook reads offline.
        globPatterns: ['**/*.{js,css,html,svg,png,woff2}'],
        maximumFileSizeToCacheInBytes: 8 * 1024 * 1024,
        navigateFallback: 'index.html',
        cleanupOutdatedCaches: true,
        runtimeCaching: [
          {
            urlPattern: ({ url }) => url.origin === 'https://fonts.googleapis.com',
            handler: 'StaleWhileRevalidate',
            options: { cacheName: 'google-fonts-css' },
          },
          {
            urlPattern: ({ url }) => url.origin === 'https://fonts.gstatic.com',
            handler: 'CacheFirst',
            options: { cacheName: 'google-fonts', expiration: { maxEntries: 60, maxAgeSeconds: 60 * 60 * 24 * 365 } },
          },
          {
            urlPattern: ({ url }) => url.origin === 'https://cdn.jsdelivr.net' && url.pathname.includes('@fontsource'),
            handler: 'CacheFirst',
            options: { cacheName: 'fontsource', expiration: { maxEntries: 30, maxAgeSeconds: 60 * 60 * 24 * 365 } },
          },
        ],
      },
    }),
  ],
});
