import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import cloudflare from '@astrojs/cloudflare';

// Press runs on Cloudflare WORKERS (migrated from Pages 2026-06). Since Astro 7 /
// adapter v15 the Worker config is cloudflare.config.ts (not wrangler.toml) and
// the build writes .cloudflare/output, deployed with `cf deploy`. Route handlers read
// D1 / R2 / other bindings via `import { env } from 'cloudflare:workers'`
// (see src/lib/env.ts). SSR "server" output; content collections still
// prerender at build time. imageService 'compile' keeps build-time image
// optimization (no runtime IMAGES binding needed).
export default defineConfig({
  site: 'https://press.finnoybu.org',
  trailingSlash: 'never',
  output: 'server',
  adapter: cloudflare({
    imageService: 'compile',
  }),
  build: {
    format: 'directory',
  },
  integrations: [
    sitemap({
      // Per-visitor pages (sign-in, cart, post-checkout) have nothing to index.
      filter: (page) =>
        !/\/(account|cart|shop\/success)\/?$/.test(page) && !/\/subscribe\//.test(page),
    }),
  ],
});
