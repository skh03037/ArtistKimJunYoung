import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  site: 'https://kimjunyoung.kro.kr',
  output: 'static',
  trailingSlash: 'always',
  integrations: [tailwind()],
  build: {
    format: 'directory',
  },
});
