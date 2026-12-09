import { textoSql, numeroSql } from "../../base.js";

/**
 * CADASTRO DE VEÍCULO (versão do aluno) — módulo Logística.
 *
 * Cada função abaixo devolve SOMENTE O TEXTO de um comando SQL. Quem executa o comando é a tela:
 * ela envia o texto devolvido ao Supabase pela função executa_sql_autenticado.
 * Escreva o SQL de cada função no lugar do TODO e troque o `return "";` pelo seu comando.
 *
 * Colunas da tabela veiculo:
 *   id                 bigint — gerado pelo banco (identity), chave primária
 *   placa              varchar(7) — obrigatória; não repete
 *   tipo               varchar(20) — obrigatório: Moto, Utilitário, VUC, Toco, Truck ou Carreta
 *   capacidade_kg      decimal(10,2) — obrigatória; maior que zero
 *   capacidade_m3      decimal(10,2) — obrigatória; maior que zero
 *   id_transportadora  bigint — chave estrangeira de transportadora(codigo); vazio = frota própria
 *   situacao           varchar(10) — 'Ativo' ou 'Inativo'
 *
 * Valores sempre pelos auxiliares de base.js (textoSql para texto, numeroSql para número):
 * eles escapam as aspas e evitam SQL injection. Nunca concatene o valor direto no SQL.
 */

/**
 * Monta o comando que insere um registro novo em veiculo.
 * @param {{id: number, placa: string, tipo: string, capacidade_kg: number,
 *   capacidade_m3: number, id_transportadora: number, situacao: string}} dados
 *   Campos do cadastro "Veículo".
 * @returns {string} Texto do comando SQL de inserção.
 */
export function inserirVeiculo(dados) {
  // TODO: escreva o INSERT da tabela veiculo com as colunas placa, tipo, capacidade_kg,
  // capacidade_m3, id_transportadora, situacao.
  // Dicas:
  // - NÃO coloque a coluna id: ela é gerada pelo banco (identity).
  // - Texto → textoSql(...); número e chave estrangeira (id_...) → numeroSql(...).
  // - id_transportadora vazio vira null com numeroSql: o veículo é da frota própria.
  // - Modelo de template (tabela fictícia "exemplo"):
  //   `insert into exemplo (campo) values (${textoSql(dados.nome)})`
  return "";
}

/**
 * Monta o comando que lista todos os registros de veiculo.
 * @returns {string} Texto do comando SQL de consulta.
 */
export function listarVeiculo() {
  // TODO: escreva o SELECT das colunas da tabela veiculo, na ordem da tabela.
  // Dica: coloque um ORDER BY pela chave (id) para a lista sair ordenada.
  return "";
}

/**
 * Monta o comando que altera um registro já cadastrado em veiculo.
 * @param {{id: number, placa: string, tipo: string, capacidade_kg: number,
 *   capacidade_m3: number, id_transportadora: number, situacao: string}} dados
 *   Campos do cadastro "Veículo".
 * @returns {string} Texto do comando SQL de alteração.
 */
export function atualizarVeiculo(dados) {
  // TODO: escreva o UPDATE da tabela veiculo, alterando as colunas que não são a chave: placa,
  // tipo, capacidade_kg, capacidade_m3, id_transportadora, situacao.
  // Dicas:
  // - Não esqueça do WHERE pela chave id: sem ele, todos os veículos mudam.
  // - Texto → textoSql(...); número, chave estrangeira e a chave id → numeroSql(...).
  // - Modelo de template (tabela fictícia "exemplo"):
  //   `update exemplo set campo = ${textoSql(dados.nome)} where id = ${numeroSql(dados.id)}`
  return "";
}

/**
 * Monta o comando que exclui um registro de veiculo pelo id.
 * @param {number} id Id do registro a excluir.
 * @returns {string} Texto do comando SQL de exclusão.
 */
export function excluirVeiculo(id) {
  // TODO: escreva o DELETE da tabela veiculo.
  // Dicas:
  // - Use o WHERE pela chave id, senão apaga a tabela inteira.
  // - Use numeroSql(id) para o valor.
  return "";
}
