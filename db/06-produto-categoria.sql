-- Liga o produto à categoria: coluna id_categoria em produto (chave estrangeira).
-- Dialeto PostgreSQL (Supabase). Rodar no SQL Editor DEPOIS de db/01-produto.sql e da
-- tabela categoria (Atividade 4).
-- A coluna aceita vazio (null): os produtos que já existem ficam sem categoria até alguém
-- escolher uma no combobox "Categoria" da tela de Produto.

ALTER TABLE produto
	ADD COLUMN id_categoria integer REFERENCES categoria(codigo); -- código de uma categoria que existe

-- Conferir
SELECT codigo, descricao, preco, id_categoria FROM produto ORDER BY codigo;

-- O banco recusa categoria que não existe:
-- UPDATE produto SET id_categoria = 9999 WHERE codigo = 1;
-- ERROR: insert or update on table "produto" violates foreign key constraint
--        "produto_id_categoria_fkey"
