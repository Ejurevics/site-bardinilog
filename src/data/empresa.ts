/**
 * Dados institucionais da Bardini Log — fonte única para todo o site.
 *
 * Tudo marcado com PREENCHER ainda não foi informado pela empresa e
 * aparece assim no site até ser substituído. Não invente valores aqui.
 */

export const PREENCHER = '[PREENCHER]';

/** Retorna true se o valor ainda é um placeholder (vazio ou contém "[PREENCHER"). */
export const pendente = (valor: string | undefined | null): boolean =>
  !valor || valor.includes('[PREENCHER') || valor.includes('DDDNUMERO');

export interface RedeSocial {
  nome: 'Instagram' | 'Facebook' | 'LinkedIn' | 'YouTube' | 'TikTok';
  url: string;
}

export const empresa = {
  nome: 'Bardini Log',
  assinatura: 'Soluções logísticas',
  slogan: 'Movendo negócios. Conectando destinos.',
  chamada: 'Seu negócio em movimento.',
  descricao:
    'Transportadora com entregas expressas, transporte dedicado, coletas e distribuição para empresas. Agilidade, responsabilidade e atendimento personalizado.',

  /** CNPJ ainda não emitido: preencher razão social e CNPJ quando existirem. */
  razaoSocial: PREENCHER,
  cnpj: PREENCHER,

  site: 'https://bardinilog.com.br',

  telefone: {
    /** Como aparece no site, ex.: (11) 3333-4444 */
    exibicao: '(11) 96947-3371',
    /** Formato E.164 para links tel:, ex.: +551133334444 */
    e164: '+5511969473371',
  },

  whatsapp: {
    /** Só dígitos: 55 + DDD + número, ex.: 5511999998888 */
    numero: '5511969473371',
    exibicao: '(11) 96947-3371',
    mensagemPadrao: 'Olá! Vim pelo site e gostaria de uma cotação.',
  },

  email: 'bardinilogsolucoeslogisticas@gmail.com',

  endereco: {
    logradouro: PREENCHER,
    bairro: PREENCHER,
    cidade: PREENCHER,
    uf: PREENCHER,
    cep: PREENCHER,
  },

  horarioAtendimento: PREENCHER,

  /** Adicione as redes quando existirem; itens com URL pendente não são exibidos. */
  redes: [] as RedeSocial[],

  /** Encarregado pelo tratamento de dados pessoais (LGPD, art. 41). */
  encarregado: {
    nome: PREENCHER,
    email: PREENCHER,
  },
} as const;

export type Empresa = typeof empresa;
