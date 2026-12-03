import { textoSql, numeroSql } from "../../base.js";

/**
 * CAIXA (versão do aluno).
 *
 * Cada função abaixo devolve SOMENTE O TEXTO de um comando SQL. Quem executa o comando é a tela
 * (financeiro/caixa.html): ela envia o texto devolvido ao Supabase pela função
 * executa_sql_autenticado. Escreva o SQL de cada função no lugar do TODO e troque o
 * `return "";` pelo seu comando. Enquanto a função devolver "", a tela só mostra o aviso
 * "Escreva o SQL de ..." e não grava nada.
 *
 * Antes, no SQL Editor do Supabase, crie a tabela caixa, com:
 *   id               bigint, gerado pelo banco (identity), chave primária
 *   data             date, obrigatória
 *   tipo             varchar(10), obrigatório: só 'Entrada' ou 'Saída'
 *   descricao        varchar(200), obrigatória
 *   forma_pagamento  varchar(30)
 *   valor            numeric(12,2), obrigatório, nunca negativo
 * O saldo inicial da tela não é gravado: ele só entra na conta do saldo.
 *
 * O nome de cada coluna é o mesmo do campo do formulário (name=): a tela monta a tabela e
 * preenche o formulário pelos nomes que o SELECT devolve.
 *
 * Valores sempre pelos auxiliares de base.js (textoSql para texto e data, numeroSql para
 * número): eles escapam as aspas e evitam SQL injection. Nunca concatene o valor direto no SQL.
 */

/**
 * Monta o comando que insere um lançamento novo no caixa.
 * @param {{data: string, tipo: string, descricao: string, forma_pagamento: string,
 *   valor: string}} dados Campos da tela.
 * @returns {string} Texto do comando SQL de inserção.
 */
export function inserirLancamentoCaixa(dados) {
  // TODO: escreva o INSERT da tabela caixa com as colunas data, tipo, descricao,
  // forma_pagamento e valor.
  // Dicas:
  // - NÃO coloque a coluna id: ela é gerada pelo banco (identity).
  // - Texto e data → textoSql(...) (data vazia vira null). O valor → numeroSql(...).
  // - Modelo de template (tabela fictícia "exemplo"):
  //   `insert into exemplo (campo) values (${textoSql(dados.nome)})`
  return "";
}

/**
 * Monta o comando que lista todos os lançamentos do caixa.
 * @returns {string} Texto do comando SQL de consulta.
 */
export function listarLancamentosCaixa() {
  // TODO: escreva o SELECT da tabela caixa com o id e as colunas na ordem do formulário.
  // Dicas:
  // - As colunas precisam ter o mesmo nome dos campos da tela (data, tipo, descricao...).
  // - Coloque um ORDER BY (por exemplo, data e depois id) para a lista sair ordenada.
  return "";
}

/**
 * Monta o comando que altera um lançamento já feito no caixa.
 * @param {{id: number, data: string, tipo: string, descricao: string,
 *   forma_pagamento: string, valor: string}} dados Campos da tela.
 * @returns {string} Texto do comando SQL de alteração.
 */
export function atualizarLancamentoCaixa(dados) {
  // TODO: escreva o UPDATE da tabela caixa, alterando as colunas que não são a chave.
  // Dicas:
  // - Não esqueça do WHERE pela chave id: sem ele, todos os lançamentos mudam.
  // - Texto e data → textoSql(...); o valor e a chave id → numeroSql(...).
  // - Modelo de template (tabela fictícia "exemplo"):
  //   `update exemplo set campo = ${textoSql(dados.nome)} where id = ${numeroSql(dados.id)}`
  return "";
}

/**
 * Monta o comando que exclui um lançamento do caixa pelo id.
 * @param {number} id Id do lançamento a excluir.
 * @returns {string} Texto do comando SQL de exclusão.
 */
export function excluirLancamentoCaixa(id) {
  // TODO: escreva o DELETE da tabela caixa.
  // Dicas:
  // - Use o WHERE pela chave id, senão apaga a tabela inteira.
  // - Use numeroSql(id) para o valor.
  return "";
}
