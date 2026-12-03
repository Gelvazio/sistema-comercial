import { textoSql, numeroSql } from "../../base.js";

/**
 * CADASTRO DE DEPARTAMENTO (versão do aluno) — módulo RH.
 *
 * Cada função abaixo devolve SOMENTE O TEXTO de um comando SQL. Quem executa o comando é a tela:
 * ela envia o texto devolvido ao Supabase pela função executa_sql_autenticado.
 * Escreva o SQL de cada função no lugar do TODO e troque o `return "";` pelo seu comando.
 *
 * Colunas da tabela departamento:
 *   id            bigint — gerado pelo banco (identity), chave primária
 *   nome          varchar(100) — obrigatório; não repete
 *   centro_custo  varchar(20)
 *   descricao     varchar(200)
 *
 * Valores sempre pelos auxiliares de base.js (textoSql para texto, numeroSql para número):
 * eles escapam as aspas e evitam SQL injection. Nunca concatene o valor direto no SQL.
 */

/**
 * Monta o comando que insere um registro novo em departamento.
 * @param {{id: number, nome: string, centro_custo: string,
 *   descricao: string}} dados Campos do cadastro "Departamento".
 * @returns {string} Texto do comando SQL de inserção.
 */
export function inserirDepartamento(dados) {
  // TODO: escreva o INSERT da tabela departamento com as colunas nome, centro_custo, descricao.
  // Dicas:
  // - NÃO coloque a coluna id: ela é gerada pelo banco (identity).
  // - Texto, data e hora → textoSql(...); número e chave estrangeira (id_...) → numeroSql(...).
  // - Modelo de template (tabela fictícia "exemplo"):
  //   `insert into exemplo (campo) values (${textoSql(dados.nome)})`
  return "";
}

/**
 * Monta o comando que lista todos os registros de departamento.
 * @returns {string} Texto do comando SQL de consulta.
 */
export function listarDepartamento() {
  // TODO: escreva o SELECT das colunas da tabela departamento, na ordem da tabela.
  // Dica: coloque um ORDER BY pela chave (id) para a lista sair ordenada.
  return "";
}

/**
 * Monta o comando que altera um registro já cadastrado em departamento.
 * @param {{id: number, nome: string, centro_custo: string,
 *   descricao: string}} dados Campos do cadastro "Departamento".
 * @returns {string} Texto do comando SQL de alteração.
 */
export function atualizarDepartamento(dados) {
  // TODO: escreva o UPDATE da tabela departamento, alterando as colunas que não são a chave: nome,
  // centro_custo, descricao.
  // Dicas:
  // - Não esqueça do WHERE pela chave id: sem ele, todos os registros de departamento mudam.
  // - Texto, data e hora → textoSql(...); número, chave estrangeira e a chave id → numeroSql(...).
  // - Modelo de template (tabela fictícia "exemplo"):
  //   `update exemplo set campo = ${textoSql(dados.nome)} where id = ${numeroSql(dados.id)}`
  return "";
}

/**
 * Monta o comando que exclui um registro de departamento pelo id.
 * @param {number} id Id do registro a excluir.
 * @returns {string} Texto do comando SQL de exclusão.
 */
export function excluirDepartamento(id) {
  // TODO: escreva o DELETE da tabela departamento.
  // Dicas:
  // - Use o WHERE pela chave id, senão apaga a tabela inteira.
  // - Use numeroSql(id) para o valor.
  return "";
}
