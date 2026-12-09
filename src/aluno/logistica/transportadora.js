import { textoSql, numeroSql } from "../../base.js";

/**
 * CADASTRO DE TRANSPORTADORA (versão do aluno) — módulo Logística.
 *
 * Cada função abaixo devolve SOMENTE O TEXTO de um comando SQL. Quem executa o comando é a tela:
 * ela envia o texto devolvido ao Supabase pela função executa_sql_autenticado.
 * Escreva o SQL de cada função no lugar do TODO e troque o `return "";` pelo seu comando.
 *
 * Colunas da tabela transportadora (mesmo estilo de fornecedor e cliente):
 *   codigo     serial — gerado pelo banco, chave primária
 *   nome       varchar(200) — obrigatório
 *   cnpj       varchar(18)
 *   telefone   varchar(20)
 *   email      varchar(150)
 *   cidade     varchar(100)
 *   id_estado  integer — chave estrangeira de estado(codigo); na tela é um combobox
 *
 * Valores sempre pelos auxiliares de base.js (textoSql para texto, numeroSql para número):
 * eles escapam as aspas e evitam SQL injection. Nunca concatene o valor direto no SQL.
 */

/**
 * Monta o comando que insere um registro novo em transportadora.
 * @param {{codigo: number, nome: string, cnpj: string, telefone: string, email: string,
 *   cidade: string, id_estado: number}} dados Campos do cadastro.
 * @returns {string} Texto do comando SQL de inserção.
 */
export function inserirTransportadora(dados) {
  // TODO: escreva o INSERT da tabela transportadora com as colunas nome, cnpj,
  // telefone, email, cidade, id_estado.
  // Dicas:
  // - NÃO coloque a coluna codigo: ela é gerada pelo banco (serial).
  // - nome, cnpj, telefone, email e cidade são texto → textoSql(...).
  // - id_estado é chave estrangeira (número) → numeroSql(...); vazio vira null.
  // - Modelo de template (tabela fictícia "exemplo"):
  //   `insert into exemplo (campo) values (${textoSql(dados.nome)})`
  return "";
}

/**
 * Monta o comando que lista todos os registros de transportadora.
 * @returns {string} Texto do comando SQL de consulta.
 */
export function listarTransportadora() {
  // TODO: escreva o SELECT das colunas da tabela transportadora, na ordem da tabela.
  // Dica: coloque um ORDER BY pela chave (codigo) para a lista sair ordenada.
  return "";
}

/**
 * Monta o comando que altera um registro já cadastrado em transportadora.
 * @param {{codigo: number, nome: string, cnpj: string, telefone: string, email: string,
 *   cidade: string, id_estado: number}} dados Campos do cadastro.
 * @returns {string} Texto do comando SQL de alteração.
 */
export function atualizarTransportadora(dados) {
  // TODO: escreva o UPDATE da tabela transportadora, alterando as colunas que não são a chave.
  // Dicas:
  // - Não esqueça do WHERE pela chave codigo: sem ele, todas as transportadoras mudam.
  // - Texto → textoSql(...); id_estado e a chave codigo → numeroSql(...).
  // - Modelo de template (tabela fictícia "exemplo"):
  //   `update exemplo set campo = ${textoSql(dados.nome)} where id = ${numeroSql(dados.id)}`
  return "";
}

/**
 * Monta o comando que exclui um registro de transportadora pelo código.
 * @param {number} codigo Código do registro a excluir.
 * @returns {string} Texto do comando SQL de exclusão.
 */
export function excluirTransportadora(codigo) {
  // TODO: escreva o DELETE da tabela transportadora.
  // Dicas:
  // - Use o WHERE pela chave codigo, senão apaga a tabela inteira.
  // - Use numeroSql(codigo) para o valor.
  return "";
}
