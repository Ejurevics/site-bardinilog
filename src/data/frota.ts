import type { ImageMetadata } from 'astro';
import placeholderCarro from '../assets/frota/placeholder-carro.jpg';
import { PREENCHER } from './empresa';

export interface Veiculo {
  /** Tipo do veículo, ex.: "Carro utilitário (Fiat Fiorino)" */
  tipo: string;
  /** Capacidade de carga em kg, ex.: '650' */
  capacidadeKg: string;
  /** Volume útil em m³, ex.: '3,2' */
  capacidadeM3: string;
  /** Para que tipo de carga/serviço é indicado */
  usoIndicado: string;
  foto: ImageMetadata;
  /** Texto alternativo da foto (acessibilidade) */
  fotoAlt: string;
}

/**
 * Frota atual: apenas carros.
 * Para trocar a foto: coloque o arquivo em src/assets/frota/ e importe acima.
 * Para adicionar um veículo: copie um item da lista e ajuste os campos.
 */
export const frota: Veiculo[] = [
  {
    tipo: 'Carro utilitário',
    capacidadeKg: PREENCHER,
    capacidadeM3: PREENCHER,
    usoIndicado:
      'Entregas expressas, documentos, encomendas e cargas leves em rotas urbanas e regionais.',
    foto: placeholderCarro,
    fotoAlt: 'Foto ilustrativa do carro utilitário da Bardini Log',
  },
];
