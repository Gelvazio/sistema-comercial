import { textoSql, numeroSql } from "../../base.js";

/**
 * CADASTRO DE ENDEREÇO DE ESTOQUE (versão do aluno) — módulo Logística.
 *
 * Cada função abaixo devolve SOMENTE O TEXTO de um comando SQL. Quem executa o comando é a tela:
 * ela envia o texto devolvido ao Supabase pela função executa_sql_autenticado.
 * Escreva o SQL de cada função no lugar do TODO e troque o `return "";` pelo seu comando.
 *
 * Colunas da tabela endereco_estoque:
 *   id             bigint — gerado pelo banco (identity), chave primária
 *   id_deposito    bigint — obrigatório; chave estrangeira de deposito(id)
 *   rua            varchar(10) — obrigatório
 *   modulo         varchar(10)
 *   nivel          varchar(10)
 *   vao            varchar(10)
 *   codigo_barras  varchar(30) — não repete
 *   capacidade_kg  decimal(10,2) — não pode ser negativa
 *   situacao       varchar(10) — obrigatório; Ativo ou Inativo (padrão Ativo)
 *
 * Valores sempre pelos auxiliares de base.js (textoSql para texto, numeroSql para número):
 * eles escapam as aspas e evitam SQL injection. Nunca concatene o valor direto no SQL.
 */

/**
 * Monta o comando que insere um registro novo em endereco_estoque.
 * @param {object} dados Campos do cadastro "Endereço de Estoque".
 * @returns {string} Texto do comando SQL de inserção.
 */
export function inserirEnderecoEstoque(dados) {
  // TODO: escreva o INSERT da tabela endereco_estoque com as colunas
  // id_deposito, rua, modulo, nivel, vao, codigo_barras,
  // capacidade_kg, situacao.
  // Dicas:
  // - NÃO coloque a coluna id: ela é gerada pelo banco (identity).
  // - Aqui: rua, modulo, nivel, vao, codigo_barras, situacao → textoSql;
  //   id_deposito, capacidade_kg → numeroSql.
  // - Texto → textoSql(...); número e chave estrangeira (id_...) → numeroSql(...).
  // - Modelo de template (tabela fictícia "exemplo"):
  //   `insert into exemplo (campo) values (${textoSql(dados.nome)})`
  return "";
}

/**
 * Monta o comando que lista todos os registros de endereco_estoque.
 * @returns {string} Texto do comando SQL de consulta.
 */
export function listarEnderecoEstoque() {
  // TODO: escreva o SELECT das colunas da tabela endereco_estoque, na ordem da tabela.
  // Dica: coloque um ORDER BY pela coluna id para a lista sair ordenada.
  return "";
}

/**
 * Monta o comando que altera um registro já cadastrado em endereco_estoque.
 * @param {object} dados Campos do cadastro "Endereço de Estoque".
 * @returns {string} Texto do comando SQL de alteração.
 */
export function atualizarEnderecoEstoque(dados) {
  // TODO: escreva o UPDATE da tabela endereco_estoque, alterando as colunas que não são a chave:
  // id_deposito, rua, modulo, nivel, vao, codigo_barras, capacidade_kg, situacao.
  // Dicas:
  // - Não esqueça do WHERE pela chave id: sem ele, todos os registros de endereco_estoque mudam.
  // - Texto → textoSql(...); número e chave estrangeira (id_...) → numeroSql(...).
  // - A chave id também vai com numeroSql(...).
  // - Modelo de template (tabela fictícia "exemplo"):
  //   `update exemplo set campo = ${textoSql(dados.nome)} where id = ${numeroSql(dados.id)}`
  return "";
}

/**
 * Monta o comando que exclui um registro de endereco_estoque pelo id.
 * @param {number} id Id do registro a excluir.
 * @returns {string} Texto do comando SQL de exclusão.
 */
export function excluirEnderecoEstoque(id) {
  // TODO: escreva o DELETE da tabela endereco_estoque.
  // Dicas:
  // - Use o WHERE pela chave id, senão apaga a tabela inteira.
  // - Use numeroSql(id) para o valor.
  return "";
}
