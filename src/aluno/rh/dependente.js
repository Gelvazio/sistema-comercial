import { textoSql, numeroSql } from "../../base.js";

/**
 * CADASTRO DE DEPENDENTE (versão do aluno) — módulo RH.
 *
 * Cada função abaixo devolve SOMENTE O TEXTO de um comando SQL. Quem executa o comando é a tela:
 * ela envia o texto devolvido ao Supabase pela função executa_sql_autenticado.
 * Escreva o SQL de cada função no lugar do TODO e troque o `return "";` pelo seu comando.
 *
 * Colunas da tabela dependente:
 *   id               bigint — gerado pelo banco (identity), chave primária
 *   id_funcionario   bigint — obrigatório; chave estrangeira de funcionario(id)
 *   nome             varchar(100) — obrigatório
 *   parentesco       varchar(10) — obrigatório; só aceita: filho, conjuge, pai, mae, outro
 *   data_nascimento  date
 *   cpf              char(11) — não repete
 *
 * Valores sempre pelos auxiliares de base.js (textoSql para texto, numeroSql para número):
 * eles escapam as aspas e evitam SQL injection. Nunca concatene o valor direto no SQL.
 */

/**
 * Monta o comando que insere um registro novo em dependente.
 * @param {{id: number, id_funcionario: number, nome: string, parentesco: string,
 *   data_nascimento: string, cpf: string}} dados Campos do cadastro "Dependente".
 * @returns {string} Texto do comando SQL de inserção.
 */
export function inserirDependente(dados) {
  // TODO: escreva o INSERT da tabela dependente com as colunas id_funcionario, nome, parentesco,
  // data_nascimento, cpf.
  // Dicas:
  // - NÃO coloque a coluna id: ela é gerada pelo banco (identity).
  // - Texto, data e hora → textoSql(...); número e chave estrangeira (id_...) → numeroSql(...).
  // - Modelo de template (tabela fictícia "exemplo"):
  //   `insert into exemplo (campo) values (${textoSql(dados.nome)})`
  return "";
}

/**
 * Monta o comando que lista todos os registros de dependente.
 * @returns {string} Texto do comando SQL de consulta.
 */
export function listarDependente() {
  // TODO: escreva o SELECT das colunas da tabela dependente, na ordem da tabela.
  // Dica: coloque um ORDER BY pela chave (id) para a lista sair ordenada.
  return "";
}

/**
 * Monta o comando que altera um registro já cadastrado em dependente.
 * @param {{id: number, id_funcionario: number, nome: string, parentesco: string,
 *   data_nascimento: string, cpf: string}} dados Campos do cadastro "Dependente".
 * @returns {string} Texto do comando SQL de alteração.
 */
export function atualizarDependente(dados) {
  // TODO: escreva o UPDATE da tabela dependente, alterando as colunas que não são a chave:
  // id_funcionario, nome, parentesco, data_nascimento, cpf.
  // Dicas:
  // - Não esqueça do WHERE pela chave id: sem ele, todos os registros de dependente mudam.
  // - Texto, data e hora → textoSql(...); número, chave estrangeira e a chave id → numeroSql(...).
  // - Modelo de template (tabela fictícia "exemplo"):
  //   `update exemplo set campo = ${textoSql(dados.nome)} where id = ${numeroSql(dados.id)}`
  return "";
}

/**
 * Monta o comando que exclui um registro de dependente pelo id.
 * @param {number} id Id do registro a excluir.
 * @returns {string} Texto do comando SQL de exclusão.
 */
export function excluirDependente(id) {
  // TODO: escreva o DELETE da tabela dependente.
  // Dicas:
  // - Use o WHERE pela chave id, senão apaga a tabela inteira.
  // - Use numeroSql(id) para o valor.
  return "";
}
