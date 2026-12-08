import { validarPedido } from './validacao.js';
import { calcularTotalPedido } from './calculo.js';
import { salvarPedido, obterPedidos, resetarPedidos } from './repositorio.js';

export function criarPedido(cliente, tipoCliente, itens, cupom, expresso) {
  validarPedido(cliente, itens);

  const total = calcularTotalPedido(itens, tipoCliente, cupom, expresso);

  const pedido = {
    cliente,
    tipoCliente,
    itens,
    cupom,
    expresso: Boolean(expresso),
    total,
  };

  salvarPedido(pedido);

  return { sucesso: true, total: pedido.total };
}

export function listarPedidos() {
  return obterPedidos();
}

export function limparPedidos() {
  resetarPedidos();
}
