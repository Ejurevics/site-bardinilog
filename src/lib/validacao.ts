/** Funções puras de máscara e validação do formulário (testadas em validacao.test.ts). */

/** Aplica a máscara de telefone brasileiro: (00) 0000-0000 ou (00) 00000-0000. */
export function mascararTelefone(valor: string): string {
  const d = valor.replace(/\D/g, '').slice(0, 11);
  if (d.length === 0) return '';
  if (d.length <= 2) return `(${d}`;
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
}

/** Telefone válido: DDD (11–99) + 8 dígitos (fixo) ou 9 dígitos começando com 9 (celular). */
export function telefoneValido(valor: string): boolean {
  const d = valor.replace(/\D/g, '');
  if (!/^[1-9][1-9]/.test(d)) return false;
  if (d.length === 10) return /^[2-5]/.test(d.slice(2));
  if (d.length === 11) return d[2] === '9';
  return false;
}

export function emailValido(valor: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(valor.trim());
}

export type Campos = Record<string, string | boolean>;

/** Valida os campos e devolve um mapa campo → mensagem de erro (vazio se tudo ok). */
export function validarContato(c: Campos): Record<string, string> {
  const erros: Record<string, string> = {};
  const txt = (k: string) => (typeof c[k] === 'string' ? (c[k] as string).trim() : '');

  if (txt('nome').length < 2) erros.nome = 'Informe seu nome.';
  if (!txt('email')) erros.email = 'Informe seu e-mail.';
  else if (!emailValido(txt('email')))
    erros.email = 'Informe um e-mail válido, ex.: nome@empresa.com.br';
  if (!txt('telefone')) erros.telefone = 'Informe um telefone ou WhatsApp.';
  else if (!telefoneValido(txt('telefone')))
    erros.telefone = 'Informe um telefone válido com DDD, ex.: (11) 98765-4321';
  if (!txt('servico')) erros.servico = 'Selecione o tipo de serviço.';
  if (!txt('origem')) erros.origem = 'Informe a cidade/UF de origem.';
  if (!txt('destino')) erros.destino = 'Informe a cidade/UF de destino.';
  if (c.consentimento !== true)
    erros.consentimento = 'É preciso concordar com a Política de Privacidade para enviar.';

  return erros;
}
