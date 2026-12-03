import { textoSql, numeroSql } from "../../base.js";

/**
 * CADASTRO DE CARGO (versão do aluno) — módulo RH.
 *
 * Cada função abaixo devolve SOMENTE O TEXTO de um comando SQL. Quem executa o comando é a tela:
 * ela envia o texto devolvido ao Supabase pela função executa_sql_autenticado.
 * Escreva o SQL de cada função no lugar do TODO e troque o `return "";` pelo seu comando.
 *
 * Colunas da tabela cargo:
 *   id            bigint — gerado pelo banco (identity), chave primária
 *   nome          varchar(100) — obrigatório; não repete
 *   descricao     varchar(200)
 *   salario_base  numeric(10,2) — obrigatório
 *
 * Valores sempre pelos auxiliares de base.js (textoSql para texto, numeroSql para número):
 * eles escapam as aspas e evitam SQL injection. Nunca concatene o valor direto no SQL.
 */

/**
 * Monta o comando que insere um registro novo em cargo.
 * @param {{id: number, nome: string, descricao: string,
 *   salario_base: number}} dados Campos do cadastro "Cargo".
 * @returns {string} Texto do comando SQL de inserção.
 */
export function inserirCargo(dados) {
  // TODO: escreva o INSERT da tabela cargo com as colunas nome, descricao, salario_base.
  // Dicas:
  // - NÃO coloque a coluna id: ela é gerada pelo banco (identity).
  // - Texto, data e hora → textoSql(...); número e chave estrangeira (id_...) → numeroSql(...).
  // - Modelo de template (tabela fictícia "exemplo"):
  //   `insert into exemplo (campo) values (${textoSql(dados.nome)})`
  return "";
}

/**
 * Monta o comando que lista todos os registros de cargo.
 * @returns {string} Texto do comando SQL de consulta.
 */
export function listarCargo() {
  // TODO: escreva o SELECT das colunas da tabela cargo, na ordem da tabela.
  // Dica: coloque um ORDER BY pela chave (id) para a lista sair ordenada.
  return "";
}

/**
 * Monta o comando que altera um registro já cadastrado em cargo.
 * @param {{id: number, nome: string, descricao: string,
 *   salario_base: number}} dados Campos do cadastro "Cargo".
 * @returns {string} Texto do comando SQL de alteração.
 */
export function atualizarCargo(dados) {
  // TODO: escreva o UPDATE da tabela cargo, alterando as colunas que não são a chave: nome,
  // descricao, salario_base.
  // Dicas:
  // - Não esqueça do WHERE pela chave id: sem ele, todos os registros de cargo mudam.
  // - Texto, data e hora → textoSql(...); número, chave estrangeira e a chave id → numeroSql(...).
  // - Modelo de template (tabela fictícia "exemplo"):
  //   `update exemplo set campo = ${textoSql(dados.nome)} where id = ${numeroSql(dados.id)}`
  return "";
}

/**
 * Monta o comando que exclui um registro de cargo pelo id.
 * @param {number} id Id do registro a excluir.
 * @returns {string} Texto do comando SQL de exclusão.
 */
export function excluirCargo(id) {
  // TODO: escreva o DELETE da tabela cargo.
  // Dicas:
  // - Use o WHERE pela chave id, senão apaga a tabela inteira.
  // - Use numeroSql(id) para o valor.
  return "";
}
