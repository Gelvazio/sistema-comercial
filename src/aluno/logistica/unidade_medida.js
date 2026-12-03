import { textoSql, numeroSql } from "../../base.js";

/**
 * CADASTRO DE UNIDADE DE MEDIDA (versão do aluno) — módulo Logística.
 *
 * Cada função abaixo devolve SOMENTE O TEXTO de um comando SQL. Quem executa o comando é a tela:
 * ela envia o texto devolvido ao Supabase pela função executa_sql_autenticado.
 * Escreva o SQL de cada função no lugar do TODO e troque o `return "";` pelo seu comando.
 *
 * Colunas da tabela unidade_medida:
 *   id         bigint — gerado pelo banco (identity), chave primária
 *   sigla      varchar(6) — obrigatório; não repete
 *   descricao  varchar(60) — obrigatório
 *
 * Valores sempre pelos auxiliares de base.js (textoSql para texto, numeroSql para número):
 * eles escapam as aspas e evitam SQL injection. Nunca concatene o valor direto no SQL.
 */

/**
 * Monta o comando que insere um registro novo em unidade_medida.
 * @param {object} dados Campos do cadastro "Unidade de Medida".
 * @returns {string} Texto do comando SQL de inserção.
 */
export function inserirUnidadeMedida(dados) {
  // TODO: escreva o INSERT da tabela unidade_medida com as colunas sigla, descricao.
  // Dicas:
  // - NÃO coloque a coluna id: ela é gerada pelo banco (identity).
  // - Aqui: sigla, descricao → textoSql.
  // - Texto → textoSql(...); número e chave estrangeira (id_...) → numeroSql(...).
  // - Modelo de template (tabela fictícia "exemplo"):
  //   `insert into exemplo (campo) values (${textoSql(dados.nome)})`
  return "";
}

/**
 * Monta o comando que lista todos os registros de unidade_medida.
 * @returns {string} Texto do comando SQL de consulta.
 */
export function listarUnidadeMedida() {
  // TODO: escreva o SELECT das colunas da tabela unidade_medida, na ordem da tabela.
  // Dica: coloque um ORDER BY pela coluna sigla para a lista sair ordenada.
  return "";
}

/**
 * Monta o comando que altera um registro já cadastrado em unidade_medida.
 * @param {object} dados Campos do cadastro "Unidade de Medida".
 * @returns {string} Texto do comando SQL de alteração.
 */
export function atualizarUnidadeMedida(dados) {
  // TODO: escreva o UPDATE da tabela unidade_medida, alterando as colunas que não são a chave:
  // sigla, descricao.
  // Dicas:
  // - Não esqueça do WHERE pela chave id: sem ele, todos os registros de unidade_medida mudam.
  // - Texto → textoSql(...); número e chave estrangeira (id_...) → numeroSql(...).
  // - A chave id também vai com numeroSql(...).
  // - Modelo de template (tabela fictícia "exemplo"):
  //   `update exemplo set campo = ${textoSql(dados.nome)} where id = ${numeroSql(dados.id)}`
  return "";
}

/**
 * Monta o comando que exclui um registro de unidade_medida pelo id.
 * @param {number} id Id do registro a excluir.
 * @returns {string} Texto do comando SQL de exclusão.
 */
export function excluirUnidadeMedida(id) {
  // TODO: escreva o DELETE da tabela unidade_medida.
  // Dicas:
  // - Use o WHERE pela chave id, senão apaga a tabela inteira.
  // - Use numeroSql(id) para o valor.
  return "";
}
