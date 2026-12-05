import cloudflare from '@astrojs/cloudflare';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';
import { site } from './src/site/content';

const includeGallery = process.env['GALLERY'] === '1';

export default defineConfig({
  site: site.url,
  output: 'static',
  adapter: cloudflare({ imageService: 'compile' }),
  session: false,
  integrations: [
    react(),
    sitemap({ filter: (page) => !page.includes('/gallery') }),
    {
      name: 'component-gallery',
      hooks: {
        'astro:config:setup': ({ command, injectRoute }) => {
          if (command === 'dev' || includeGallery) {
            injectRoute({ pattern: '/gallery', entrypoint: './src/gallery/Gallery.astro' });
          }
        },
      },
    },
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
