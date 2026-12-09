import { textoSql, numeroSql } from "../../base.js";

/**
 * CADASTRO DE CLIENTE (versão do aluno).
 *
 * Cada função abaixo devolve SOMENTE O TEXTO de um comando SQL. Quem executa o comando é a tela:
 * ela envia o texto devolvido ao Supabase pela função executa_sql_autenticado.
 * Escreva o SQL de cada função no lugar do TODO e troque o `return "";` pelo seu comando.
 *
 * Valores sempre pelos auxiliares de base.js (textoSql para texto, numeroSql para número):
 * eles escapam as aspas e evitam SQL injection. Nunca concatene o valor direto no SQL.
 */

/**
 * Monta o comando que insere um cliente novo.
 * @param {{codigo: number, nome: string, idade: number, telefone: string, id_estado: number,
 *   cidade: string, salario: number}} dados Campos do cliente.
 * @returns {string} Texto do comando SQL de inserção.
 */
export function inserirCliente(dados) {
  // TODO: escreva o INSERT da tabela cliente com as colunas nome, idade, telefone,
  // id_estado, cidade e salario (na ordem que você criou a tabela).
  // Dicas:
  // - NÃO coloque a coluna codigo: ela é gerada pelo banco (serial).
  // - A tabela cliente não tem a coluna "estado": o estado é a chave estrangeira id_estado,
  //   que guarda o CÓDIGO do estado (veja o CREATE TABLE cliente do script do banco).
  // - Texto (nome, telefone, cidade) → textoSql(...).
  // - Número (idade, id_estado, salario) → numeroSql(...).
  // - Modelo de template (tabela fictícia "exemplo"):
  //   `insert into exemplo (campo) values (${textoSql(dados.nome)})`
  return "";
}

/**
 * Monta o comando que lista todos os clientes.
 * @returns {string} Texto do comando SQL de consulta.
 */
export function listarCliente() {
  // TODO: escreva o SELECT das colunas da tabela cliente, na ordem da tabela
  // (codigo, nome, idade, telefone, id_estado, cidade, salario).
  // Dicas:
  // - Use o comando de consulta (SELECT); não há valores a inserir aqui.
  // - Coloque um ORDER BY pela chave (codigo) para a lista sair ordenada.
  return "";
}

/**
 * Monta o comando que altera um cliente já cadastrado.
 * @param {{codigo: number, nome: string, idade: number, telefone: string, id_estado: number,
 *   cidade: string, salario: number}} dados Campos do cliente.
 * @returns {string} Texto do comando SQL de alteração.
 */
export function atualizarCliente(dados) {
  // TODO: escreva o UPDATE da tabela cliente, alterando as colunas que não são a chave.
  // Dicas:
  // - Não esqueça do WHERE pela chave codigo: sem ele, todos os clientes mudam.
  // - O estado é a coluna id_estado (código do estado, número), não "estado".
  // - Texto → textoSql(...); número → numeroSql(...).
  // - Modelo de template (tabela fictícia "exemplo"):
  //   `update exemplo set campo = ${textoSql(dados.nome)} where id = ${numeroSql(dados.id)}`
  return "";
}

/**
 * Monta o comando que exclui um cliente pelo código.
 * @param {number} codigo Código do cliente a excluir.
 * @returns {string} Texto do comando SQL de exclusão.
 */
export function excluirCliente(codigo) {
  // TODO: escreva o DELETE da tabela cliente.
  // Dicas:
  // - Use o WHERE pela chave codigo, senão apaga a tabela inteira.
  // - Use numeroSql(codigo) para o valor.
  return "";
}
