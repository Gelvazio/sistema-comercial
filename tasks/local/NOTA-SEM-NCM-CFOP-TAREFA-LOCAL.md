# Itens da Nota Fiscal sem os campos NCM e CFOP
- tipo_regra: local
- projeto: sistema-comercial
- codigo: NOTA-SEM-NCM-CFOP-TAREFA-LOCAL
- tipo: mae
- prioridade: media
- nivel: LEVE
- modelo: Claude Code (Opus 5.5)
- effort: low
- status: ✅
- descricao: tirar NCM e CFOP dos itens da nota (tela, SQL do aluno e do professor, tabela
  item_nota_fiscal em db/07 e db/database.sql).

## NOTA-SEM-NCM-CFOP-TAREFA-LOCAL.1 — Remover NCM e CFOP dos itens da nota
- status: ✅
- entrega: nota-fiscal.html sem as colunas NCM/CFOP (thead e modelo-item) e com Natureza da
  operação em campo--largo; SQL do aluno e do professor sem ncm/cfop; item_nota_fiscal sem as
  colunas em db/07 e db/database.sql (no Supabase já criado: alter table ... drop column).
- verificacao: node --check ok; npm run build ok, dist sem ncm/cfop e template com 5 células
  como o thead (agente Haiku). Não visto no navegador.