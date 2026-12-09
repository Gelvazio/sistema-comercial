-- =====================================================================
-- SCRIPT COMPLETO - POSTGRESQL
-- =====================================================================
-- No PostgreSQL a FK é sempre conferida: não precisa ligar nenhuma opção antes.

-- ---------------------------------------------------------------------
-- 1. DROPs (filhas primeiro, depois as pais)
-- ---------------------------------------------------------------------
DROP TABLE IF EXISTS estoque CASCADE;
DROP TABLE IF EXISTS grupousuario CASCADE;
DROP TABLE IF EXISTS permissaogrupo CASCADE;
DROP TABLE IF EXISTS usuario CASCADE;
DROP TABLE IF EXISTS cliente CASCADE;
DROP TABLE IF EXISTS transportadora CASCADE;
DROP TABLE IF EXISTS empresa CASCADE;
DROP TABLE IF EXISTS produto CASCADE;
DROP TABLE IF EXISTS grupo CASCADE;
DROP TABLE IF EXISTS tela CASCADE;
DROP TABLE IF EXISTS perfil CASCADE;
DROP TABLE IF EXISTS estado CASCADE;
DROP TABLE IF EXISTS categoria CASCADE;
DROP TABLE IF EXISTS fornecedor CASCADE;
DROP TABLE IF EXISTS unidade CASCADE;
DROP TABLE IF EXISTS classe CASCADE;

-- ---------------------------------------------------------------------
-- 2. TABELAS PAI (cadastros de apoio)
-- ---------------------------------------------------------------------
CREATE TABLE categoria(
	codigo SERIAL PRIMARY KEY,
	descricao varchar(100) NOT NULL
);

CREATE TABLE fornecedor(
	codigo SERIAL PRIMARY KEY,
	nome varchar(200) NOT NULL,
	cnpj varchar(18) NULL,
	telefone varchar(20) NULL,
	email varchar(150) NULL
);

CREATE TABLE unidade(
	codigo SERIAL PRIMARY KEY,
	descricao varchar(50) NOT NULL
);

CREATE TABLE classe(
	codigo SERIAL PRIMARY KEY,
	descricao varchar(100) NOT NULL,
	taxa numeric(10,2) NOT NULL DEFAULT 0  -- percentual do imposto
);

CREATE TABLE estado(
	codigo SERIAL PRIMARY KEY,
	sigla char(2) NOT NULL UNIQUE,
	nome varchar(50) NOT NULL
);

CREATE TABLE perfil(
	codigo SERIAL PRIMARY KEY,
	descricao varchar(50) NOT NULL UNIQUE
);

CREATE TABLE tela(
	codigo SERIAL PRIMARY KEY,
	descricao varchar(100) NOT NULL,          -- nome que aparece no menu
	nometabela varchar(100) NULL,             -- tabela do banco usada pela tela
	status integer NOT NULL DEFAULT 1 CHECK (status IN (0, 1))  -- 1 = ativa, 0 = inativa
);

CREATE TABLE grupo(
	codigo SERIAL PRIMARY KEY,
	descricao varchar(100) NOT NULL UNIQUE
);

-- ---------------------------------------------------------------------
-- 3. TABELAS FILHAS (com FK)
-- ---------------------------------------------------------------------
CREATE TABLE produto(
    -- nome TIPO  PRIMARY KEY | NOT NULL  UNIQUE  DEFAULT  CHECK REFERENCES
    -- POSTGRESQL: serial cria a sequência e usa o próximo número sozinho
	codigo SERIAL PRIMARY KEY, -- ADICIONA PROXIMO CODIGO SOZINHO
	descricao varchar(200) NOT NULL,
	preco numeric(10,2) not null default 0,
	id_categoria INTEGER NULL, -- CODIGO DA CATEGORIA DO PRODUTO
	id_fornecedor INTEGER NULL, -- CODIGO DO FORNECEDOR DO PRODUTO
	estoqueminimo integer null default 0,
	estoquemaximo integer null default 0,
	pontopedido integer null default 0, -- quantidade de produto pra fazer pedido
	id_unidade integer null,  -- combobox - pega o codigo da unidade
	id_classe  integer null,  -- combobox - pega o codigo da classe(Imposto)
	peso numeric(10,2) null,
	altura numeric(10,2) null,     -- MEDIDA DEM CENTIMETROS
	largura numeric(10,2) null,    -- MEDIDA DEM CENTIMETROS
	comprimento numeric(10,2) null, -- MEDIDA DEM CENTIMETROS
	CONSTRAINT fk_produto_categoria  FOREIGN KEY (id_categoria)  REFERENCES categoria(codigo),
	CONSTRAINT fk_produto_fornecedor FOREIGN KEY (id_fornecedor) REFERENCES fornecedor(codigo),
	CONSTRAINT fk_produto_unidade    FOREIGN KEY (id_unidade)    REFERENCES unidade(codigo),
	CONSTRAINT fk_produto_classe     FOREIGN KEY (id_classe)     REFERENCES classe(codigo)
);

-- ESTOQUE: um registro por movimento (pedido de entrada ou de saída) de um produto.
--   tipo 'E' = pedido de ENTRADA: a quantidade SOMA no estoque do produto (compra do fornecedor)
--   tipo 'S' = pedido de SAÍDA:   a quantidade SUBTRAI do estoque do produto (venda)
-- O estoque atual do produto é a soma das entradas menos a soma das saídas:
--   sum(case when tipo = 'E' then quantidade else -quantidade end)
CREATE TABLE estoque(
	codigo SERIAL PRIMARY KEY,
	id_produto integer NOT NULL,              -- produto movimentado
	tipo char(1) NOT NULL CHECK (tipo IN ('E', 'S')),  -- E = entrada (soma), S = saída (subtrai)
	quantidade numeric(10,2) NOT NULL CHECK (quantidade > 0),  -- sempre positiva; o tipo diz o sinal
	custo numeric(10,2) NULL,                 -- preço de compra (só na entrada)
	id_fornecedor integer NULL,               -- fornecedor da compra (só na entrada)
	numero_pedido integer NULL,               -- número do pedido de entrada ou de saída
	data timestamp NOT NULL DEFAULT now(),
	CONSTRAINT fk_estoque_produto    FOREIGN KEY (id_produto)    REFERENCES produto(codigo),
	CONSTRAINT fk_estoque_fornecedor FOREIGN KEY (id_fornecedor) REFERENCES fornecedor(codigo)
);

CREATE TABLE cliente(
	codigo SERIAL PRIMARY KEY, -- ADICIONA PROXIMO CODIGO SOZINHO (gerado pelo banco)
	nome varchar(200) NOT NULL,
	idade integer NULL CHECK (idade IS NULL OR idade BETWEEN 0 AND 150),
	telefone varchar(20) NULL,
	id_estado integer NULL,       -- combobox - pega o codigo do estado
	cidade varchar(100) NULL,
	salario numeric(10,2) NULL DEFAULT 0 CHECK (salario IS NULL OR salario >= 0),
	CONSTRAINT fk_cliente_estado FOREIGN KEY (id_estado) REFERENCES estado(codigo)
);

-- TRANSPORTADORA: empresa que faz o frete. Fica depois de estado porque tem FK para ele.
CREATE TABLE transportadora(
	codigo SERIAL PRIMARY KEY, -- ADICIONA PROXIMO CODIGO SOZINHO (gerado pelo banco)
	nome varchar(200) NOT NULL,
	cnpj varchar(18) NULL,
	telefone varchar(20) NULL,
	email varchar(150) NULL,
	cidade varchar(100) NULL,
	id_estado integer NULL,       -- combobox - pega o codigo do estado
	CONSTRAINT fk_transportadora_estado FOREIGN KEY (id_estado) REFERENCES estado(codigo)
);

-- EMPRESA: dados da empresa dona do sistema. Fica depois de estado porque tem FK para ele.
CREATE TABLE empresa(
	codigo SERIAL PRIMARY KEY, -- ADICIONA PROXIMO CODIGO SOZINHO (gerado pelo banco)
	razao_social varchar(200) NOT NULL,
	nome_fantasia varchar(200) NULL,
	cnpj varchar(18) NULL,
	telefone varchar(20) NULL,
	email varchar(150) NULL,
	cidade varchar(100) NULL,
	id_estado integer NULL,       -- combobox - pega o codigo do estado
	CONSTRAINT fk_empresa_estado FOREIGN KEY (id_estado) REFERENCES estado(codigo)
);

CREATE TABLE usuario(
	codigo SERIAL PRIMARY KEY, -- ADICIONA PROXIMO CODIGO SOZINHO (gerado pelo banco)
	nome varchar(200) NOT NULL,
	email varchar(150) NOT NULL UNIQUE,       -- não repete e-mail
	id_perfil integer NULL,                   -- combobox - pega o codigo do perfil
	CONSTRAINT fk_usuario_perfil FOREIGN KEY (id_perfil) REFERENCES perfil(codigo)
);

-- PERMISSAOGRUPO: lista de telas permitidas em JSON
-- (PostgreSQL tem jsonb; o CHECK garante que o valor é uma lista/array)
CREATE TABLE permissaogrupo(
	codigo SERIAL PRIMARY KEY, -- id da permissão
	descricao varchar(100) NOT NULL,
	id_grupo integer NOT NULL,                -- grupo dono da permissão
	telas jsonb NOT NULL DEFAULT '[]'::jsonb  -- JSON: lista de códigos de tela, ex.: [1,2,5]
		CHECK (jsonb_typeof(telas) = 'array'),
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

-- Movimentos de estoque do REFRIGERANTE 2L (produto 1): entra 50 e 20, sai 15 => estoque 55
INSERT INTO estoque (id_produto, tipo, quantidade, custo, id_fornecedor, numero_pedido) VALUES
(1, 'E', 50, 5.50, 1, 1001),   -- pedido de entrada 1001: compra de 50 unidades
(1, 'E', 20, 5.80, 1, 1002),   -- pedido de entrada 1002: compra de 20 unidades
(1, 'S', 15, NULL, NULL, 2001); -- pedido de saída 2001: venda de 15 unidades

INSERT INTO cliente (nome, idade, telefone, id_estado, cidade, salario)
VALUES ('JOÃO DA SILVA', 30, '(48) 99999-0000',
        (SELECT codigo FROM estado WHERE sigla = 'SC'), 'FLORIANÓPOLIS', 3500.00);

INSERT INTO transportadora (nome, cnpj, telefone, email, cidade, id_estado) VALUES
('TRANSPORTADORA PADRÃO', '00.000.000/0001-00', '(48) 3333-0000', 'contato@transportadora.com',
 'FLORIANÓPOLIS', (SELECT codigo FROM estado WHERE sigla = 'SC')),
('TRANSPORTADORA SUL', '11.111.111/0001-11', NULL, NULL,
 'PORTO ALEGRE', (SELECT codigo FROM estado WHERE sigla = 'RS'));

INSERT INTO empresa (razao_social, nome_fantasia, cnpj, telefone, email, cidade, id_estado)
VALUES ('EMPRESA EXEMPLO LTDA', 'EMPRESA EXEMPLO', '22.222.222/0001-22', '(48) 3333-1111',
        'contato@empresaexemplo.com', 'FLORIANÓPOLIS',
        (SELECT codigo FROM estado WHERE sigla = 'SC'));

INSERT INTO usuario (nome, email, id_perfil) VALUES
('ADMIN', 'admin@email.com', (SELECT codigo FROM perfil WHERE descricao = 'ADMINISTRADOR')),
('MARIA SOUZA', 'maria@email.com', (SELECT codigo FROM perfil WHERE descricao = 'VENDEDOR'));

INSERT INTO grupousuario (id_grupo, id_usuario) VALUES
(1, 1),  -- ADMIN no grupo ADMINISTRADORES
(2, 2);  -- MARIA no grupo VENDAS


INSERT INTO categoria (descricao) VALUES ('CARNES');
INSERT INTO categoria (descricao) VALUES ('BEBIDAS');
INSERT INTO categoria (descricao) VALUES ('SAIS');
INSERT INTO categoria (descricao) VALUES ('LACTEOS');

INSERT INTO classe (descricao,taxa) VALUES('ICMS 12%', 12);
INSERT INTO classe (descricao,taxa) VALUES('ICMS 17%', 17);
INSERT INTO classe (descricao,taxa) VALUES('ICMS 25%', 25);

INSERT INTO classe (descricao,taxa) VALUES('ISS 5%', 5);
INSERT INTO classe (descricao,taxa) VALUES('PIS 1,65%', 1.65);
INSERT INTO classe (descricao,taxa) VALUES('COFINS 7,6%', 7.6);

INSERT INTO fornecedor
(codigo, nome, cnpj, telefone, email)
VALUES(2, 'FORNECEDOR JAPONES', '00.000.000/0001-00', NULL, NULL);

-- O INSERT acima informou o codigo (2) na mão: a sequência do serial não sabe disso.
-- Acerta a sequência para o próximo INSERT sem codigo não repetir a chave primária.
SELECT setval(pg_get_serial_sequence('fornecedor','codigo'), COALESCE(MAX(codigo),1))
FROM fornecedor;

INSERT INTO unidade (descricao) VALUES('LT');
INSERT INTO unidade (descricao) VALUES('KG');
INSERT INTO unidade (descricao) VALUES('PEÇA');
INSERT INTO unidade (descricao) VALUES('FARDO');
