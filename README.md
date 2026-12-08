# QuickOrder

Projeto JavaScript com módulos de validação, cálculo, persistência em memória e gerenciamento de pedidos. Os testes automatizados são executados com Vitest.

## Requisitos

- Node.js 20 ou superior
- npm

## Instalação

```bash
npm install
```

## Executar os testes

```bash
npm test
```

Os pedidos ficam armazenados apenas em memória durante a execução do processo. `limparPedidos()` remove os registros e `listarPedidos()` retorna uma cópia do array.
