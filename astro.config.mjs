// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://bardinilog.com.br',
  output: 'static',
  trailingSlash: 'never',
  // Astro 7 usa regras de espaço do JSX por padrão ('jsx'), que removem espaços entre
  // texto e elementos quando o Prettier quebra a linha. `true` comprime sem perder o espaço visível.
  compressHTML: true,
  build: {
    format: 'file',
  },
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
