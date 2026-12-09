import { textoSql, numeroSql } from "../../base.js";

/**
 * CADASTRO DE CATEGORIA (versão do aluno).
 *
 * Cada função abaixo devolve SOMENTE O TEXTO de um comando SQL. Quem executa o comando é a tela:
 * ela envia o texto devolvido ao Supabase pela função executa_sql_autenticado.
 * Escreva o SQL de cada função no lugar do TODO e troque o `return "";` pelo seu comando.
 *
 * A tabela categoria é a do database-POSTGRESQL.sql: codigo (SERIAL, chave) e descricao
 * (varchar(100), obrigatória).
 *
 * Valores sempre pelos auxiliares de base.js (textoSql para texto, numeroSql para número):
 * eles escapam as aspas e evitam SQL injection. Nunca concatene o valor direto no SQL.
 */

/**
 * Monta o comando que insere uma categoria nova.
 * @param {{codigo: number, descricao: string}} dados Campos da categoria.
 * @returns {string} Texto do comando SQL de inserção.
 */
export function inserirCategoria(dados) {
  // TODO: escreva o INSERT da tabela categoria com a coluna descricao.
  // Dicas:
  // - NÃO coloque a coluna codigo: ela é gerada pelo banco (SERIAL).
  // - Texto → textoSql(...).
  // - Modelo de template (tabela fictícia "exemplo"):
  //   `insert into exemplo (campo) values (${textoSql(dados.nome)})`
  return "";
}

/**
 * Monta o comando que lista todas as categorias.
 * @returns {string} Texto do comando SQL de consulta.
 */
export function listarCategoria() {
  // TODO: escreva o SELECT das colunas da tabela categoria, na ordem da tabela.
  // Dica: coloque um ORDER BY pela chave (codigo) para a lista sair ordenada.
  return "";
}

/**
 * Monta o comando que altera uma categoria já cadastrada.
 * @param {{codigo: number, descricao: string}} dados Campos da categoria.
 * @returns {string} Texto do comando SQL de alteração.
 */
export function atualizarCategoria(dados) {
  // TODO: escreva o UPDATE da tabela categoria, alterando a descricao.
  // Dicas:
  // - Não esqueça do WHERE pela chave codigo: sem ele, todas as categorias mudam.
  // - Modelo de template (tabela fictícia "exemplo"):
  //   `update exemplo set campo = ${textoSql(dados.nome)} where id = ${numeroSql(dados.id)}`
  return "";
}

/**
 * Monta o comando que exclui uma categoria pelo código.
 * @param {number} codigo Código da categoria a excluir.
 * @returns {string} Texto do comando SQL de exclusão.
 */
export function excluirCategoria(codigo) {
  // TODO: escreva o DELETE da tabela categoria.
  // Dicas:
  // - Use o WHERE pela chave codigo, senão apaga a tabela inteira.
  // - Use numeroSql(codigo) para o valor.
  return "";
}
