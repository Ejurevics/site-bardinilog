import { describe, expect, it } from 'vitest';
import { emailValido, mascararTelefone, telefoneValido, validarContato } from './validacao';

describe('mascararTelefone', () => {
  it.each([
    ['', ''],
    ['1', '(1'],
    ['11', '(11'],
    ['119', '(11) 9'],
    ['1133334444', '(11) 3333-4444'],
    ['11987654321', '(11) 98765-4321'],
    ['(11) 98765-43210000', '(11) 98765-4321'],
    ['abc11def987654321', '(11) 98765-4321'],
  ])('%s → %s', (entrada, esperado) => {
    expect(mascararTelefone(entrada)).toBe(esperado);
  });
});

describe('telefoneValido', () => {
  it('aceita celular com 9 dígitos e fixo com 8', () => {
    expect(telefoneValido('(11) 98765-4321')).toBe(true);
    expect(telefoneValido('(47) 3333-4444')).toBe(true);
  });

  it('rejeita números incompletos, sem DDD válido ou celular sem 9', () => {
    expect(telefoneValido('(11) 9876-543')).toBe(false);
    expect(telefoneValido('(01) 98765-4321')).toBe(false);
    expect(telefoneValido('(11) 88765-4321')).toBe(false);
  });
});

describe('emailValido', () => {
  it('valida formatos comuns', () => {
    expect(emailValido('contato@empresa.com.br')).toBe(true);
    expect(emailValido('sem-arroba.com')).toBe(false);
    expect(emailValido('a@b')).toBe(false);
  });
});

describe('validarContato', () => {
  const valido = {
    nome: 'Maria',
    email: 'maria@empresa.com.br',
    telefone: '(11) 98765-4321',
    servico: 'Entregas expressas',
    origem: 'São Paulo/SP',
    destino: 'Campinas/SP',
    consentimento: true,
  };

  it('não retorna erros para dados válidos', () => {
    expect(validarContato(valido)).toEqual({});
  });

  it('exige consentimento LGPD', () => {
    expect(validarContato({ ...valido, consentimento: false })).toHaveProperty('consentimento');
  });

  it('aponta todos os obrigatórios vazios', () => {
    expect(Object.keys(validarContato({ consentimento: false })).sort()).toEqual(
      ['consentimento', 'destino', 'email', 'nome', 'origem', 'servico', 'telefone'].sort(),
    );
  });
});
