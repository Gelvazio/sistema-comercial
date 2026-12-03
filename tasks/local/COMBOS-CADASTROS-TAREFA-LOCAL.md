# Campos que apontam para outro cadastro viram combobox (com o cadastro em tela própria)
- tipo_regra: local
- projeto: sistema-comercial
- codigo: COMBOS-CADASTROS-TAREFA-LOCAL
- tipo: mae
- prioridade: alta
- nivel: PESADO
- modelo: Claude Code (Opus 5.5) · líder, com agentes Sonnet
- effort: xhigh
- status: ✅
- descricao: todo campo de texto/número que guarda algo de outro cadastro vira combobox desse
  cadastro: setor e solicitante (Solicitação), comprador (Pedido de Compra) e conferente
  (Recebimento) com cadastros próprios em Compras, solicitação/pedido/entrada de origem nos
  documentos de compras, vendedor e pedido de venda no Faturamento e pedido em Contas a Receber.

## COMBOS-CADASTROS-TAREFA-LOCAL.1 — Solicitação de Compra: setor e solicitante em combobox
- status: ✅
- escopo: compras/solicitacao-compra.html; src/aluno e src/professor compras/solicitacao-compra.js
  (colunas id_setor e id_funcionario, cadastros RH → Setor da Empresa e Funcionário).
- entrega: setor e solicitante da solicitação de compra em combobox (setor e funcionário) e consultas dos combobox novos.
- verificacao: npm run build ok e node --check ok (agente Haiku); não visto no navegador.

## COMBOS-CADASTROS-TAREFA-LOCAL.2 — Cadastros Comprador e Conferente; combobox no Pedido e no Recebimento
- status: ✅
- escopo: configCadastros.js, menuModulos.js (Compras → Compradores, Conferentes), src/aluno e
  src/professor compras/comprador.js e conferente.js; pedido-compra (id_comprador) e
  recebimento-conferencia (id_conferente) em HTML e SQL.
- entrega: cadastros Comprador e Conferente em Compras e combobox no pedido de compra e no recebimento.
- verificacao: npm run build ok e node --check ok (agente Haiku); não visto no navegador.

## COMBOS-CADASTROS-TAREFA-LOCAL.3 — Documentos de compras de origem em combobox
- status: ✅
- escopo: cotação → solicitação; recebimento e entrada → pedido de compra; devolução → entrada.
- entrega: solicitação, pedido de compra e nota de entrada de origem em combobox.
- verificacao: npm run build ok e node --check ok (agente Haiku); não visto no navegador.

## COMBOS-CADASTROS-TAREFA-LOCAL.4 — Faturamento: vendedor e pedido de venda em combobox
- status: ✅
- escopo: pedido-venda e orçamento (id_vendedor → usuario), nota-fiscal (pedido de venda),
  relatórios de vendas que usam o vendedor.
- entrega: vendedor (usuário) e pedido de venda em combobox no faturamento e nos relatórios de vendas.
- verificacao: npm run build ok e node --check ok (agente Haiku); não visto no navegador.

## COMBOS-CADASTROS-TAREFA-LOCAL.5 — Contas a Receber: pedido de venda em combobox
- status: ✅
- entrega: pedido de venda em combobox em contas a receber.
- verificacao: npm run build ok e node --check ok (agente Haiku); não visto no navegador.

## COMBOS-CADASTROS-TAREFA-LOCAL.6 — Banco: tabelas, colunas e migração
- status: ✅
- escopo: db/07, db/database.sql (gitignored) e o SQL de migração para o Supabase.
- entrega: database.sql com comprador, conferente, chaves estrangeiras e migração (db/11) fora do Git.
- verificacao: npm run build ok e node --check ok (agente Haiku); não visto no navegador.

## COMBOS-CADASTROS-TAREFA-LOCAL.7 — Notas da Avaliação de Fornecedor com nome
- status: ✅
- entrega: notas da avaliação de fornecedor com nome (5 – Ótimo … 1 – Péssimo) na tela e na consulta.
- verificacao: npm run build ok e node --check ok (agente Haiku); não visto no navegador.
