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
  // CSP via <meta> com hashes dos scripts/estilos do Astro. Terceiros liberados só
  // para o formulário: Web3Forms (envio + script do captcha) e hCaptcha.
  security: {
    csp: {
      directives: [
        "default-src 'self'",
        "img-src 'self' data:",
        "font-src 'self'",
        "connect-src 'self' https://api.web3forms.com https://hcaptcha.com https://*.hcaptcha.com",
        'frame-src https://hcaptcha.com https://*.hcaptcha.com',
        "form-action 'self' https://api.web3forms.com",
        "base-uri 'self'",
        "object-src 'none'",
      ],
      scriptDirective: {
        resources: [
          "'self'",
          'https://web3forms.com',
          'https://hcaptcha.com',
          'https://*.hcaptcha.com',
        ],
      },
      styleDirective: {
        resources: ["'self'", 'https://hcaptcha.com', 'https://*.hcaptcha.com'],
      },
    },
  },
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
