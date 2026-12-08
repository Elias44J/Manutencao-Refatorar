import { describe, it, expect, beforeEach } from 'vitest';
import { criarPedido, listarPedidos, limparPedidos } from '../src/pedidos.js';

describe('QuickOrder - Módulo de Pedidos', () => {
  beforeEach(() => {
    limparPedidos();
  });

  it('deve calcular corretamente um pedido comum válido com frete padrão', () => {
    const itens = [{ preco: 50, quantidade: 2 }];
    const resultado = criarPedido('João', 'comum', itens, null, false);

    expect(resultado).toEqual({ sucesso: true, total: 110 });
    expect(listarPedidos()).toHaveLength(1);
  });

  it('deve aplicar 10% de desconto para cliente premium', () => {
    const itens = [{ preco: 100, quantidade: 1 }];
    const resultado = criarPedido('Maria', 'premium', itens, null, false);

    expect(resultado).toEqual({ sucesso: true, total: 100 });
  });

  it('deve aplicar 20% de desconto com o cupom BLACK20 e frete expresso', () => {
    const itens = [{ preco: 100, quantidade: 1 }];
    const resultado = criarPedido('Carlos', 'comum', itens, 'BLACK20', true);

    expect(resultado).toEqual({ sucesso: true, total: 105 });
  });

  it('deve aplicar apenas o maior desconto (20%) quando cliente premium usa BLACK20', () => {
    const itens = [{ preco: 100, quantidade: 1 }];
    const resultado = criarPedido('Ana', 'premium', itens, 'BLACK20', false);

    expect(resultado).toEqual({ sucesso: true, total: 90 });
  });

  it('deve rejeitar pedido sem itens e não registrar no armazenamento', () => {
    expect(() => criarPedido('Lucas', 'comum', [], null, false)).toThrow(
      'Pedido inválido: o pedido deve possuir pelo menos um item.'
    );
    expect(listarPedidos()).toHaveLength(0);
  });

  it('deve rejeitar item com preço menor ou igual a zero', () => {
    const itens = [{ preco: -10, quantidade: 2 }];
    expect(() => criarPedido('Pedro', 'comum', itens, null, false)).toThrow(
      'Item inválido: o preço deve ser um número maior que zero.'
    );
    expect(listarPedidos()).toHaveLength(0);
  });

  it('deve rejeitar item com quantidade menor ou igual a zero', () => {
    const itens = [{ preco: 20, quantidade: 0 }];
    expect(() => criarPedido('Pedro', 'comum', itens, null, false)).toThrow(
      'Item inválido: a quantidade deve ser um número maior que zero.'
    );
    expect(listarPedidos()).toHaveLength(0);
  });

  it('deve arredondar o total para duas casas decimais', () => {
    const itens = [{ preco: 33.333, quantidade: 1 }];
    const resultado = criarPedido('Beatriz', 'premium', itens, null, false);

    expect(resultado).toEqual({ sucesso: true, total: 40 });
  });
});
