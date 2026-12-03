# Uma pasta por módulo do menu, versão do aluno (pendente) e do professor (pronta, fora do Git)
- tipo_regra: local
- projeto: sistema-comercial
- codigo: PASTAS-MODULOS-TAREFA-LOCAL
- tipo: mae
- prioridade: alta
- nivel: PESADO
- modelo: Claude Code (Opus 5.5) líder; agentes Sonnet xhigh
- effort: xhigh
- status: 🔄
- descricao: src/aluno/<módulo>/<tela>.js (funções SQL com TODO) e src/professor/<módulo>/<tela>.js
  (SQL pronto, ignorado pelo Git) para cadastros, faturamento, compras, rh, financeiro, relatorios
  e config; telas ligadas ao banco; tabelas em db/*GABARITO*.sql. Config: tabela parametros
  (id pk, dados jsonb) com N parâmetros. Usuário aceitou ~2 milhões de tokens.

## PASTAS-MODULOS-TAREFA-LOCAL.1 — Base: carregador src/aluno e src/professor
- status: 🔄
## PASTAS-MODULOS-TAREFA-LOCAL.2 — Documentos com itens (Faturamento + Compras)
- status: 🔄
## PASTAS-MODULOS-TAREFA-LOCAL.3 — Lançamentos (Financeiro + Compras)
- status: 🔄
## PASTAS-MODULOS-TAREFA-LOCAL.4 — RH e Config como cadastros; Parâmetros em jsonb
- status: 🔄
## PASTAS-MODULOS-TAREFA-LOCAL.5 — Relatórios lendo do banco
- status: ⬜
- depende_de: .2, .3
