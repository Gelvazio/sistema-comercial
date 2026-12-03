import { numeroSql } from "../../base.js";

/**
 * CADASTRO DE CONVERSÃO DE UNIDADE (versão do aluno) — módulo Logística.
 *
 * Cada função abaixo devolve SOMENTE O TEXTO de um comando SQL. Quem executa o comando é a tela:
 * ela envia o texto devolvido ao Supabase pela função executa_sql_autenticado.
 * Escreva o SQL de cada função no lugar do TODO e troque o `return "";` pelo seu comando.
 *
 * Colunas da tabela unidade_conversao:
 *   id                  bigint — gerado pelo banco (identity), chave primária
 *   id_unidade_origem   bigint — obrigatório; chave estrangeira de unidade_medida(id)
 *   id_unidade_destino  bigint — obrigatório; chave estrangeira de unidade_medida(id)
 *   fator               decimal(12,4) — obrigatório; maior que zero
 *
 * Valores sempre pelos auxiliares de base.js (textoSql para texto, numeroSql para número):
 * eles escapam as aspas e evitam SQL injection. Nunca concatene o valor direto no SQL.
 */

/**
 * Monta o comando que insere um registro novo em unidade_conversao.
 * @param {object} dados Campos do cadastro "Conversão de Unidade".
 * @returns {string} Texto do comando SQL de inserção.
 */
export function inserirUnidadeConversao(dados) {
  // TODO: escreva o INSERT da tabela unidade_conversao com as colunas
  // id_unidade_origem, id_unidade_destino,
  // fator.
  // Dicas:
  // - NÃO coloque a coluna id: ela é gerada pelo banco (identity).
  // - Aqui: id_unidade_origem, id_unidade_destino, fator → numeroSql.
  // - Todas as colunas são número ou chave estrangeira (id_...) → numeroSql(...).
  // - Modelo de template (tabela fictícia "exemplo"):
  //   `insert into exemplo (campo) values (${textoSql(dados.nome)})`
  return "";
}

/**
 * Monta o comando que lista todos os registros de unidade_conversao.
 * @returns {string} Texto do comando SQL de consulta.
 */
export function listarUnidadeConversao() {
  // TODO: escreva o SELECT das colunas da tabela unidade_conversao, na ordem da tabela.
  // Dica: coloque um ORDER BY pela coluna id para a lista sair ordenada.
  return "";
}

/**
 * Monta o comando que altera um registro já cadastrado em unidade_conversao.
 * @param {object} dados Campos do cadastro "Conversão de Unidade".
 * @returns {string} Texto do comando SQL de alteração.
 */
export function atualizarUnidadeConversao(dados) {
  // TODO: escreva o UPDATE da tabela unidade_conversao, alterando as colunas que não são a chave:
  // id_unidade_origem, id_unidade_destino, fator.
  // Dicas:
  // - Não esqueça do WHERE pela chave id: sem ele, todos os registros de unidade_conversao mudam.
  // - Todas as colunas são número ou chave estrangeira (id_...) → numeroSql(...).
  // - A chave id também vai com numeroSql(...).
  // - Modelo de template (tabela fictícia "exemplo"):
  //   `update exemplo set campo = ${textoSql(dados.nome)} where id = ${numeroSql(dados.id)}`
  return "";
}

/**
 * Monta o comando que exclui um registro de unidade_conversao pelo id.
 * @param {number} id Id do registro a excluir.
 * @returns {string} Texto do comando SQL de exclusão.
 */
export function excluirUnidadeConversao(id) {
  // TODO: escreva o DELETE da tabela unidade_conversao.
  // Dicas:
  // - Use o WHERE pela chave id, senão apaga a tabela inteira.
  // - Use numeroSql(id) para o valor.
  return "";
}
