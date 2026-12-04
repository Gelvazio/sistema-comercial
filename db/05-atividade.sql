-- GABARITO (só o professor; fora do Git pelo .gitignore: db/*GABARITO*)
-- Atividade de controle do sistema-comercial: tabela atividade.
-- Guarda o status de cada atividade das páginas atividades.html e atividades-vendas.html.
-- O campo "Status" ao lado de cada atividade lê e grava nesta tabela:
--   SELECT idatividade, status FROM atividade
--   UPDATE atividade SET status = '...' WHERE idatividade = '...'
-- Dialeto PostgreSQL (Supabase). Rodar no SQL Editor.

CREATE TABLE atividade(
--nome TIPO  PRIMARY KEY | NOT NULL  UNIQUE  DEFAULT  CHECK REFERENCES
	id          integer generated always as identity primary key, -- número gerado pelo banco
	descricao   varchar(200) NOT NULL,                     -- título da atividade, obrigatório
	dataentrega date         NOT NULL,                     -- só a data, sem hora
	status      varchar(12)  NOT NULL DEFAULT 'PENDENTE'
	            CHECK (status IN ('PENDENTE', 'EM ANDAMENTO', 'CONCLUIDA')), -- valores do campo Status
	idatividade varchar(20)  NOT NULL UNIQUE                -- ID mostrado ao lado da atividade
);

-- As 13 atividades, sem informar o status: o banco grava PENDENTE (DEFAULT)
INSERT INTO atividade (idatividade, descricao, dataentrega) VALUES
	('SC-0212-AC', 'Atividade de controle — tabela atividade',   '2026-12-02'),
	('SC-0212-A0', 'Atividade 0 — tabela produto',               '2026-12-02'),
	('SC-0212-A1', 'Atividade 1 — tabela cliente',               '2026-12-02'),
	('SC-0212-A2', 'Atividade 2 — tabela usuario',               '2026-12-02'),
	('SC-0212-A3', 'Atividade 3 — CRUD do sistema comercial',    '2026-12-02'),
	('SC-0212-A4', 'Atividade 4 — tabela categoria',             '2026-12-02'),
	('SC-0212-A5', 'Atividade 5 — tabela fornecedor',            '2026-12-02'),
	('SC-0412-V1', 'Vendas 1 — alterar a tabela produto',        '2026-12-04'),
	('SC-0412-V2', 'Vendas 2 — tabela forma_pagamento',          '2026-12-04'),
	('SC-0412-V3', 'Vendas 3 — tabela venda',                    '2026-12-04'),
	('SC-0412-V4', 'Vendas 4 — tabela item_venda',               '2026-12-05'),
	('SC-0412-V5', 'Vendas 5 — tabelas compra e item_compra',    '2026-12-05'),
	('SC-0412-V6', 'Vendas 6 — tabela movimentacao_estoque',     '2026-12-05');

SELECT * FROM atividade ORDER BY id;

-- Mesmo comando que o campo Status roda ao trocar o status
UPDATE atividade SET status = 'EM ANDAMENTO' WHERE idatividade = 'SC-0212-A0';
SELECT * FROM atividade WHERE idatividade = 'SC-0212-A0';

-- Testes que o banco deve recusar (rodar um de cada vez)
-- ID repetido:
-- INSERT INTO atividade (idatividade, descricao, dataentrega)
--   VALUES ('SC-0212-A0', 'Repetida', '2026-12-02');
-- ERROR: duplicate key value violates unique constraint "atividade_idatividade_key"

-- Status fora da lista:
-- INSERT INTO atividade (idatividade, descricao, dataentrega, status)
--   VALUES ('SC-TESTE', 'Status inválido', '2026-12-02', 'FEITA');
-- ERROR: new row for relation "atividade" violates check constraint "atividade_status_check"
