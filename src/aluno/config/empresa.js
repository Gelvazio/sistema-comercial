import { textoSql, numeroSql } from "../../base.js";

/**
 * CADASTRO DE EMPRESA (versão do aluno) — módulo CONFIG.
 *
 * Cada função abaixo devolve SOMENTE O TEXTO de um comando SQL. Quem executa o comando é a tela:
 * ela envia o texto devolvido ao Supabase pela função executa_sql_autenticado.
 * Escreva o SQL de cada função no lugar do TODO e troque o `return "";` pelo seu comando.
 *
 * Colunas da tabela empresa:
 *   id                  bigint — gerado pelo banco (identity), chave primária
 *   razao_social        varchar(150) — obrigatório
 *   nome_fantasia       varchar(150)
 *   cnpj                char(14) — obrigatório; não repete
 *   inscricao_estadual  varchar(20)
 *   telefone            varchar(20)
 *   email               varchar(150)
 *   endereco            varchar(200)
 *   cidade              varchar(100) — obrigatório
 *   estado              char(2) — obrigatório
 *
 * Valores sempre pelos auxiliares de base.js (textoSql para texto, numeroSql para número):
 * eles escapam as aspas e evitam SQL injection. Nunca concatene o valor direto no SQL.
 */

/**
 * Monta o comando que insere um registro novo em empresa.
 * @param {{id: number, razao_social: string, nome_fantasia: string, cnpj: string,
 *   inscricao_estadual: string, telefone: string, email: string, endereco: string, cidade: string,
 *   estado: string}} dados Campos do cadastro "Empresa".
 * @returns {string} Texto do comando SQL de inserção.
 */
export function inserirEmpresa(dados) {
  // TODO: escreva o INSERT da tabela empresa com as colunas razao_social, nome_fantasia, cnpj,
  // inscricao_estadual, telefone, email, endereco, cidade, estado.
  // Dicas:
  // - NÃO coloque a coluna id: ela é gerada pelo banco (identity).
  // - Texto, data e hora → textoSql(...); número e chave estrangeira (id_...) → numeroSql(...).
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
  // Dica: coloque um ORDER BY pela chave (id) para a lista sair ordenada.
  return "";
}

/**
 * Monta o comando que altera um registro já cadastrado em empresa.
 * @param {{id: number, razao_social: string, nome_fantasia: string, cnpj: string,
 *   inscricao_estadual: string, telefone: string, email: string, endereco: string, cidade: string,
 *   estado: string}} dados Campos do cadastro "Empresa".
 * @returns {string} Texto do comando SQL de alteração.
 */
export function atualizarEmpresa(dados) {
  // TODO: escreva o UPDATE da tabela empresa, alterando as colunas que não são a chave:
  // razao_social, nome_fantasia, cnpj, inscricao_estadual, telefone, email, endereco, cidade,
  // estado.
  // Dicas:
  // - Não esqueça do WHERE pela chave id: sem ele, todos os registros de empresa mudam.
  // - Texto, data e hora → textoSql(...); número, chave estrangeira e a chave id → numeroSql(...).
  // - Modelo de template (tabela fictícia "exemplo"):
  //   `update exemplo set campo = ${textoSql(dados.nome)} where id = ${numeroSql(dados.id)}`
  return "";
}

/**
 * Monta o comando que exclui um registro de empresa pelo id.
 * @param {number} id Id do registro a excluir.
 * @returns {string} Texto do comando SQL de exclusão.
 */
export function excluirEmpresa(id) {
  // TODO: escreva o DELETE da tabela empresa.
  // Dicas:
  // - Use o WHERE pela chave id, senão apaga a tabela inteira.
  // - Use numeroSql(id) para o valor.
  return "";
}
