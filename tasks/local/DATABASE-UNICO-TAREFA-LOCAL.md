# Todo o SQL do banco num arquivo só (db/database.sql), mantendo os arquivos por menu
- tipo_regra: local
- projeto: sistema-comercial
- codigo: DATABASE-UNICO-TAREFA-LOCAL
- tipo: mae
- prioridade: media
- nivel: PESADO
- modelo: Claude Code (Opus 5.5)
- effort: xhigh
- status: ✅
- descricao: juntar db/01 a db/10 (mais categoria e fornecedor das Atividades 4 e 5) em
  db/database.sql, na ordem das chaves estrangeiras e podendo rodar de novo; os arquivos
  separados continuam; database.sql tem gabarito, então fica fora do Git.

## DATABASE-UNICO-TAREFA-LOCAL.1 — db/database.sql com todas as tabelas
- status: ✅
- entrega: db/database.sql (766 linhas, 43 tabelas + executa_sql_autenticado) na ordem
  02, 01, 03, 04, 05, categoria, fornecedor, 06, 07, 08, 09, 10; idempotente (if not exists,
  on conflict / where not exists nos INSERT de exemplo); categoria e fornecedor escritas pelo
  enunciado das Atividades 4 e 5; db/database.sql no .gitignore. db/01 a db/10 mantidos.
- verificacao: git check-ignore ok; 43 create table conferidos. Não rodado no Supabase.
