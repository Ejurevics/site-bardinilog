import { empresa } from '../data/empresa';

/** Monta o link wa.me com a mensagem codificada. */
export function linkWhatsApp(mensagem: string = empresa.whatsapp.mensagemPadrao): string {
  return `https://wa.me/${empresa.whatsapp.numero}?text=${encodeURIComponent(mensagem)}`;
}
