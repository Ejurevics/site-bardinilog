export interface LinkNav {
  rotulo: string;
  href: string;
}

/** Links do menu principal (âncoras da página inicial). */
export const navegacao: LinkNav[] = [
  { rotulo: 'Soluções', href: '/#solucoes' },
  { rotulo: 'Frota', href: '/#frota' },
  { rotulo: 'Diferenciais', href: '/#diferenciais' },
  { rotulo: 'Contato', href: '/#contato' },
];

export const linksLegais: LinkNav[] = [
  { rotulo: 'LGPD', href: '/lgpd' },
  { rotulo: 'Política de Privacidade', href: '/privacidade' },
];

export const ctaCotacao: LinkNav = { rotulo: 'Solicitar cotação', href: '/#contato' };
