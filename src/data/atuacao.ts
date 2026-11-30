import { PREENCHER } from './empresa';

export interface Regiao {
  nome: string;
  /** Siglas das UFs atendidas na região, ex.: ['SP', 'RJ'] */
  estados: string[];
  detalhe?: string;
}

export const atuacao = {
  resumo: PREENCHER,
  regioes: [
    {
      nome: PREENCHER,
      estados: [PREENCHER],
      detalhe: 'Ex.: capital e região metropolitana, interior, rotas sob consulta.',
    },
  ] as Regiao[],
  observacao: 'Atende outra região? Fale com a gente: avaliamos rotas sob consulta.',
};
