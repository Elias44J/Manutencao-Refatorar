export function validarPedido(cliente, itens) {
  if (!cliente || typeof cliente !== 'string' || cliente.trim() === '') {
    throw new Error('Cliente inválido: informe o nome do cliente.');
  }

  if (!Array.isArray(itens) || itens.length === 0) {
    throw new Error('Pedido inválido: o pedido deve possuir pelo menos um item.');
  }

  for (const item of itens) {
    if (!item || typeof item !== 'object') {
      throw new Error('Item inválido no pedido.');
    }

    if (typeof item.preco !== 'number' || Number.isNaN(item.preco) || item.preco <= 0) {
      throw new Error('Item inválido: o preço deve ser um número maior que zero.');
    }

    if (typeof item.quantidade !== 'number' || Number.isNaN(item.quantidade) || item.quantidade <= 0) {
      throw new Error('Item inválido: a quantidade deve ser um número maior que zero.');
    }
  }
}
