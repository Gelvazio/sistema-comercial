# Uma pasta por módulo do menu, versão do aluno (pendente) e do professor (pronta, fora do Git)
- tipo_regra: local
- projeto: sistema-comercial
- codigo: PASTAS-MODULOS-TAREFA-LOCAL
- tipo: mae
- prioridade: alta
- nivel: PESADO
- modelo: Claude Code (Opus 5.5) líder; agentes Sonnet xhigh
- effort: xhigh
- status: ✅
- descricao: src/aluno/<módulo>/<tela>.js (funções SQL com TODO) e src/professor/<módulo>/<tela>.js
  (SQL pronto, ignorado pelo Git) para cadastros, faturamento, compras, rh, financeiro, relatorios
  e config; telas ligadas ao banco; tabelas em db/*GABARITO*.sql. Config: tabela parametros
  (id pk, dados jsonb) com N parâmetros. Usuário aceitou ~2 milhões de tokens.

## PASTAS-MODULOS-TAREFA-LOCAL.1 — Base: carregador src/aluno e src/professor
- status: ✅
- entrega: base.js com carregarTela, caminhoArquivoAluno e telaDaPagina; cadastros em src/aluno/cadastros.
## PASTAS-MODULOS-TAREFA-LOCAL.2 — Documentos com itens (Faturamento + Compras)
- status: ✅
- entrega: faturamento.js pelo banco (cabeçalho + itens); 9 telas com aluno/professor;
  db/07-documentos-GABARITO.sql (18 tabelas, fora do Git).
- verificacao: node --check; npm run build ok (agente). Tabelas ainda não rodadas no Supabase.
## PASTAS-MODULOS-TAREFA-LOCAL.3 — Lançamentos (Financeiro + Compras)
- status: ✅
- entrega: financeiro.js e lancamentos*.js pelo banco; aluno/professor de contas-pagar, contas-receber,
  caixa, avaliacao-fornecedor, tabela-preco-fornecedor; db/08-lancamentos-GABARITO.sql (fora do Git).
- verificacao: node --check em todos; npm run build ok (agente). Tabelas ainda não rodadas no Supabase.
## PASTAS-MODULOS-TAREFA-LOCAL.4 — RH e Config como cadastros; Parâmetros em jsonb
- status: ✅
- entrega: 12 cadastros de RH e Empresa/Parâmetros em configCadastros.js; editor de parâmetros
  (nome, tipo fixo/sim_nao/lista, valor) em campoParametros.js; aluno/professor em rh/ e config/;
  db/09-rh-config-GABARITO.sql (fora do Git).
- verificacao: node --check; vite build ok; bundle sem o SQL do professor (agente).
## PASTAS-MODULOS-TAREFA-LOCAL.5 — Relatórios lendo do banco
- status: ✅
- depende_de: .2, .3
- entrega: relatorio.js executa o SELECT de relatorio<Tela>(filtros) e preenche tabela e resumo
  por data-coluna/data-tipo/data-resumo; 13 telas (11 relatórios + histórico e sugestão de
  compra) com aluno/professor; db/10-relatorios-GABARITO.sql (estoque_minimo, fora do Git).
- verificacao: node --check em 31 arquivos e vite build ok, sem gabarito no bundle (agente
  Haiku); colunas, filtros e funções conferidos nas 13 telas (agente Sonnet). Tabelas ainda não
  rodadas no Supabase.
