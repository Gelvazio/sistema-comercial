import { textoSql, numeroSql } from "../../base.js";

/**
 * CADASTRO DE PRODUTO (versão do aluno).
 *
 * Cada função abaixo devolve SOMENTE O TEXTO de um comando SQL. Quem executa o comando é a tela:
 * ela envia o texto devolvido ao Supabase pela função executa_sql_autenticado.
 * Escreva o SQL de cada função no lugar do TODO e troque o `return "";` pelo seu comando.
 *
 * A coluna id_categoria liga o produto à tabela categoria (db/06-produto-categoria.sql); na
 * tela ela é o combobox "Categoria" e chega em dados.id_categoria como o código (ou vazio).
 *
 * Valores sempre pelos auxiliares de base.js (textoSql para texto, numeroSql para número):
 * eles escapam as aspas e evitam SQL injection. Nunca concatene o valor direto no SQL.
 */

/**
 * Monta o comando que insere um produto novo.
 * @param {{codigo: number, descricao: string, preco: number, id_categoria: number}} dados
 *   Campos do produto.
 * @returns {string} Texto do comando SQL de inserção.
 */
export function inserirProduto(dados) {
  // TODO: escreva o INSERT da tabela produto com as colunas descricao, preco e id_categoria.
  // Dicas:
  // - NÃO coloque a coluna codigo: ela é gerada pelo banco (identity) e o
  //   PostgreSQL recusa valor nela.
  // - Use textoSql(dados.descricao) para o texto e numeroSql para os números (preco e
  //   id_categoria). Categoria vazia vira null: o produto fica sem categoria.
  // - Modelo de template (tabela fictícia "exemplo", só para mostrar a sintaxe):
  //   `insert into exemplo (campo) values (${textoSql(dados.nome)})`
  return "";
}

/**
 * Monta o comando que lista todos os produtos.
 * @returns {string} Texto do comando SQL de consulta.
 */
export function listarProduto() {
  // TODO: escreva o SELECT das colunas da tabela produto, na ordem da tabela.
  // Dicas:
  // - Use o comando de consulta (SELECT) e não há valores a inserir aqui.
  // - Coloque um ORDER BY pela chave (codigo) para a lista sair ordenada.
  return "";
}

/**
 * Monta o comando que altera um produto já cadastrado.
 * @param {{codigo: number, descricao: string, preco: number}} dados Campos do produto.
 * @returns {string} Texto do comando SQL de alteração.
 */
export function atualizarProduto(dados) {
  // TODO: escreva o UPDATE da tabela produto, alterando descricao, preco e id_categoria.
  // Dicas:
  // - Não esqueça do WHERE pela chave codigo: sem ele, todos os produtos mudam.
  // - Use textoSql para a descricao e numeroSql para o preco, o id_categoria e o codigo.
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
