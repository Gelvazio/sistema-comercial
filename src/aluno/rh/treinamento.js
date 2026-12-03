import { textoSql, numeroSql } from "../../base.js";

/**
 * CADASTRO DE TREINAMENTO (versão do aluno) — módulo RH.
 *
 * Cada função abaixo devolve SOMENTE O TEXTO de um comando SQL. Quem executa o comando é a tela:
 * ela envia o texto devolvido ao Supabase pela função executa_sql_autenticado.
 * Escreva o SQL de cada função no lugar do TODO e troque o `return "";` pelo seu comando.
 *
 * Colunas da tabela treinamento:
 *   id              bigint — gerado pelo banco (identity), chave primária
 *   id_funcionario  bigint — obrigatório; chave estrangeira de funcionario(id)
 *   curso           varchar(150) — obrigatório
 *   instituicao     varchar(150)
 *   carga_horaria   integer
 *   data_inicio     date — obrigatório
 *   data_conclusao  date
 *   situacao        varchar(12) — obrigatório; só aceita: inscrito, em andamento, concluido,
 *                     cancelado
 *
 * Valores sempre pelos auxiliares de base.js (textoSql para texto, numeroSql para número):
 * eles escapam as aspas e evitam SQL injection. Nunca concatene o valor direto no SQL.
 */

/**
 * Monta o comando que insere um registro novo em treinamento.
 * @param {{id: number, id_funcionario: number, curso: string, instituicao: string,
 *   carga_horaria: number, data_inicio: string, data_conclusao: string,
 *   situacao: string}} dados Campos do cadastro "Treinamento".
 * @returns {string} Texto do comando SQL de inserção.
 */
export function inserirTreinamento(dados) {
  // TODO: escreva o INSERT da tabela treinamento com as colunas id_funcionario, curso, instituicao,
  // carga_horaria, data_inicio, data_conclusao, situacao.
  // Dicas:
  // - NÃO coloque a coluna id: ela é gerada pelo banco (identity).
  // - Texto, data e hora → textoSql(...); número e chave estrangeira (id_...) → numeroSql(...).
  // - Modelo de template (tabela fictícia "exemplo"):
  //   `insert into exemplo (campo) values (${textoSql(dados.nome)})`
  return "";
}

/**
 * Monta o comando que lista todos os registros de treinamento.
 * @returns {string} Texto do comando SQL de consulta.
 */
export function listarTreinamento() {
  // TODO: escreva o SELECT das colunas da tabela treinamento, na ordem da tabela.
  // Dica: coloque um ORDER BY pela chave (id) para a lista sair ordenada.
  return "";
}

/**
 * Monta o comando que altera um registro já cadastrado em treinamento.
 * @param {{id: number, id_funcionario: number, curso: string, instituicao: string,
 *   carga_horaria: number, data_inicio: string, data_conclusao: string,
 *   situacao: string}} dados Campos do cadastro "Treinamento".
 * @returns {string} Texto do comando SQL de alteração.
 */
export function atualizarTreinamento(dados) {
  // TODO: escreva o UPDATE da tabela treinamento, alterando as colunas que não são a chave:
  // id_funcionario, curso, instituicao, carga_horaria, data_inicio, data_conclusao, situacao.
  // Dicas:
  // - Não esqueça do WHERE pela chave id: sem ele, todos os registros de treinamento mudam.
  // - Texto, data e hora → textoSql(...); número, chave estrangeira e a chave id → numeroSql(...).
  // - Modelo de template (tabela fictícia "exemplo"):
  //   `update exemplo set campo = ${textoSql(dados.nome)} where id = ${numeroSql(dados.id)}`
  return "";
}

/**
 * Monta o comando que exclui um registro de treinamento pelo id.
 * @param {number} id Id do registro a excluir.
 * @returns {string} Texto do comando SQL de exclusão.
 */
export function excluirTreinamento(id) {
  // TODO: escreva o DELETE da tabela treinamento.
  // Dicas:
  // - Use o WHERE pela chave id, senão apaga a tabela inteira.
  // - Use numeroSql(id) para o valor.
  return "";
}
