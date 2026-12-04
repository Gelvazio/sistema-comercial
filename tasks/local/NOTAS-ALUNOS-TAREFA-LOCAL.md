# Nota por aluno em cada atividade, pelos critérios de avaliação

- tipo_regra: local
- projeto: sistema-comercial
- codigo: NOTAS-ALUNOS-TAREFA-LOCAL
- tipo: mae
- nivel: PESADO
- modelo: Claude Code (Opus 5.5) líder; agentes Sonnet xhigh
- status: ✅
- descricao: Combobox de aluno no topo das páginas de atividades; cada critério com status Atende (1), Atende parcialmente (0,5) ou Não atende (0); nota da atividade = soma; tabelas aluno e notas (id_aluno, id_atividade, nota) em script fora do Git (nomes de alunos não vão para o repositório público). Toda atividade com critérios.

## NOTAS-ALUNOS-TAREFA-LOCAL.1 — Combobox de aluno, status, nota e tabela notas
- status: ✅

## NOTAS-ALUNOS-TAREFA-LOCAL.2 — Critérios em todas as atividades de Cadastros e CRUD
- status: ✅

## NOTAS-ALUNOS-TAREFA-LOCAL.3 — Critérios em todas as atividades de Vendas e Estoque
- status: ✅
- entrega: .1 src/notasAtividade.js e src/notasAtividadeBanco.js (combobox de aluno; status editável só no modo professor; nota = soma; upsert em notas); .2 e .3 tabelas de critérios no contrato table.criterios[data-atividade] nas 2 páginas; db/13-alunos-notas-GABARITO.sql fora do Git (nomes dos alunos só nele).
- verificacao: node --check e npm run build ok (agentes); sem navegador; db/13 ainda não rodado no Supabase.
