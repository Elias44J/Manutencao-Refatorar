const pedidos = [];

export function salvarPedido(pedido) {
  pedidos.push(pedido);
}

export function obterPedidos() {
  return [...pedidos];
}

export function resetarPedidos() {
  pedidos.length = 0;
}
