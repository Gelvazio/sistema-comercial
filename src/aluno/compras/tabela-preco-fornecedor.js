import { textoSql, numeroSql } from "../../base.js";

/**
 * TABELA DE PREÇO DO FORNECEDOR (versão do aluno).
 *
 * Cada função abaixo devolve SOMENTE O TEXTO de um comando SQL. Quem executa o comando é a tela
 * (compras/tabela-preco-fornecedor.html): ela envia o texto devolvido ao Supabase pela função
 * executa_sql_autenticado. Escreva o SQL de cada função no lugar do TODO e troque o
 * `return "";` pelo seu comando. Enquanto a função devolver "", a tela só mostra o aviso
 * "Escreva o SQL de ..." e não grava nada.
 *
 * Antes, no SQL Editor do Supabase, crie a tabela tabela_preco_fornecedor (depois de
 * fornecedor e produto), com:
 *   id             bigint, gerado pelo banco (identity), chave primária
 *   id_fornecedor  integer, obrigatório, chave estrangeira para fornecedor(codigo)
 *   id_produto     integer, obrigatório, chave estrangeira para produto(codigo)
 *   preco          numeric(10,2), obrigatório, nunca negativo
 *   prazo          integer, prazo de entrega em dias (0 ou mais)
 *   minimo         integer, pedido mínimo (0 ou mais)
 *   validade       date, "válido até"
 *
 * O nome de cada coluna é o mesmo do campo do formulário (name=): a tela monta a tabela e
 * preenche o formulário pelos nomes que o SELECT devolve.
 *
 * Valores sempre pelos auxiliares de base.js (textoSql para texto e data, numeroSql para
 * número): eles escapam as aspas e evitam SQL injection. Nunca concatene o valor direto no SQL.
 */

/**
 * Monta o comando que insere um preço novo.
 * @param {{id_fornecedor: string, id_produto: string, preco: string, prazo: string,
 *   minimo: string, validade: string}} dados Campos da tela.
 * @returns {string} Texto do comando SQL de inserção.
 */
export function inserirPrecoFornecedor(dados) {
  // TODO: escreva o INSERT da tabela tabela_preco_fornecedor com todas as colunas, menos o id.
  // Dicas:
  // - NÃO coloque a coluna id: ela é gerada pelo banco (identity).
  // - A data (validade) → textoSql(...); vazia, vira null. Preço, prazo, mínimo e os códigos
  //   de fornecedor e produto (id_fornecedor, id_produto) → numeroSql(...).
  // - Modelo de template (tabela fictícia "exemplo"):
  //   `insert into exemplo (campo) values (${textoSql(dados.nome)})`
  return "";
}

/**
 * Monta o comando que lista todos os preços.
 * @returns {string} Texto do comando SQL de consulta.
 */
export function listarPrecosFornecedor() {
  // TODO: escreva o SELECT da tabela tabela_preco_fornecedor com o id e as colunas na ordem
  // do formulário.
  // Dicas:
  // - As colunas precisam ter o mesmo nome dos campos da tela (id_fornecedor, id_produto...).
  // - Coloque um ORDER BY pela chave (id) para a lista sair ordenada.
  return "";
}

/**
 * Monta o comando que altera um preço já lançado.
 * @param {{id: number, id_fornecedor: string, id_produto: string, preco: string,
 *   prazo: string, minimo: string, validade: string}} dados Campos da tela.
 * @returns {string} Texto do comando SQL de alteração.
 */
export function atualizarPrecoFornecedor(dados) {
  // TODO: escreva o UPDATE da tabela tabela_preco_fornecedor, alterando as colunas que não
  // são a chave.
  // Dicas:
  // - Não esqueça do WHERE pela chave id: sem ele, todos os preços mudam.
  // - A data (validade) → textoSql(...); os números e a chave id → numeroSql(...).
  // - Modelo de template (tabela fictícia "exemplo"):
  //   `update exemplo set campo = ${textoSql(dados.nome)} where id = ${numeroSql(dados.id)}`
  return "";
}

/**
 * Monta o comando que exclui um preço pelo id.
 * @param {number} id Id do preço a excluir.
 * @returns {string} Texto do comando SQL de exclusão.
 */
export function excluirPrecoFornecedor(id) {
  // TODO: escreva o DELETE da tabela tabela_preco_fornecedor.
  // Dicas:
  // - Use o WHERE pela chave id, senão apaga a tabela inteira.
  // - Use numeroSql(id) para o valor.
  return "";
}
