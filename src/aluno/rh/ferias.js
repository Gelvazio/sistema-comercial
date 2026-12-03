import { textoSql, numeroSql } from "../../base.js";

/**
 * CADASTRO DE FÉRIAS (versão do aluno) — módulo RH.
 *
 * Cada função abaixo devolve SOMENTE O TEXTO de um comando SQL. Quem executa o comando é a tela:
 * ela envia o texto devolvido ao Supabase pela função executa_sql_autenticado.
 * Escreva o SQL de cada função no lugar do TODO e troque o `return "";` pelo seu comando.
 *
 * Colunas da tabela ferias:
 *   id              bigint — gerado pelo banco (identity), chave primária
 *   id_funcionario  bigint — obrigatório; chave estrangeira de funcionario(id)
 *   data_inicio     date — obrigatório
 *   data_fim        date — obrigatório
 *   dias            integer — calculado pelo banco: não entra no INSERT nem no UPDATE
 *   situacao        varchar(12) — obrigatório; só aceita: programada, em gozo, concluida, cancelada
 *
 * Regra da tabela: check (data_fim >= data_inicio)
 *
 * Valores sempre pelos auxiliares de base.js (textoSql para texto, numeroSql para número):
 * eles escapam as aspas e evitam SQL injection. Nunca concatene o valor direto no SQL.
 */

/**
 * Monta o comando que insere um registro novo em ferias.
 * @param {{id: number, id_funcionario: number, data_inicio: string, data_fim: string, dias: number,
 *   situacao: string}} dados Campos do cadastro "Férias".
 * @returns {string} Texto do comando SQL de inserção.
 */
export function inserirFerias(dados) {
  // TODO: escreva o INSERT da tabela ferias com as colunas id_funcionario, data_inicio, data_fim,
  // situacao.
  // Dicas:
  // - NÃO coloque a coluna id: ela é gerada pelo banco (identity).
  // - NÃO coloque dias: o banco calcula (coluna gerada).
  // - Texto, data e hora → textoSql(...); número e chave estrangeira (id_...) → numeroSql(...).
  // - Modelo de template (tabela fictícia "exemplo"):
  //   `insert into exemplo (campo) values (${textoSql(dados.nome)})`
  return "";
}

/**
 * Monta o comando que lista todos os registros de ferias.
 * @returns {string} Texto do comando SQL de consulta.
 */
export function listarFerias() {
  // TODO: escreva o SELECT das colunas da tabela ferias, na ordem da tabela.
  // Dica: coloque um ORDER BY pela chave (id) para a lista sair ordenada.
  return "";
}

/**
 * Monta o comando que altera um registro já cadastrado em ferias.
 * @param {{id: number, id_funcionario: number, data_inicio: string, data_fim: string, dias: number,
 *   situacao: string}} dados Campos do cadastro "Férias".
 * @returns {string} Texto do comando SQL de alteração.
 */
export function atualizarFerias(dados) {
  // TODO: escreva o UPDATE da tabela ferias, alterando as colunas que não são a chave:
  // id_funcionario, data_inicio, data_fim, situacao.
  // Dicas:
  // - Não esqueça do WHERE pela chave id: sem ele, todos os registros de ferias mudam.
  // - Texto, data e hora → textoSql(...); número, chave estrangeira e a chave id → numeroSql(...).
  // - NÃO altere dias: coluna calculada pelo banco.
  // - Modelo de template (tabela fictícia "exemplo"):
  //   `update exemplo set campo = ${textoSql(dados.nome)} where id = ${numeroSql(dados.id)}`
  return "";
}

/**
 * Monta o comando que exclui um registro de ferias pelo id.
 * @param {number} id Id do registro a excluir.
 * @returns {string} Texto do comando SQL de exclusão.
 */
export function excluirFerias(id) {
  // TODO: escreva o DELETE da tabela ferias.
  // Dicas:
  // - Use o WHERE pela chave id, senão apaga a tabela inteira.
  // - Use numeroSql(id) para o valor.
  return "";
}
