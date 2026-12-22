# Bardini Log — site institucional

Site institucional (vitrine) da transportadora **Bardini Log**: apresenta soluções, frota e
diferenciais e capta pedidos de cotação por formulário e WhatsApp.

Estático, rápido e acessível: Lighthouse 100 em todas as categorias (mobile e desktop) e 0
violações WCAG 2.1 AA no axe, medidos localmente.

## Stack

- [Astro](https://astro.build) 7 com saída estática
- [Tailwind CSS](https://tailwindcss.com) v4 (via `@tailwindcss/vite`)
- TypeScript estrito
- Formulário sem backend via [Web3Forms](https://web3forms.com), com honeypot e hCaptcha
- Hospedagem no Cloudflare Workers (static assets)
- Fontes self-hosted (Inter e Montserrat via `@fontsource-variable`), sem CDN do Google

JavaScript no cliente só no menu mobile e no formulário.

## Requisitos

- Node.js 22.23.4 ou superior (o projeto usa a versão do `.nvmrc`)
- npm 11

## Instalação

```bash
npm ci
cp .env.example .env   # e preencha PUBLIC_WEB3FORMS_KEY
```

## Uso

| Comando                | O que faz                                                 |
| ---------------------- | --------------------------------------------------------- |
| `npm run dev`          | Servidor de desenvolvimento em `http://localhost:4321`    |
| `npm run build`        | `astro check` + build estático em `dist/`                 |
| `npm run preview`      | Serve o build de `dist/` localmente                       |
| `npm run lint`         | ESLint                                                    |
| `npm run format`       | Formata tudo com Prettier                                 |
| `npm run format:check` | Verifica a formatação (usado no CI)                       |
| `npm test`             | Testes unitários (Vitest)                                 |
| `npm run deploy`       | Build + `wrangler deploy` manual (exige `wrangler login`) |

> O deploy normal é automático (ver [Deploy](#deploy)); `npm run deploy` é só para emergências.

## Configuração

| Variável               | Obrigatória | Descrição                                                                                                                                                       |
| ---------------------- | ----------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `PUBLIC_WEB3FORMS_KEY` | Sim (prod.) | Access key do Web3Forms. É pública por natureza (vai no HTML); restrinja o domínio no painel do Web3Forms. Sem ela o formulário avisa que não está configurado. |

### Dados da empresa e conteúdo

Nada de texto da empresa fica espalhado pelos componentes. Para editar:

| Arquivo                    | Conteúdo                                                             |
| -------------------------- | -------------------------------------------------------------------- |
| `src/data/empresa.ts`      | Razão social, CNPJ, telefone, WhatsApp, e-mail, endereço, redes, DPO |
| `src/data/solucoes.ts`     | Cards de soluções                                                    |
| `src/data/frota.ts`        | Veículos (tipo, capacidade kg/m³, uso indicado, foto)                |
| `src/data/diferenciais.ts` | Diferenciais e números                                               |
| `src/data/atuacao.ts`      | Regiões e estados atendidos                                          |
| `src/content/*.md`         | Textos de LGPD e Política de Privacidade                             |

Valores ainda não informados estão como `[PREENCHER]` e aparecem assim no site. O JSON-LD omite
automaticamente os campos pendentes.

### Imagens

- **Fotos da frota:** coloque o arquivo em `src/assets/frota/` e importe em `src/data/frota.ts`.
  O Astro gera WebP responsivo com lazy loading.
- **Logo:**
  - `src/assets/logo-avatar.png`: logo oficial (`Identidade Visual/Logo Bardini Log.png`,
    avatar circular com fundo), usado como logo da empresa no JSON-LD.
  - `src/assets/logo-horizontal.png`: versão horizontal com fundo transparente usada no header e
    no footer. É um recorte das artes; troque por um SVG/PNG transparente vetorizado quando
    houver.
  - Favicons em `public/` gerados a partir do "B" do logo.
- **Imagem de compartilhamento (OG):** `src/assets/og-default.jpg` (1200×630).

## Testes e qualidade

- `npm test`: máscara de telefone e validação do formulário (`src/lib/validacao.test.ts`)
- CI (`.github/workflows/ci.yml`) em todo PR e push para `main`/`develop`: formatação, lint,
  testes e build; revisão de dependências nos PRs
- CodeQL (`.github/workflows/codeql.yml`) e Dependabot (`.github/dependabot.yml`)
- Content Security Policy gerada pelo Astro (`astro.config.mjs`) e cabeçalhos de segurança em
  `public/_headers`

## Deploy

O deploy usa a **integração Git do Cloudflare (Workers Builds)**: a cada push na `main`, o
Cloudflare faz o build e publica. Nenhum token do Cloudflare fica no GitHub.

Configuração única no painel do Cloudflare (**Workers & Pages → Create → Import a repository**):

1. Conecte este repositório e escolha a branch de produção `main`.
2. Comando de build: `npm run build` · Comando de deploy: `npx wrangler deploy`.
3. Em **Build variables**, adicione `PUBLIC_WEB3FORMS_KEY`.
4. O domínio (`bardini.log.br` e `www`) é ligado por `routes` em `wrangler.jsonc`; a zona precisa estar ativa
   na mesma conta do Cloudflare. No painel, uma Redirect Rule leva `www` → raiz.

O comportamento das rotas (`/lgpd` sem `.html`, página 404 com status 404 e cabeçalhos) foi
validado localmente com `wrangler dev`. TODO: validar o primeiro deploy real.

## Estrutura

```text
src/
  assets/       logo, imagem OG, fotos (placeholders) da frota
  components/   Header, Footer, Hero, Solucoes, Frota, Diferenciais, AreaAtuacao,
                Contato, ContatoForm, WhatsAppButton, SEO, ui/
  content/      lgpd.md, privacidade.md
  data/         empresa, solucoes, frota, diferenciais, atuacao, navegacao
  layouts/      BaseLayout, LegalLayout
  lib/          whatsapp, jsonld, validacao (+ testes), formulario-contato
  pages/        index, lgpd, privacidade, 404
  styles/       global.css (tokens do tema Tailwind)
public/         robots.txt, _headers, favicons
```

## Status

Em desenvolvimento. Pendências:

- Dados reais da empresa (`[PREENCHER]`): CNPJ, contatos, endereço, números, área de atuação
- Logo vetorizado (SVG ou PNG transparente) para o header e fotos reais da frota
- Access key do Web3Forms
- Revisão jurídica de `src/content/lgpd.md` e `src/content/privacidade.md`

## Contribuição

Fluxo Git: branches a partir de `develop` (`feat/…`, `fix/…`), Conventional Commits, PR para
`develop` com squash e CI verde; `develop` → `main` por PR com merge commit e tag SemVer.

## Licença

Proprietária. Todos os direitos reservados. Ver [LICENSE](LICENSE).
