-- Tabela produto em PostgreSQL (Supabase).
-- No SQLite, a coluna codigo seria: INTEGER PRIMARY KEY AUTOINCREMENT.
-- No PostgreSQL, o número gerado pelo banco usa: integer generated always as identity.

CREATE TABLE produto(
--nome TIPO  PRIMARY KEY | NOT NULL  UNIQUE  DEFAULT  CHECK REFERENCES
	codigo integer generated always as identity primary key,
	descricao varchar(200) NOT NULL,
	preco decimal(10,2) not null default 0
);
