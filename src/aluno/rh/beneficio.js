import { textoSql, numeroSql } from "../../base.js";

/**
 * CADASTRO DE BENEFÍCIOS (versão do aluno) — módulo RH.
 *
 * Cada função abaixo devolve SOMENTE O TEXTO de um comando SQL. Quem executa o comando é a tela:
 * ela envia o texto devolvido ao Supabase pela função executa_sql_autenticado.
 * Escreva o SQL de cada função no lugar do TODO e troque o `return "";` pelo seu comando.
 *
 * Colunas da tabela beneficio:
 *   id              bigint — gerado pelo banco (identity), chave primária
 *   id_funcionario  bigint — obrigatório; chave estrangeira de funcionario(id)
 *   tipo            varchar(15) — obrigatório; só aceita: transporte, alimentacao, saude,
 *                     odontologico, outro
 *   descricao       varchar(150)
 *   valor_mensal    numeric(10,2) — obrigatório
 *   data_inicio     date — obrigatório
 *   data_fim        date
 *
 * Valores sempre pelos auxiliares de base.js (textoSql para texto, numeroSql para número):
 * eles escapam as aspas e evitam SQL injection. Nunca concatene o valor direto no SQL.
 */

/**
 * Monta o comando que insere um registro novo em beneficio.
 * @param {{id: number, id_funcionario: number, tipo: string, descricao: string,
 *   valor_mensal: number, data_inicio: string,
 *   data_fim: string}} dados Campos do cadastro "Benefícios".
 * @returns {string} Texto do comando SQL de inserção.
 */
export function inserirBeneficio(dados) {
  // TODO: escreva o INSERT da tabela beneficio com as colunas id_funcionario, tipo, descricao,
  // valor_mensal, data_inicio, data_fim.
  // Dicas:
  // - NÃO coloque a coluna id: ela é gerada pelo banco (identity).
  // - Texto, data e hora → textoSql(...); número e chave estrangeira (id_...) → numeroSql(...).
  // - Modelo de template (tabela fictícia "exemplo"):
  //   `insert into exemplo (campo) values (${textoSql(dados.nome)})`
  return "";
}

/**
 * Monta o comando que lista todos os registros de beneficio.
 * @returns {string} Texto do comando SQL de consulta.
 */
export function listarBeneficio() {
  // TODO: escreva o SELECT das colunas da tabela beneficio, na ordem da tabela.
  // Dica: coloque um ORDER BY pela chave (id) para a lista sair ordenada.
  return "";
}

/**
 * Monta o comando que altera um registro já cadastrado em beneficio.
 * @param {{id: number, id_funcionario: number, tipo: string, descricao: string,
 *   valor_mensal: number, data_inicio: string,
 *   data_fim: string}} dados Campos do cadastro "Benefícios".
 * @returns {string} Texto do comando SQL de alteração.
 */
export function atualizarBeneficio(dados) {
  // TODO: escreva o UPDATE da tabela beneficio, alterando as colunas que não são a chave:
  // id_funcionario, tipo, descricao, valor_mensal, data_inicio, data_fim.
  // Dicas:
  // - Não esqueça do WHERE pela chave id: sem ele, todos os registros de beneficio mudam.
  // - Texto, data e hora → textoSql(...); número, chave estrangeira e a chave id → numeroSql(...).
  // - Modelo de template (tabela fictícia "exemplo"):
  //   `update exemplo set campo = ${textoSql(dados.nome)} where id = ${numeroSql(dados.id)}`
  return "";
}

/**
 * Monta o comando que exclui um registro de beneficio pelo id.
 * @param {number} id Id do registro a excluir.
 * @returns {string} Texto do comando SQL de exclusão.
 */
export function excluirBeneficio(id) {
  // TODO: escreva o DELETE da tabela beneficio.
  // Dicas:
  // - Use o WHERE pela chave id, senão apaga a tabela inteira.
  // - Use numeroSql(id) para o valor.
  return "";
}
