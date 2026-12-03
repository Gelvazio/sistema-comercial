import { textoSql, numeroSql } from "../../base.js";

/**
 * CADASTRO DE TRANSPORTADORA (versão do aluno) — módulo Logística.
 *
 * Cada função abaixo devolve SOMENTE O TEXTO de um comando SQL. Quem executa o comando é a tela:
 * ela envia o texto devolvido ao Supabase pela função executa_sql_autenticado.
 * Escreva o SQL de cada função no lugar do TODO e troque o `return "";` pelo seu comando.
 *
 * Colunas da tabela transportadora:
 *   id            bigint — gerado pelo banco (identity), chave primária
 *   razao_social  varchar(150) — obrigatório
 *   cnpj          varchar(14) — não repete
 *   telefone      varchar(20)
 *   email         varchar(100)
 *   cidade        varchar(80)
 *   estado        char(2)
 *   situacao      varchar(10) — obrigatório; só 'Ativo' ou 'Inativo' (padrão 'Ativo')
 *
 * Valores sempre pelos auxiliares de base.js (textoSql para texto, numeroSql para número):
 * eles escapam as aspas e evitam SQL injection. Nunca concatene o valor direto no SQL.
 */

/**
 * Monta o comando que insere um registro novo em transportadora.
 * @param {{id: number, razao_social: string, cnpj: string, telefone: string, email: string,
 *   cidade: string, estado: string, situacao: string}} dados Campos do cadastro.
 * @returns {string} Texto do comando SQL de inserção.
 */
export function inserirTransportadora(dados) {
  // TODO: escreva o INSERT da tabela transportadora com as colunas razao_social, cnpj,
  // telefone, email, cidade, estado, situacao.
  // Dicas:
  // - NÃO coloque a coluna id: ela é gerada pelo banco (identity).
  // - Todas as colunas deste cadastro são texto → textoSql(...).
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
  // Dica: coloque um ORDER BY pela chave (id) para a lista sair ordenada.
  return "";
}

/**
 * Monta o comando que altera um registro já cadastrado em transportadora.
 * @param {{id: number, razao_social: string, cnpj: string, telefone: string, email: string,
 *   cidade: string, estado: string, situacao: string}} dados Campos do cadastro.
 * @returns {string} Texto do comando SQL de alteração.
 */
export function atualizarTransportadora(dados) {
  // TODO: escreva o UPDATE da tabela transportadora, alterando as colunas que não são a chave.
  // Dicas:
  // - Não esqueça do WHERE pela chave id: sem ele, todas as transportadoras mudam.
  // - Texto → textoSql(...); a chave id → numeroSql(...).
  // - Modelo de template (tabela fictícia "exemplo"):
  //   `update exemplo set campo = ${textoSql(dados.nome)} where id = ${numeroSql(dados.id)}`
  return "";
}

/**
 * Monta o comando que exclui um registro de transportadora pelo id.
 * @param {number} id Id do registro a excluir.
 * @returns {string} Texto do comando SQL de exclusão.
 */
export function excluirTransportadora(id) {
  // TODO: escreva o DELETE da tabela transportadora.
  // Dicas:
  // - Use o WHERE pela chave id, senão apaga a tabela inteira.
  // - Use numeroSql(id) para o valor.
  return "";
}
