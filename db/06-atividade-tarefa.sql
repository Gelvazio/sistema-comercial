-- Atividade de controle do sistema-comercial: coluna tarefa na tabela atividade.
-- Guarda, em JSON, os 4 comandos SQL de cada tela de cadastro da atividade.
-- Formato (uma chave por tela):
--   {"Produto": {"insert": "...", "update": "...", "consulta": "...", "delete": "..."},
--    "Cliente": {"insert": "...", "update": "...", "consulta": "...", "delete": "..."}}
-- O sistema lê e grava só a chave da tela (src/tarefaAtividade.js):
--   SELECT tarefa FROM atividade WHERE idatividade = '...'
--   UPDATE atividade SET tarefa = tarefa || jsonb_build_object('Produto', '{...}'::jsonb)
--     WHERE idatividade = '...'
-- Dialeto PostgreSQL (Supabase). Rodar uma vez no SQL Editor, depois do 05-atividade.sql.
-- As linhas que já existem ficam com '{}' (nenhuma tela preenchida), pelo DEFAULT.

ALTER TABLE atividade ADD COLUMN IF NOT EXISTS tarefa jsonb NOT NULL DEFAULT '{}'::jsonb;

COMMENT ON COLUMN atividade.tarefa IS
	'JSON com uma chave por tela de cadastro; cada tela tem insert, update, consulta e delete';

-- Conferir a coluna nova
-- SELECT idatividade, tarefa FROM atividade ORDER BY id;
