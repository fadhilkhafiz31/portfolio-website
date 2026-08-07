// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  integrations: [sitemap()],
  // Update this once you buy a domain (Namecheap/GoDaddy).
  // Until then the Vercel preview URL works fine.
  site: 'https://fadhilkhafiz.dev',
  markdown: {
    shikiConfig: {
      theme: 'github-dark-dimmed',
      wrap: true,
    },
  },
});
