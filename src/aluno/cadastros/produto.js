import { textoSql, numeroSql } from "../../base.js";

/**
 * CADASTRO DE PRODUTO (versão do aluno).
 *
 * Cada função abaixo devolve SOMENTE O TEXTO de um comando SQL. Quem executa o comando é a tela:
 * ela envia o texto devolvido ao Supabase pela função executa_sql_autenticado.
 * Escreva o SQL de cada função no lugar do TODO e troque o `return "";` pelo seu comando.
 *
 * As colunas id_categoria, id_fornecedor, id_unidade e id_classe ligam o produto às tabelas
 * categoria, fornecedor, unidade e classe (SCRIPTS-AULA/database-POSTGRESQL.sql); na tela
 * cada uma é um combobox e chega em dados.<coluna> como o código (ou vazio).
 *
 * Colunas da tabela produto usadas neste cadastro (nomes exatos do banco, sem underline nas
 * de estoque):
 *   codigo         integer (serial) — gerado pelo banco, chave primária
 *   descricao      varchar(200) — obrigatória (texto)
 *   preco          numeric(10,2) — obrigatório (número)
 *   id_categoria   integer — chave estrangeira de categoria(codigo) (número)
 *   id_fornecedor  integer — chave estrangeira de fornecedor(codigo) (número)
 *   estoqueminimo  integer — número
 *   estoquemaximo  integer — número
 *   pontopedido    integer — número (quantidade para fazer pedido)
 *   id_unidade     integer — chave estrangeira de unidade(codigo) (número)
 *   id_classe      integer — chave estrangeira de classe(codigo), o imposto (número)
 *   peso           numeric(10,2) — número
 *   altura, largura, comprimento  numeric(10,2) — números, medidas em centímetros
 *
 * Valores sempre pelos auxiliares de base.js (textoSql para texto, numeroSql para número):
 * eles escapam as aspas e evitam SQL injection. Nunca concatene o valor direto no SQL.
 */

/**
 * Monta o comando que insere um produto novo.
 * @param {{codigo: number, descricao: string, preco: number, id_categoria: number,
 *   id_fornecedor: number, estoqueminimo: number, estoquemaximo: number, pontopedido: number,
 *   id_unidade: number, id_classe: number, peso: number, altura: number, largura: number,
 *   comprimento: number}} dados Campos do produto.
 * @returns {string} Texto do comando SQL de inserção.
 */
export function inserirProduto(dados) {
  // TODO: escreva o INSERT da tabela produto com as colunas descricao, preco, id_categoria,
  // id_fornecedor, estoqueminimo, estoquemaximo, pontopedido, id_unidade, id_classe, peso,
  // altura, largura e comprimento.
  // Dicas:
  // - NÃO coloque a coluna codigo: ela é gerada pelo banco (serial) e deve ficar de fora.
  // - Os nomes são os do banco: estoqueminimo, estoquemaximo e pontopedido (sem underline).
  // - Texto (descricao) → textoSql(...); todo o resto é número → numeroSql(...).
  //   Categoria, fornecedor, unidade ou classe vazia vira null.
  // - Modelo de template (tabela fictícia "exemplo", só para mostrar a sintaxe):
  //   `insert into exemplo (campo) values (${textoSql(dados.nome)})`
  return "";
}

/**
 * Monta o comando que lista os produtos.
 * A tela chama esta função a cada clique em Consultar, passando o filtro digitado na linha
 * "Filtro" da consulta: um objeto { campo, operador, valor, valor2 } (todos textos) ou null
 * quando não há filtro. `campo` é o nome da coluna da grade; `operador` é "igual", "contem",
 * "iniciaCom", "maior", "menor" ou "entre" ("entre" usa valor e valor2); nos campos de chave
 * estrangeira (categoria, fornecedor, unidade, classe), `valor` é o código. Você pode usar o
 * filtro no WHERE do SELECT (valores pelos auxiliares textoSql e numeroSql, nunca concatenados
 * direto no SQL). Se ignorar o filtro, a tela ainda filtra as linhas que o SELECT devolver.
 * @param {{campo: string, operador: string, valor: string, valor2: string}|null} filtro
 *   Filtro da consulta, ou null para listar todos os produtos.
 * @returns {string} Texto do comando SQL de consulta.
 */
export function listarProduto(filtro) {
  // TODO: escreva o SELECT das colunas da tabela produto, na ordem da tabela: codigo,
  // descricao, preco, id_categoria, id_fornecedor, estoqueminimo, estoquemaximo, pontopedido,
  // id_unidade, id_classe, peso, altura, largura e comprimento.
  // A grade da tela também mostra a coluna "estoque", que NÃO existe na tabela produto: traga
  // no SELECT uma coluna chamada estoque. O banco de aula ainda não tem tabelas de movimento
  // (entrada, venda, devolução), então devolva o valor fixo 0 com o apelido: 0 as estoque.
  // Dicas:
  // - Use o comando de consulta (SELECT) e não há valores a inserir aqui.
  // - Coloque um ORDER BY pela chave (codigo) para a lista sair ordenada.
  return "";
}

/**
 * Monta o comando que altera um produto já cadastrado.
 * @param {{codigo: number, descricao: string, preco: number, id_categoria: number,
 *   id_fornecedor: number, estoqueminimo: number, estoquemaximo: number, pontopedido: number,
 *   id_unidade: number, id_classe: number, peso: number, altura: number, largura: number,
 *   comprimento: number}} dados Campos do produto.
 * @returns {string} Texto do comando SQL de alteração.
 */
export function atualizarProduto(dados) {
  // TODO: escreva o UPDATE da tabela produto, alterando todas as colunas que não são a chave:
  // descricao, preco, id_categoria, id_fornecedor, estoqueminimo, estoquemaximo, pontopedido,
  // id_unidade, id_classe, peso, altura, largura e comprimento.
  // Dicas:
  // - Não esqueça do WHERE pela chave codigo: sem ele, todos os produtos mudam.
  // - Use textoSql para descricao; numeroSql para todo o resto, inclusive o codigo.
  // - Modelo de template (tabela fictícia "exemplo"):
  //   `update exemplo set campo = ${textoSql(dados.nome)} where id = ${numeroSql(dados.id)}`
  return "";
}

/**
 * Monta o comando que exclui um produto pelo código.
 * @param {number} codigo Código do produto a excluir.
 * @returns {string} Texto do comando SQL de exclusão.
 */
export function excluirProduto(codigo) {
  // TODO: escreva o DELETE da tabela produto.
  // Dicas:
  // - Use o WHERE pela chave codigo, senão apaga a tabela inteira.
  // - Use numeroSql(codigo) para o valor.
  return "";
}
