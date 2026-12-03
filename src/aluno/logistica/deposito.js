import { textoSql, numeroSql } from "../../base.js";

/**
 * CADASTRO DE DEPÓSITO (versão do aluno) — módulo Logística.
 *
 * Cada função abaixo devolve SOMENTE O TEXTO de um comando SQL. Quem executa o comando é a tela:
 * ela envia o texto devolvido ao Supabase pela função executa_sql_autenticado.
 * Escreva o SQL de cada função no lugar do TODO e troque o `return "";` pelo seu comando.
 *
 * Colunas da tabela deposito:
 *   id        bigint — gerado pelo banco (identity), chave primária
 *   nome      varchar(100) — obrigatório; não repete
 *   tipo      varchar(30) — obrigatório; Almoxarifado, Depósito ou Centro de distribuição
 *   endereco  varchar(150)
 *   situacao  varchar(10) — obrigatório; Ativo ou Inativo (padrão Ativo)
 *
 * Valores sempre pelos auxiliares de base.js (textoSql para texto, numeroSql para número):
 * eles escapam as aspas e evitam SQL injection. Nunca concatene o valor direto no SQL.
 */

/**
 * Monta o comando que insere um registro novo em deposito.
 * @param {object} dados Campos do cadastro "Depósito".
 * @returns {string} Texto do comando SQL de inserção.
 */
export function inserirDeposito(dados) {
  // TODO: escreva o INSERT da tabela deposito com as colunas nome, tipo, endereco, situacao.
  // Dicas:
  // - NÃO coloque a coluna id: ela é gerada pelo banco (identity).
  // - Aqui: nome, tipo, endereco, situacao → textoSql.
  // - Texto → textoSql(...); número e chave estrangeira (id_...) → numeroSql(...).
  // - Modelo de template (tabela fictícia "exemplo"):
  //   `insert into exemplo (campo) values (${textoSql(dados.nome)})`
  return "";
}

/**
 * Monta o comando que lista todos os registros de deposito.
 * @returns {string} Texto do comando SQL de consulta.
 */
export function listarDeposito() {
  // TODO: escreva o SELECT das colunas da tabela deposito, na ordem da tabela.
  // Dica: coloque um ORDER BY pela coluna id para a lista sair ordenada.
  return "";
}

/**
 * Monta o comando que altera um registro já cadastrado em deposito.
 * @param {object} dados Campos do cadastro "Depósito".
 * @returns {string} Texto do comando SQL de alteração.
 */
export function atualizarDeposito(dados) {
  // TODO: escreva o UPDATE da tabela deposito, alterando as colunas que não são a chave:
  // nome, tipo, endereco, situacao.
  // Dicas:
  // - Não esqueça do WHERE pela chave id: sem ele, todos os registros de deposito mudam.
  // - Texto → textoSql(...); número e chave estrangeira (id_...) → numeroSql(...).
  // - A chave id também vai com numeroSql(...).
  // - Modelo de template (tabela fictícia "exemplo"):
  //   `update exemplo set campo = ${textoSql(dados.nome)} where id = ${numeroSql(dados.id)}`
  return "";
}

/**
 * Monta o comando que exclui um registro de deposito pelo id.
 * @param {number} id Id do registro a excluir.
 * @returns {string} Texto do comando SQL de exclusão.
 */
export function excluirDeposito(id) {
  // TODO: escreva o DELETE da tabela deposito.
  // Dicas:
  // - Use o WHERE pela chave id, senão apaga a tabela inteira.
  // - Use numeroSql(id) para o valor.
  return "";
}
