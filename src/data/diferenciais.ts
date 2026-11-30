import type { IconName } from '../components/ui/icons';
import { PREENCHER } from './empresa';

export interface Diferencial {
  titulo: string;
  descricao: string;
  icone: IconName;
}

/** Diferenciais conforme a identidade visual ("Nosso diferencial"). */
export const diferenciais: Diferencial[] = [
  {
    titulo: 'Agilidade',
    descricao: 'Resposta rápida na cotação e na operação, do primeiro contato à entrega.',
    icone: 'zap',
  },
  {
    titulo: 'Responsabilidade',
    descricao: 'Cuidado com a sua carga em cada etapa, como se fosse nossa.',
    icone: 'shield-check',
  },
  {
    titulo: 'Compromisso',
    descricao: 'Prazo combinado é prazo cumprido.',
    icone: 'handshake',
  },
  {
    titulo: 'Comunicação transparente',
    descricao: 'Você sabe onde a carga está e é avisado de qualquer imprevisto.',
    icone: 'message',
  },
  {
    titulo: 'Atendimento personalizado',
    descricao: 'Um contato direto que conhece a sua operação, sem central impessoal.',
    icone: 'headset',
  },
];

export interface Numero {
  valor: string;
  rotulo: string;
}

/**
 * Números da empresa. Preencha com dados reais e verificáveis
 * (ex.: valor: '+500', rotulo: 'entregas por mês').
 */
export const numeros: Numero[] = [
  { valor: PREENCHER, rotulo: 'anos de mercado' },
  { valor: PREENCHER, rotulo: 'cidades atendidas' },
  { valor: PREENCHER, rotulo: 'entregas por mês' },
  { valor: PREENCHER, rotulo: 'rastreamento' },
];
