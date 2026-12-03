# Combo de produto (e fornecedor) da tabela de itens com o mesmo estilo dos outros campos
- tipo_regra: local
- projeto: sistema-comercial
- codigo: COMBO-PRODUTO-ITENS-TAREFA-LOCAL
- tipo: mae
- prioridade: media
- nivel: LEVE
- modelo: Claude Code (Opus 5.5)
- effort: low
- status: ✅
- descricao: nos itens de Pedido de Venda, Orçamento, Nota Fiscal e documentos de Compras, o
  select de produto saía sem CSS (só .itens input tinha estilo).

## COMBO-PRODUTO-ITENS-TAREFA-LOCAL.1 — .itens select com o estilo de .itens input
- status: ✅
- entrega: app.css: regra .itens input, .itens select (mesmo padding, fundo, borda e raio) e
  .itens select com min-width 180px; vale para as 9 telas de documento com itens.
- verificacao: npm run build ok, regra no CSS do dist (agente Haiku). Não visto no navegador.