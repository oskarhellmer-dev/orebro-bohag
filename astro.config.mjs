import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  site: 'https://varmlandswebb.se',
  base: '/demos/orebro-bohag/',
  trailingSlash: 'always',
  integrations: [tailwind()],
});
