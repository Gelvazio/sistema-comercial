import { textoSql, numeroSql } from "../../base.js";

/**
 * CADASTRO DE PARÂMETROS (versão do aluno) — módulo CONFIG.
 *
 * Cada função abaixo devolve SOMENTE O TEXTO de um comando SQL. Quem executa o comando é a tela:
 * ela envia o texto devolvido ao Supabase pela função executa_sql_autenticado.
 * Escreva o SQL de cada função no lugar do TODO e troque o `return "";` pelo seu comando.
 *
 * Colunas da tabela parametros:
 *   id     bigint — gerado pelo banco (identity), chave primária
 *   dados  jsonb — lista de parâmetros (dados.dados chega como array); obrigatório
 *
 * Formato de dados.dados (cada parâmetro tem nome, tipo e valor):
 *   [{ "nome": "Moeda", "tipo": "fixo", "valor": "BRL" },
 *    { "nome": "Aceita fiado", "tipo": "sim_nao", "valor": 1 },
 *    { "nome": "Formas de pagamento", "tipo": "lista", "valor": ["pix", "cartão"] }]
 *   tipo "fixo" = um texto; "sim_nao" = 1 ou 0; "lista" = array de textos.
 *
 * Valores sempre pelos auxiliares de base.js (textoSql para texto, numeroSql para número):
 * eles escapam as aspas e evitam SQL injection. Nunca concatene o valor direto no SQL.
 */

/**
 * Monta o comando que insere um registro novo em parametros.
 * @param {{id: number, dados: object[]}} dados Campos do cadastro "Parâmetros".
 * @returns {string} Texto do comando SQL de inserção.
 */
export function inserirParametros(dados) {
  // TODO: escreva o INSERT da tabela parametros com as colunas dados.
  // Dicas:
  // - NÃO coloque a coluna id: ela é gerada pelo banco (identity).
  // - Texto, data e hora → textoSql(...); número e chave estrangeira (id_...) → numeroSql(...).
  // - A coluna dados é jsonb: dados.dados já chega como array; transforme em texto com
  //   JSON.stringify(...), passe por textoSql(...) e termine o valor com ::jsonb.
  // - Modelo de template (tabela fictícia "exemplo"):
  //   `insert into exemplo (campo) values (${textoSql(dados.nome)})`
  return "";
}

/**
 * Monta o comando que lista todos os registros de parametros.
 * @returns {string} Texto do comando SQL de consulta.
 */
export function listarParametros() {
  // TODO: escreva o SELECT das colunas da tabela parametros, na ordem da tabela.
  // Dica: coloque um ORDER BY pela chave (id) para a lista sair ordenada.
  return "";
}

/**
 * Monta o comando que altera um registro já cadastrado em parametros.
 * @param {{id: number, dados: object[]}} dados Campos do cadastro "Parâmetros".
 * @returns {string} Texto do comando SQL de alteração.
 */
export function atualizarParametros(dados) {
  // TODO: escreva o UPDATE da tabela parametros, alterando as colunas que não são a chave: dados.
  // Dicas:
  // - Não esqueça do WHERE pela chave id: sem ele, todos os registros de parametros mudam.
  // - Texto, data e hora → textoSql(...); número, chave estrangeira e a chave id → numeroSql(...).
  // - jsonb: textoSql(JSON.stringify(dados.dados)) seguido de ::jsonb.
  // - Modelo de template (tabela fictícia "exemplo"):
  //   `update exemplo set campo = ${textoSql(dados.nome)} where id = ${numeroSql(dados.id)}`
  return "";
}

/**
 * Monta o comando que exclui um registro de parametros pelo id.
 * @param {number} id Id do registro a excluir.
 * @returns {string} Texto do comando SQL de exclusão.
 */
export function excluirParametros(id) {
  // TODO: escreva o DELETE da tabela parametros.
  // Dicas:
  // - Use o WHERE pela chave id, senão apaga a tabela inteira.
  // - Use numeroSql(id) para o valor.
  return "";
}
