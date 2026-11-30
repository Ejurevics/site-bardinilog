import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/** Textos legais (LGPD e Política de Privacidade) em src/content/*.md */
const legal = defineCollection({
  loader: glob({ base: './src/content', pattern: '*.md' }),
  schema: z.object({
    titulo: z.string(),
    descricao: z.string(),
    atualizadoEm: z.coerce.date(),
    /** Enquanto false, a página mostra um aviso de documento em revisão. */
    revisadoJuridicamente: z.boolean().default(false),
  }),
});

export const collections = { legal };
