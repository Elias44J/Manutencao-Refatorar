const DESCONTO_PREMIUM = 0.10;
const DESCONTO_CUPOM_BLACK20 = 0.20;
const FRETE_PADRAO = 10.00;
const FRETE_EXPRESSO = 25.00;

export function calcularSubtotal(itens) {
  return itens.reduce((acc, item) => acc + item.preco * item.quantidade, 0);
}

export function obterMaiorDesconto(tipoCliente, cupom) {
  const descontosAplicaveis = [0];

  if (tipoCliente === 'premium') {
    descontosAplicaveis.push(DESCONTO_PREMIUM);
  }

  if (cupom === 'BLACK20') {
    descontosAplicaveis.push(DESCONTO_CUPOM_BLACK20);
  }

  return Math.max(...descontosAplicaveis);
}

export function calcularFrete(expresso) {
  return expresso ? FRETE_EXPRESSO : FRETE_PADRAO;
}

export function calcularTotalPedido(itens, tipoCliente, cupom, expresso) {
  const subtotal = calcularSubtotal(itens);
  const taxaDesconto = obterMaiorDesconto(tipoCliente, cupom);
  const valorComDesconto = subtotal * (1 - taxaDesconto);
  const frete = calcularFrete(expresso);

  return Number((valorComDesconto + frete).toFixed(2));
}
