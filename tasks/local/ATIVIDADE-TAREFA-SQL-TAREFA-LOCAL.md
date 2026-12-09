# Atividades: submenu de telas de cadastro com modal de 4 SQL salvo na coluna tarefa
- tipo_regra: local
- projeto: sistema-comercial
- codigo: ATIVIDADE-TAREFA-SQL-TAREFA-LOCAL
- nivel: PESADO
- status: ✅

## ATIVIDADE-TAREFA-SQL-TAREFA-LOCAL.1 — Coluna tarefa (jsonb) e persistência
- status: ✅
- frente: Claude Code (Sonnet · executor-pesado) · agente 1
- arquivos: db/14-atividade-tarefa.sql, src/tarefaAtividade.js
- entrega: coluna tarefa (jsonb) e persistência das 4 SQL da atividade.

- verificacao: node --check OK; validador Haiku APROVADO; não testado no navegador.
- commit: 06bb03b

## ATIVIDADE-TAREFA-SQL-TAREFA-LOCAL.2 — Modal com 4 SQL editáveis e realce CSS
- status: ✅
- frente: Claude Code (Sonnet · executor-pesado) · agente 2
- arquivos: src/telas/modalTarefaAtividade.js, src/estilos/tarefa-atividade.css
- entrega: modal com 4 campos SQL editáveis e realce de sintaxe por CSS.
- verificacao: node --check OK; validador Haiku APROVADO; não testado no navegador.
- commit: 15c1af9

## ATIVIDADE-TAREFA-SQL-TAREFA-LOCAL.3 — Submenu de telas e ligação ao modal
- status: ✅
- frente: Claude Code (Sonnet · executor-pesado) · agente 3
- arquivos: src/telas/menuModulos.js, src/painel.js
- entrega: submenu com as telas de cadastro e ligação de cada tela ao modal.
- verificacao: node --check OK; validador Haiku APROVADO; não testado no navegador.
- commit: 4e4c4e8

## ATIVIDADE-TAREFA-SQL-TAREFA-LOCAL.4 — Fileira de Atividades > Cadastros mostra só as telas do menu Cadastros
- status: ✅
- frente: Claude Code (Sonnet · executor-leve) · agente 1
- arquivos: src/telas/menuModulos.js
- entrega: Fileiras de Atividades: Cadastros mostra só as telas do menu Cadastros; Faturamento mostra as telas do menu Faturamento.
- verificacao: node --check OK; validador Haiku APROVADO; não testado no navegador.
- commit: c8cc7ba

## ATIVIDADE-TAREFA-SQL-TAREFA-LOCAL.5 — Atividades ganha abas Compras, Logística, RH, Financeiro, Relatórios e Config, cada uma com a fileira das telas do seu menu abrindo o modal de 4 SQL
- status: ✅
- nivel: LEVE
- frente: Claude Code (Sonnet · executor-leve) · agente 1
- arquivos: src/telas/menuModulos.js
- entrega: Atividades ganha abas Compras, Logística, RH, Financeiro, Relatórios e Config, cada uma com a fileira das telas do seu menu abrindo o modal de 4 SQL.
- em uso por: —
- commit: 3c49614

## ATIVIDADE-TAREFA-SQL-TAREFA-LOCAL.6 — Renumerar db/14-atividade-tarefa.sql para o próximo número livre em db/ e ajustar referências
- status: ✅
- nivel: LEVE
- frente: Claude Code (Sonnet · executor-leve) · agente 2
- arquivos: db/14-atividade-tarefa.sql
- entrega: Renumerar db/14-atividade-tarefa.sql para o próximo número livre em db/ e ajustar referências.
- em uso por: —
- commit: 4b81f17

## ATIVIDADE-TAREFA-SQL-TAREFA-LOCAL.7 — Aplicar a coluna tarefa (jsonb) da atividade no Supabase
- status: ✅
- nivel: PESADO
- frente: Claude Code (Sonnet) · agente 4
- arquivos: —
- entrega: Aplicar a coluna tarefa (jsonb) da atividade no Supabase.
- em uso por: —
- commit: 2648647

## ATIVIDADE-TAREFA-SQL-TAREFA-LOCAL.8 — Conferir por leitura o fluxo lerTarefas/salvarTarefa (atividade de destino)
- status: ✅
- nivel: LEVE
- frente: Claude Code (Haiku 5.5) · agente 3
- arquivos: —
- entrega: Conferir por leitura o fluxo lerTarefas/salvarTarefa (atividade de destino).
- em uso por: —
- commit: 95f20e5

## ATIVIDADE-TAREFA-SQL-TAREFA-LOCAL.9 — lerTarefas não engole erro: falha de leitura bloqueia o modal em vez de abrir vazio e sobrescrever os SQL salvos
- status: ✅
- nivel: LEVE
- frente: Claude Code (Sonnet · executor-leve) · agente 1 (local · main)
- arquivos: —
- entrega: lerTarefas não engole erro: falha de leitura bloqueia o modal em vez de abrir vazio e sobrescrever os SQL salvos.
- em uso por: —
- commit: 047e0a6
