import { empresa, pendente } from '../data/empresa';

/** Remove chaves com valores ainda não preenchidos para não publicar dados falsos no JSON-LD. */
function limpo<T extends Record<string, unknown>>(obj: T): Partial<T> {
  return Object.fromEntries(
    Object.entries(obj).filter(([, v]) => {
      if (v === undefined || v === null) return false;
      if (typeof v === 'string') return !pendente(v);
      if (Array.isArray(v)) return v.length > 0;
      return true;
    }),
  ) as Partial<T>;
}

export function jsonLdEmpresa(logoUrl: string, imagemUrl: string) {
  const { endereco } = empresa;
  const endereco_ = limpo({
    '@type': 'PostalAddress',
    streetAddress: endereco.logradouro,
    addressLocality: endereco.cidade,
    addressRegion: endereco.uf,
    postalCode: endereco.cep,
    addressCountry: 'BR',
  });

  return {
    '@context': 'https://schema.org',
    ...limpo({
      '@type': 'LocalBusiness',
      '@id': `${empresa.site}/#empresa`,
      name: empresa.nome,
      legalName: empresa.razaoSocial,
      taxID: empresa.cnpj,
      slogan: empresa.slogan,
      description: empresa.descricao,
      url: empresa.site,
      logo: logoUrl,
      image: imagemUrl,
      telephone: empresa.telefone.e164,
      email: empresa.email,
      // Só publica o endereço quando houver ao menos a cidade
      address: pendente(endereco.cidade) ? undefined : endereco_,
      sameAs: empresa.redes.map((r) => r.url).filter((u) => !pendente(u)),
    }),
  };
}
