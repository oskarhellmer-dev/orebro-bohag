import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  site: 'https://oskarhellmer-dev.github.io',
  base: '/orebro-bohag',
  trailingSlash: 'always',
  integrations: [tailwind()],
});
