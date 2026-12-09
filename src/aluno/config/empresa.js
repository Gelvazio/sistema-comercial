import { textoSql, numeroSql } from "../../base.js";

/**
 * CADASTRO DE EMPRESA (versão do aluno) — módulo CONFIG.
 *
 * Cada função abaixo devolve SOMENTE O TEXTO de um comando SQL. Quem executa o comando é a tela:
 * ela envia o texto devolvido ao Supabase pela função executa_sql_autenticado.
 * Escreva o SQL de cada função no lugar do TODO e troque o `return "";` pelo seu comando.
 *
 * Colunas da tabela empresa (mesmo estilo de transportadora e cliente):
 *   codigo         serial — gerado pelo banco, chave primária
 *   razao_social   varchar(200) — obrigatório
 *   nome_fantasia  varchar(200)
 *   cnpj           varchar(18)
 *   telefone       varchar(20)
 *   email          varchar(150)
 *   cidade         varchar(100)
 *   id_estado      integer — chave estrangeira de estado(codigo); na tela é um combobox
 *
 * Valores sempre pelos auxiliares de base.js (textoSql para texto, numeroSql para número):
 * eles escapam as aspas e evitam SQL injection. Nunca concatene o valor direto no SQL.
 */

/**
 * Monta o comando que insere um registro novo em empresa.
 * @param {{codigo: number, razao_social: string, nome_fantasia: string, cnpj: string,
 *   telefone: string, email: string, cidade: string, id_estado: number}} dados Campos do
 *   cadastro "Empresa".
 * @returns {string} Texto do comando SQL de inserção.
 */
export function inserirEmpresa(dados) {
  // TODO: escreva o INSERT da tabela empresa com as colunas razao_social, nome_fantasia, cnpj,
  // telefone, email, cidade, id_estado.
  // Dicas:
  // - NÃO coloque a coluna codigo: ela é gerada pelo banco (serial).
  // - Texto → textoSql(...); id_estado é chave estrangeira (número) → numeroSql(...); vazio
  //   vira null.
  // - Modelo de template (tabela fictícia "exemplo"):
  //   `insert into exemplo (campo) values (${textoSql(dados.nome)})`
  return "";
}

/**
 * Monta o comando que lista todos os registros de empresa.
 * @returns {string} Texto do comando SQL de consulta.
 */
export function listarEmpresa() {
  // TODO: escreva o SELECT das colunas da tabela empresa, na ordem da tabela.
  // Dica: coloque um ORDER BY pela chave (codigo) para a lista sair ordenada.
  return "";
}

/**
 * Monta o comando que altera um registro já cadastrado em empresa.
 * @param {{codigo: number, razao_social: string, nome_fantasia: string, cnpj: string,
 *   telefone: string, email: string, cidade: string, id_estado: number}} dados Campos do
 *   cadastro "Empresa".
 * @returns {string} Texto do comando SQL de alteração.
 */
export function atualizarEmpresa(dados) {
  // TODO: escreva o UPDATE da tabela empresa, alterando as colunas que não são a chave:
  // razao_social, nome_fantasia, cnpj, telefone, email, cidade, id_estado.
  // Dicas:
  // - Não esqueça do WHERE pela chave codigo: sem ele, todos os registros de empresa mudam.
  // - Texto → textoSql(...); id_estado e a chave codigo → numeroSql(...).
  // - Modelo de template (tabela fictícia "exemplo"):
  //   `update exemplo set campo = ${textoSql(dados.nome)} where id = ${numeroSql(dados.id)}`
  return "";
}

/**
 * Monta o comando que exclui um registro de empresa pelo código.
 * @param {number} codigo Código do registro a excluir.
 * @returns {string} Texto do comando SQL de exclusão.
 */
export function excluirEmpresa(codigo) {
  // TODO: escreva o DELETE da tabela empresa.
  // Dicas:
  // - Use o WHERE pela chave codigo, senão apaga a tabela inteira.
  // - Use numeroSql(codigo) para o valor.
  return "";
}
