import type { IconName } from '../components/ui/icons';

export interface Solucao {
  titulo: string;
  descricao: string;
  icone: IconName;
}

/** Soluções conforme a identidade visual ("Soluções logísticas pensadas para o seu negócio"). */
export const solucoes: Solucao[] = [
  {
    titulo: 'Entregas expressas',
    descricao:
      'Para cargas urgentes que não podem esperar: coleta rápida e entrega no menor prazo possível.',
    icone: 'package-fast',
  },
  {
    titulo: 'Transporte dedicado',
    descricao:
      'Veículo exclusivo para a sua carga, sem paradas de terceiros, com mais controle e segurança.',
    icone: 'car',
  },
  {
    titulo: 'Coletas e distribuição',
    descricao:
      'Coletamos no seu fornecedor ou centro de distribuição e entregamos nos seus clientes finais.',
    icone: 'boxes',
  },
  {
    titulo: 'Rotas empresariais',
    descricao:
      'Rotas programadas e recorrentes entre unidades, filiais e parceiros, com previsibilidade.',
    icone: 'route',
  },
  {
    titulo: 'Intermediação de fretes',
    descricao:
      'Quando a demanda pede outro porte de veículo, conectamos sua carga a parceiros de confiança.',
    icone: 'handshake',
  },
];
