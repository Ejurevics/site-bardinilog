import { mascararTelefone, validarContato } from './validacao';

const ENDPOINT = 'https://api.web3forms.com/submit';
const HCAPTCHA_SCRIPT = 'https://web3forms.com/client/script.js';

/** Carrega o hCaptcha do Web3Forms só quando necessário (preserva desempenho e privacidade). */
function carregarCaptcha() {
  if (document.querySelector(`script[src="${HCAPTCHA_SCRIPT}"]`)) return;
  const s = document.createElement('script');
  s.src = HCAPTCHA_SCRIPT;
  s.async = true;
  s.defer = true;
  document.head.appendChild(s);
}

export function iniciarFormularioContato() {
  const form = document.querySelector<HTMLFormElement>('#form-contato');
  if (!form) return;

  const status = form.querySelector<HTMLElement>('[data-status]')!;
  const botao = form.querySelector<HTMLButtonElement>('[data-enviar]')!;
  const botaoTexto = form.querySelector<HTMLElement>('[data-enviar-texto]')!;
  const botaoIcone = form.querySelector<HTMLElement>('[data-enviar-icone]')!;
  const telefone = form.querySelector<HTMLInputElement>('[data-mascara-telefone]');

  telefone?.addEventListener('input', () => {
    telefone.value = mascararTelefone(telefone.value);
  });

  form.addEventListener('focusin', carregarCaptcha, { once: true });
  form.addEventListener('pointerenter', carregarCaptcha, { once: true });

  const mostrarErro = (campo: string, msg?: string) => {
    const el = form.querySelector<HTMLElement>(`#${campo}-erro`);
    const input = form.querySelector<HTMLElement>(`#${campo}`);
    if (el) {
      el.textContent = msg ?? '';
      el.hidden = !msg;
    }
    if (input) input.setAttribute('aria-invalid', msg ? 'true' : 'false');
  };

  const mostrarStatus = (tipo: 'sucesso' | 'erro', mensagem?: string) => {
    const tpl = document.querySelector<HTMLTemplateElement>(`#tpl-${tipo}`);
    if (!tpl) return;
    const node = tpl.content.cloneNode(true) as DocumentFragment;
    const alvo = node.querySelector('[data-mensagem]');
    if (alvo && mensagem) alvo.textContent = mensagem;
    status.replaceChildren(node);
  };

  const setCarregando = (carregando: boolean) => {
    botao.disabled = carregando;
    botao.setAttribute('aria-busy', String(carregando));
    botaoIcone.hidden = !carregando;
    botaoTexto.textContent = carregando ? 'Enviando…' : 'Enviar solicitação';
  };

  // Remove o erro assim que o campo é corrigido. Não usa focusout: esconder a mensagem
  // ao perder o foco desloca o layout entre o mousedown e o mouseup e o clique seguinte se perde.
  const revalidar = (e: Event) => {
    const alvo = e.target as HTMLInputElement;
    if (!alvo.id || alvo.getAttribute('aria-invalid') !== 'true') return;
    const erros = validarContato(lerCampos(form));
    if (!erros[alvo.id]) mostrarErro(alvo.id);
  };
  form.addEventListener('input', revalidar);
  form.addEventListener('change', revalidar);

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    status.replaceChildren();

    const campos = lerCampos(form);
    const erros = validarContato(campos);
    for (const id of [
      'nome',
      'email',
      'telefone',
      'servico',
      'origem',
      'destino',
      'consentimento',
    ]) {
      mostrarErro(id, erros[id]);
    }

    const primeiro = Object.keys(erros)[0];
    if (primeiro) {
      form.querySelector<HTMLElement>(`#${primeiro}`)?.focus();
      return;
    }

    if (!form.dataset.accessKey) {
      mostrarStatus('erro', 'O formulário ainda não está configurado. Fale conosco pelo WhatsApp.');
      return;
    }

    const dados = Object.fromEntries(new FormData(form));
    const captcha = String(dados['h-captcha-response'] ?? '');
    if (document.querySelector('.h-captcha iframe') && !captcha) {
      mostrarErro('captcha', 'Confirme que você não é um robô.');
      return;
    }
    mostrarErro('captcha');

    setCarregando(true);
    try {
      const resp = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(dados),
      });
      const json = (await resp.json().catch(() => ({}))) as { success?: boolean; message?: string };

      if (resp.ok && json.success) {
        form.reset();
        mostrarStatus('sucesso');
      } else {
        mostrarStatus(
          'erro',
          `Não foi possível enviar agora${json.message ? ` (${json.message})` : ''}. Tente novamente ou fale conosco pelo WhatsApp.`,
        );
      }
    } catch {
      mostrarStatus('erro', 'Falha de conexão. Verifique sua internet e tente novamente.');
    } finally {
      setCarregando(false);
      // hCaptcha precisa ser refeito a cada envio
      (window as unknown as { hcaptcha?: { reset: () => void } }).hcaptcha?.reset();
    }
  });
}

function lerCampos(form: HTMLFormElement) {
  const v = (n: string) => (form.elements.namedItem(n) as HTMLInputElement | null)?.value ?? '';
  return {
    nome: v('nome'),
    email: v('email'),
    telefone: v('telefone'),
    servico: v('servico'),
    origem: v('origem'),
    destino: v('destino'),
    consentimento:
      (form.elements.namedItem('consentimento_lgpd') as HTMLInputElement | null)?.checked ?? false,
  };
}
