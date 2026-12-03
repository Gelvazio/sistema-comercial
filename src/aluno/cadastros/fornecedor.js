import { textoSql, numeroSql } from "../../base.js";

/**
 * CADASTRO DE FORNECEDOR (versão do aluno).
 *
 * Cada função abaixo devolve SOMENTE O TEXTO de um comando SQL. Quem executa o comando é a tela:
 * ela envia o texto devolvido ao Supabase pela função executa_sql_autenticado.
 * Escreva o SQL de cada função no lugar do TODO e troque o `return "";` pelo seu comando.
 *
 * A tabela fornecedor é a da Atividade 5 (codigo, razao_social, cnpj, telefone, email,
 * cidade, estado). O cnpj guarda só os 14 números, sem pontos, barra e traço.
 *
 * Valores sempre pelos auxiliares de base.js (textoSql para texto, numeroSql para número):
 * eles escapam as aspas e evitam SQL injection. Nunca concatene o valor direto no SQL.
 */

/**
 * Monta o comando que insere um fornecedor novo.
 * @param {{codigo: number, razao_social: string, cnpj: string, telefone: string,
 *   email: string, cidade: string, estado: string}} dados Campos do fornecedor.
 * @returns {string} Texto do comando SQL de inserção.
 */
export function inserirFornecedor(dados) {
  // TODO: escreva o INSERT da tabela fornecedor com as colunas razao_social, cnpj,
  // telefone, email, cidade e estado.
  // Dicas:
  // - NÃO coloque a coluna codigo: ela é gerada pelo banco (identity).
  // - Todas as colunas são texto → textoSql(...). O cnpj também é texto (char(14)).
  // - Modelo de template (tabela fictícia "exemplo"):
  //   `insert into exemplo (campo) values (${textoSql(dados.nome)})`
  return "";
}

/**
 * Monta o comando que lista todos os fornecedores.
 * @returns {string} Texto do comando SQL de consulta.
 */
export function listarFornecedor() {
  // TODO: escreva o SELECT das colunas da tabela fornecedor, na ordem da tabela.
  // Dica: coloque um ORDER BY pela chave (codigo) para a lista sair ordenada.
  return "";
}

/**
 * Monta o comando que altera um fornecedor já cadastrado.
 * @param {{codigo: number, razao_social: string, cnpj: string, telefone: string,
 *   email: string, cidade: string, estado: string}} dados Campos do fornecedor.
 * @returns {string} Texto do comando SQL de alteração.
 */
export function atualizarFornecedor(dados) {
  // TODO: escreva o UPDATE da tabela fornecedor, alterando as colunas que não são a chave.
  // Dicas:
  // - Não esqueça do WHERE pela chave codigo: sem ele, todos os fornecedores mudam.
  // - Texto → textoSql(...); a chave codigo → numeroSql(...).
  // - Modelo de template (tabela fictícia "exemplo"):
  //   `update exemplo set campo = ${textoSql(dados.nome)} where id = ${numeroSql(dados.id)}`
  return "";
}

/**
 * Monta o comando que exclui um fornecedor pelo código.
 * @param {number} codigo Código do fornecedor a excluir.
 * @returns {string} Texto do comando SQL de exclusão.
 */
export function excluirFornecedor(codigo) {
  // TODO: escreva o DELETE da tabela fornecedor.
  // Dicas:
  // - Use o WHERE pela chave codigo, senão apaga a tabela inteira.
  // - Use numeroSql(codigo) para o valor.
  return "";
}
