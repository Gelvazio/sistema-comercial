import { textoSql, numeroSql } from "../../base.js";

/**
 * CADASTRO DE PONTO / FREQUÊNCIA (versão do aluno) — módulo RH.
 *
 * Cada função abaixo devolve SOMENTE O TEXTO de um comando SQL. Quem executa o comando é a tela:
 * ela envia o texto devolvido ao Supabase pela função executa_sql_autenticado.
 * Escreva o SQL de cada função no lugar do TODO e troque o `return "";` pelo seu comando.
 *
 * Colunas da tabela ponto_frequencia:
 *   id              bigint — gerado pelo banco (identity), chave primária
 *   id_funcionario  bigint — obrigatório; chave estrangeira de funcionario(id)
 *   data_ponto      date — obrigatório
 *   hora_entrada    time
 *   hora_saida      time
 *   situacao        varchar(10) — obrigatório; só aceita: presente, falta, atestado, folga
 *   observacao      varchar(200)
 *
 * Regra da tabela: unique (id_funcionario, data_ponto)
 *
 * Valores sempre pelos auxiliares de base.js (textoSql para texto, numeroSql para número):
 * eles escapam as aspas e evitam SQL injection. Nunca concatene o valor direto no SQL.
 */

/**
 * Monta o comando que insere um registro novo em ponto_frequencia.
 * @param {{id: number, id_funcionario: number, data_ponto: string, hora_entrada: string,
 *   hora_saida: string, situacao: string,
 *   observacao: string}} dados Campos do cadastro "Ponto / Frequência".
 * @returns {string} Texto do comando SQL de inserção.
 */
export function inserirPontoFrequencia(dados) {
  // TODO: escreva o INSERT da tabela ponto_frequencia com as colunas id_funcionario, data_ponto,
  // hora_entrada, hora_saida, situacao, observacao.
  // Dicas:
  // - NÃO coloque a coluna id: ela é gerada pelo banco (identity).
  // - Texto, data e hora → textoSql(...); número e chave estrangeira (id_...) → numeroSql(...).
  // - Modelo de template (tabela fictícia "exemplo"):
  //   `insert into exemplo (campo) values (${textoSql(dados.nome)})`
  return "";
}

/**
 * Monta o comando que lista todos os registros de ponto_frequencia.
 * @returns {string} Texto do comando SQL de consulta.
 */
export function listarPontoFrequencia() {
  // TODO: escreva o SELECT das colunas da tabela ponto_frequencia, na ordem da tabela.
  // Dica: coloque um ORDER BY pela chave (id) para a lista sair ordenada.
  return "";
}

/**
 * Monta o comando que altera um registro já cadastrado em ponto_frequencia.
 * @param {{id: number, id_funcionario: number, data_ponto: string, hora_entrada: string,
 *   hora_saida: string, situacao: string,
 *   observacao: string}} dados Campos do cadastro "Ponto / Frequência".
 * @returns {string} Texto do comando SQL de alteração.
 */
export function atualizarPontoFrequencia(dados) {
  // TODO: escreva o UPDATE da tabela ponto_frequencia, alterando as colunas que não são a chave:
  // id_funcionario, data_ponto, hora_entrada, hora_saida, situacao, observacao.
  // Dicas:
  // - Não esqueça do WHERE pela chave id: sem ele, todos os registros de ponto_frequencia mudam.
  // - Texto, data e hora → textoSql(...); número, chave estrangeira e a chave id → numeroSql(...).
  // - Modelo de template (tabela fictícia "exemplo"):
  //   `update exemplo set campo = ${textoSql(dados.nome)} where id = ${numeroSql(dados.id)}`
  return "";
}

/**
 * Monta o comando que exclui um registro de ponto_frequencia pelo id.
 * @param {number} id Id do registro a excluir.
 * @returns {string} Texto do comando SQL de exclusão.
 */
export function excluirPontoFrequencia(id) {
  // TODO: escreva o DELETE da tabela ponto_frequencia.
  // Dicas:
  // - Use o WHERE pela chave id, senão apaga a tabela inteira.
  // - Use numeroSql(id) para o valor.
  return "";
}
