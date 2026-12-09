import { textoSql, numeroSql } from "../../base.js";

/**
 * CADASTRO DE USUÁRIOS (versão do aluno).
 *
 * Cada função abaixo devolve SOMENTE O TEXTO de um comando SQL. Quem executa o comando é a tela:
 * ela envia o texto devolvido ao Supabase pela função executa_sql_autenticado.
 * Escreva o SQL de cada função no lugar do TODO e troque o `return "";` pelo seu comando.
 *
 * Este cadastro é independente do login: o login usa o Supabase Auth; aqui é uma tabela comum
 * (usuario), igual a produto e cliente. O perfil do usuário é a chave estrangeira id_perfil, que
 * guarda o código de um registro da tabela perfil (a tela mostra um combobox com os perfis).
 * Não existe a coluna "perfil" em usuario; confira as colunas em SCRIPTS-AULA/
 * database-POSTGRESQL.sql.
 *
 * Valores sempre pelos auxiliares de base.js (textoSql para texto, numeroSql para número):
 * eles escapam as aspas e evitam SQL injection. Nunca concatene o valor direto no SQL.
 */

/**
 * Monta o comando que insere um usuário novo na tabela usuario.
 * @param {{codigo: string, nome: string, email: string, id_perfil: string}} dados Campos do
 *   usuário; o `codigo` vem vazio, porque é gerado pelo banco; `id_perfil` é o código do perfil.
 * @returns {string} Texto do comando SQL de inserção.
 */
export function inserirUsuario(dados) {
  // TODO: escreva o INSERT da tabela usuario com as colunas nome, email e id_perfil.
  // Dicas:
  // - O codigo é gerado pelo banco: não entra no INSERT.
  // - Nome e email são texto → textoSql(...); id_perfil é número → numeroSql(...).
  // - Modelo de template (tabela fictícia "exemplo"):
  //   `insert into exemplo (campo) values (${textoSql(dados.nome)})`
  return "";
}

/**
 * Monta o comando que lista todos os usuários.
 * @returns {string} Texto do comando SQL de consulta.
 */
export function listarUsuario() {
  // TODO: escreva o SELECT das colunas da tabela usuario, na ordem da tabela
  // (codigo, nome, email, id_perfil).
  // Dicas:
  // - Use o comando de consulta (SELECT); não há valores a inserir aqui.
  // - Coloque um ORDER BY pelo codigo para a lista sair ordenada.
  return "";
}

/**
 * Monta o comando que altera um usuário já cadastrado.
 * @param {{codigo: string, nome: string, email: string, id_perfil: string}} dados Campos do
 *   usuário; `id_perfil` é o código do perfil escolhido no combobox.
 * @returns {string} Texto do comando SQL de alteração.
 */
export function atualizarUsuario(dados) {
  // TODO: escreva o UPDATE da tabela usuario, alterando nome, email e id_perfil.
  // Dicas:
  // - Não esqueça do WHERE pelo codigo: sem ele, todos os usuários mudam.
  // - O codigo e o id_perfil são número → numeroSql(...); nome e email são texto → textoSql.
  // - Modelo de template (tabela fictícia "exemplo"):
  //   `update exemplo set campo = ${textoSql(dados.nome)} where id = ${numeroSql(dados.id)}`
  return "";
}

/**
 * Monta o comando que exclui um usuário pelo código.
 * @param {number|string} codigo Código do usuário a excluir.
 * @returns {string} Texto do comando SQL de exclusão.
 */
export function excluirUsuario(codigo) {
  // TODO: escreva o DELETE da tabela usuario.
  // Dicas:
  // - Use o WHERE pelo codigo, senão apaga a tabela inteira.
  // - O codigo é número: use numeroSql(codigo).
  return "";
}
