-- =====================================================================
-- SCRIPT COMPLETO - SQLITE
-- =====================================================================
PRAGMA foreign_keys = ON;  -- no SQLite a FK só é conferida com isto ligado (vale por conexão)

-- ---------------------------------------------------------------------
-- 1. DROPs (filhas primeiro, depois as pais)
-- ---------------------------------------------------------------------
DROP TABLE IF EXISTS grupousuario;
DROP TABLE IF EXISTS permissaogrupo;
DROP TABLE IF EXISTS usuario;
DROP TABLE IF EXISTS cliente;
DROP TABLE IF EXISTS produto;
DROP TABLE IF EXISTS grupo;
DROP TABLE IF EXISTS tela;
DROP TABLE IF EXISTS perfil;
DROP TABLE IF EXISTS estado;
DROP TABLE IF EXISTS categoria;
DROP TABLE IF EXISTS fornecedor;
DROP TABLE IF EXISTS unidade;
DROP TABLE IF EXISTS classe;

-- ---------------------------------------------------------------------
-- 2. TABELAS PAI (cadastros de apoio)
-- ---------------------------------------------------------------------
CREATE TABLE categoria(
	codigo INTEGER PRIMARY KEY AUTOINCREMENT,
	descricao varchar(100) NOT NULL
);

CREATE TABLE fornecedor(
	codigo INTEGER PRIMARY KEY AUTOINCREMENT,
	nome varchar(200) NOT NULL,
	cnpj varchar(18) NULL,
	telefone varchar(20) NULL,
	email varchar(150) NULL
);

CREATE TABLE unidade(
	codigo INTEGER PRIMARY KEY AUTOINCREMENT,
	descricao varchar(50) NOT NULL
);

CREATE TABLE classe(
	codigo INTEGER PRIMARY KEY AUTOINCREMENT,
	descricao varchar(100) NOT NULL,
	taxa decimal(10,2) NOT NULL DEFAULT 0  -- percentual do imposto
);

CREATE TABLE estado(
	codigo INTEGER PRIMARY KEY AUTOINCREMENT,
	sigla char(2) NOT NULL UNIQUE,
	nome varchar(50) NOT NULL
);

CREATE TABLE perfil(
	codigo INTEGER PRIMARY KEY AUTOINCREMENT,
	descricao varchar(50) NOT NULL UNIQUE
);

CREATE TABLE tela(
	codigo INTEGER PRIMARY KEY AUTOINCREMENT,
	descricao varchar(100) NOT NULL,          -- nome que aparece no menu
	nometabela varchar(100) NULL,             -- tabela do banco usada pela tela
	status integer NOT NULL DEFAULT 1 CHECK (status IN (0, 1))  -- 1 = ativa, 0 = inativa
);

CREATE TABLE grupo(
	codigo INTEGER PRIMARY KEY AUTOINCREMENT,
	descricao varchar(100) NOT NULL UNIQUE
);

-- ---------------------------------------------------------------------
-- 3. TABELAS FILHAS (com FK)
-- ---------------------------------------------------------------------
CREATE TABLE produto(
    -- nome TIPO  PRIMARY KEY | NOT NULL  UNIQUE  DEFAULT  CHECK REFERENCES
    -- POSTGRESQL
	-- codigo serial PRIMARY KEY,-- ADICIONA PROXIMO CODIGO SOZINHO
	-- SQLITE
	codigo INTEGER PRIMARY KEY AUTOINCREMENT, -- ADICIONA PROXIMO CODIGO SOZINHO
	descricao varchar(200) NOT NULL,
	preco decimal(10,2) not null default 0,
	id_categoria INTEGER NULL, -- CODIGO DA CATEGORIA DO PRODUTO
	id_fornecedor INTEGER NULL, -- CODIGO DO FORNECEDOR DO PRODUTO
	estoqueminimo integer null default 0,
	estoquemaximo integer null default 0,
	pontopedido integer null default 0, -- quantidade de produto pra fazer pedido
	id_unidade integer null,  -- combobox - pega o codigo da unidade
	id_classe  integer null,  -- combobox - pega o codigo da classe(Imposto)
	peso decimal(10,2) null,
	altura decimal(10,2) null,     -- MEDIDA DEM CENTIMETROS
	largura decimal(10,2) null,    -- MEDIDA DEM CENTIMETROS
	comprimento decimal(10,2) null, -- MEDIDA DEM CENTIMETROS
	CONSTRAINT fk_produto_categoria  FOREIGN KEY (id_categoria)  REFERENCES categoria(codigo),
	CONSTRAINT fk_produto_fornecedor FOREIGN KEY (id_fornecedor) REFERENCES fornecedor(codigo),
	CONSTRAINT fk_produto_unidade    FOREIGN KEY (id_unidade)    REFERENCES unidade(codigo),
	CONSTRAINT fk_produto_classe     FOREIGN KEY (id_classe)     REFERENCES classe(codigo)
);

CREATE TABLE cliente(
	codigo INTEGER PRIMARY KEY AUTOINCREMENT, -- ADICIONA PROXIMO CODIGO SOZINHO (gerado pelo banco)
	nome varchar(200) NOT NULL,
	idade integer NULL CHECK (idade IS NULL OR idade BETWEEN 0 AND 150),
	telefone varchar(20) NULL,
	id_estado integer NULL,       -- combobox - pega o codigo do estado
	cidade varchar(100) NULL,
	salario decimal(10,2) NULL DEFAULT 0 CHECK (salario IS NULL OR salario >= 0),
	CONSTRAINT fk_cliente_estado FOREIGN KEY (id_estado) REFERENCES estado(codigo)
);

CREATE TABLE usuario(
	codigo INTEGER PRIMARY KEY AUTOINCREMENT, -- ADICIONA PROXIMO CODIGO SOZINHO (gerado pelo banco)
	nome varchar(200) NOT NULL,
	email varchar(150) NOT NULL UNIQUE,       -- não repete e-mail
	id_perfil integer NULL,                   -- combobox - pega o codigo do perfil
	CONSTRAINT fk_usuario_perfil FOREIGN KEY (id_perfil) REFERENCES perfil(codigo)
);

-- PERMISSAOGRUPO: lista de telas permitidas em JSON
-- (SQLite não tem jsonb; usa TEXT validado como JSON)
CREATE TABLE permissaogrupo(
	codigo INTEGER PRIMARY KEY AUTOINCREMENT, -- id da permissão
	descricao varchar(100) NOT NULL,
	id_grupo integer NOT NULL,                -- grupo dono da permissão
	telas TEXT NOT NULL DEFAULT '[]'          -- JSON: lista de códigos de tela, ex.: [1,2,5]
		CHECK (json_valid(telas) AND json_type(telas) = 'array'),
	CONSTRAINT fk_permissaogrupo_grupo FOREIGN KEY (id_grupo)
		REFERENCES grupo(codigo) ON DELETE CASCADE
);

-- GRUPOUSUARIO: qual usuário está em qual grupo
CREATE TABLE grupousuario(
	id_grupo integer NOT NULL,
	id_usuario integer NOT NULL,
	PRIMARY KEY (id_grupo, id_usuario),       -- o mesmo usuário não entra 2x no mesmo grupo
	CONSTRAINT fk_grupousuario_grupo   FOREIGN KEY (id_grupo)
		REFERENCES grupo(codigo) ON DELETE CASCADE,
	CONSTRAINT fk_grupousuario_usuario FOREIGN KEY (id_usuario)
		REFERENCES usuario(codigo) ON DELETE CASCADE
);

-- ---------------------------------------------------------------------
-- 4. INSERTs (pais primeiro)
-- ---------------------------------------------------------------------
INSERT INTO unidade (descricao) VALUES ('LT'), ('KG'), ('PEÇA'), ('FARDO');

INSERT INTO classe (descricao, taxa) VALUES
('ICMS 17%', 17.00), ('ICMS 12%', 12.00), ('ICMS 25%', 25.00),
('ISS 5%', 5.00), ('PIS 1,65%', 1.65), ('COFINS 7,6%', 7.60);

INSERT INTO estado (sigla, nome) VALUES
('AC','Acre'),('AL','Alagoas'),('AP','Amapá'),('AM','Amazonas'),('BA','Bahia'),
('CE','Ceará'),('DF','Distrito Federal'),('ES','Espírito Santo'),('GO','Goiás'),
('MA','Maranhão'),('MT','Mato Grosso'),('MS','Mato Grosso do Sul'),('MG','Minas Gerais'),
('PA','Pará'),('PB','Paraíba'),('PR','Paraná'),('PE','Pernambuco'),('PI','Piauí'),
('RJ','Rio de Janeiro'),('RN','Rio Grande do Norte'),('RS','Rio Grande do Sul'),
('RO','Rondônia'),('RR','Roraima'),('SC','Santa Catarina'),('SP','São Paulo'),
('SE','Sergipe'),('TO','Tocantins');

INSERT INTO perfil (descricao) VALUES ('ADMINISTRADOR'), ('GERENTE'), ('VENDEDOR'), ('CONSULTA');

INSERT INTO tela (descricao, nometabela) VALUES
('Cadastro de Produtos', 'produto'),         -- 1
('Cadastro de Clientes', 'cliente'),         -- 2
('Cadastro de Usuários', 'usuario'),         -- 3
('Cadastro de Categorias', 'categoria'),     -- 4
('Cadastro de Fornecedores', 'fornecedor'),  -- 5
('Grupos e Permissões', 'grupo');            -- 6

INSERT INTO grupo (descricao) VALUES ('ADMINISTRADORES'), ('VENDAS');

INSERT INTO permissaogrupo (descricao, id_grupo, telas) VALUES
('ACESSO TOTAL', 1, '[1,2,3,4,5,6]'),
('ACESSO VENDAS', 2, '[1,2]');

-- Dados de teste (opcional)
INSERT INTO categoria (descricao) VALUES ('BEBIDAS');
INSERT INTO fornecedor (nome, cnpj) VALUES ('FORNECEDOR PADRÃO', '00.000.000/0001-00');

INSERT INTO produto (descricao, preco, id_categoria, id_fornecedor, id_unidade, id_classe,
                     altura, largura, comprimento)
VALUES ('REFRIGERANTE 2L', 9.90, 1, 1, 1, 1, 32.00, 10.00, 10.00);

INSERT INTO cliente (nome, idade, telefone, id_estado, cidade, salario)
VALUES ('JOÃO DA SILVA', 30, '(48) 99999-0000',
        (SELECT codigo FROM estado WHERE sigla = 'SC'), 'FLORIANÓPOLIS', 3500.00);

INSERT INTO usuario (nome, email, id_perfil) VALUES
('ADMIN', 'admin@email.com', (SELECT codigo FROM perfil WHERE descricao = 'ADMINISTRADOR')),
('MARIA SOUZA', 'maria@email.com', (SELECT codigo FROM perfil WHERE descricao = 'VENDEDOR'));

INSERT INTO grupousuario (id_grupo, id_usuario) VALUES
(1, 1),  -- ADMIN no grupo ADMINISTRADORES
(2, 2);  -- MARIA no grupo VENDAS

-- ---------------------------------------------------------------------
-- 5. CONSULTA: telas ativas que um usuário pode abrir
-- ---------------------------------------------------------------------
SELECT DISTINCT t.codigo, t.descricao, t.nometabela
FROM grupousuario gu
JOIN permissaogrupo pg ON pg.id_grupo = gu.id_grupo
JOIN json_each(pg.telas) j
JOIN tela t ON t.codigo = j.value
WHERE gu.id_usuario = 2      -- troque pelo código do usuário
  AND t.status = 1
ORDER BY t.descricao;
