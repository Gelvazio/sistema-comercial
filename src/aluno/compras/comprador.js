import { textoSql, numeroSql } from "../../base.js";

/**
 * CADASTRO DE COMPRADOR (versão do aluno) — módulo Compras.
 *
 * Cada função abaixo devolve SOMENTE O TEXTO de um comando SQL. Quem executa o comando é a tela:
 * ela envia o texto devolvido ao Supabase pela função executa_sql_autenticado.
 * Escreva o SQL de cada função no lugar do TODO e troque o `return "";` pelo seu comando.
 *
 * Colunas da tabela comprador:
 *   id        bigint — gerado pelo banco (identity), chave primária
 *   nome      varchar(100) — obrigatório
 *   email     varchar(100)
 *   telefone  varchar(20)
 *   situacao  varchar(10) — obrigatório; 'Ativo' ou 'Inativo' (padrão 'Ativo')
 *
 * Valores sempre pelos auxiliares de base.js (textoSql para texto, numeroSql para número):
 * eles escapam as aspas e evitam SQL injection. Nunca concatene o valor direto no SQL.
 */

/**
 * Monta o comando que insere um registro novo em comprador.
 * @param {{id: number, nome: string, email: string, telefone: string,
 *   situacao: string}} dados Campos do cadastro "Comprador".
 * @returns {string} Texto do comando SQL de inserção.
 */
export function inserirComprador(dados) {
  // TODO: escreva o INSERT da tabela comprador com as colunas nome, email, telefone, situacao.
  // Dicas:
  // - NÃO coloque a coluna id: ela é gerada pelo banco (identity).
  // - Texto, data e hora → textoSql(...); número e chave estrangeira (id_...) → numeroSql(...).
  // - Modelo de template (tabela fictícia "exemplo"):
  //   `insert into exemplo (campo) values (${textoSql(dados.nome)})`
  return "";
}

/**
 * Monta o comando que lista todos os registros de comprador.
 * @returns {string} Texto do comando SQL de consulta.
 */
export function listarComprador() {
  // TODO: escreva o SELECT das colunas da tabela comprador, na ordem da tabela.
  // Dica: coloque um ORDER BY pela chave (id) para a lista sair ordenada.
  return "";
}

/**
 * Monta o comando que altera um registro já cadastrado em comprador.
 * @param {{id: number, nome: string, email: string, telefone: string,
 *   situacao: string}} dados Campos do cadastro "Comprador".
 * @returns {string} Texto do comando SQL de alteração.
 */
export function atualizarComprador(dados) {
  // TODO: escreva o UPDATE da tabela comprador, alterando as colunas que não são a chave: nome,
  // email, telefone, situacao.
  // Dicas:
  // - Não esqueça do WHERE pela chave id: sem ele, todos os registros de comprador mudam.
  // - Texto, data e hora → textoSql(...); número, chave estrangeira e a chave id → numeroSql(...).
  // - Modelo de template (tabela fictícia "exemplo"):
  //   `update exemplo set campo = ${textoSql(dados.nome)} where id = ${numeroSql(dados.id)}`
  return "";
}

/**
 * Monta o comando que exclui um registro de comprador pelo id.
 * @param {number} id Id do registro a excluir.
 * @returns {string} Texto do comando SQL de exclusão.
 */
export function excluirComprador(id) {
  // TODO: escreva o DELETE da tabela comprador.
  // Dicas:
  // - Use o WHERE pela chave id, senão apaga a tabela inteira.
  // - Use numeroSql(id) para o valor.
  return "";
}
