import { textoSql, numeroSql } from "../../base.js";

/**
 * CADASTRO DE ADMISSÃO / DEMISSÃO (versão do aluno) — módulo RH.
 *
 * Cada função abaixo devolve SOMENTE O TEXTO de um comando SQL. Quem executa o comando é a tela:
 * ela envia o texto devolvido ao Supabase pela função executa_sql_autenticado.
 * Escreva o SQL de cada função no lugar do TODO e troque o `return "";` pelo seu comando.
 *
 * Colunas da tabela admissao_demissao:
 *   id              bigint — gerado pelo banco (identity), chave primária
 *   id_funcionario  bigint — obrigatório; chave estrangeira de funcionario(id)
 *   tipo            varchar(10) — obrigatório; só aceita: admissao, demissao
 *   data_movimento  date — obrigatório
 *   motivo          varchar(200)
 *
 * Valores sempre pelos auxiliares de base.js (textoSql para texto, numeroSql para número):
 * eles escapam as aspas e evitam SQL injection. Nunca concatene o valor direto no SQL.
 */

/**
 * Monta o comando que insere um registro novo em admissao_demissao.
 * @param {{id: number, id_funcionario: number, tipo: string, data_movimento: string,
 *   motivo: string}} dados Campos do cadastro "Admissão / Demissão".
 * @returns {string} Texto do comando SQL de inserção.
 */
export function inserirAdmissaoDemissao(dados) {
  // TODO: escreva o INSERT da tabela admissao_demissao com as colunas id_funcionario, tipo,
  // data_movimento, motivo.
  // Dicas:
  // - NÃO coloque a coluna id: ela é gerada pelo banco (identity).
  // - Texto, data e hora → textoSql(...); número e chave estrangeira (id_...) → numeroSql(...).
  // - Modelo de template (tabela fictícia "exemplo"):
  //   `insert into exemplo (campo) values (${textoSql(dados.nome)})`
  return "";
}

/**
 * Monta o comando que lista todos os registros de admissao_demissao.
 * @returns {string} Texto do comando SQL de consulta.
 */
export function listarAdmissaoDemissao() {
  // TODO: escreva o SELECT das colunas da tabela admissao_demissao, na ordem da tabela.
  // Dica: coloque um ORDER BY pela chave (id) para a lista sair ordenada.
  return "";
}

/**
 * Monta o comando que altera um registro já cadastrado em admissao_demissao.
 * @param {{id: number, id_funcionario: number, tipo: string, data_movimento: string,
 *   motivo: string}} dados Campos do cadastro "Admissão / Demissão".
 * @returns {string} Texto do comando SQL de alteração.
 */
export function atualizarAdmissaoDemissao(dados) {
  // TODO: escreva o UPDATE da tabela admissao_demissao, alterando as colunas que não são a chave:
  // id_funcionario, tipo, data_movimento, motivo.
  // Dicas:
  // - Não esqueça do WHERE pela chave id: sem ele, todos os registros de admissao_demissao mudam.
  // - Texto, data e hora → textoSql(...); número, chave estrangeira e a chave id → numeroSql(...).
  // - Modelo de template (tabela fictícia "exemplo"):
  //   `update exemplo set campo = ${textoSql(dados.nome)} where id = ${numeroSql(dados.id)}`
  return "";
}

/**
 * Monta o comando que exclui um registro de admissao_demissao pelo id.
 * @param {number} id Id do registro a excluir.
 * @returns {string} Texto do comando SQL de exclusão.
 */
export function excluirAdmissaoDemissao(id) {
  // TODO: escreva o DELETE da tabela admissao_demissao.
  // Dicas:
  // - Use o WHERE pela chave id, senão apaga a tabela inteira.
  // - Use numeroSql(id) para o valor.
  return "";
}
