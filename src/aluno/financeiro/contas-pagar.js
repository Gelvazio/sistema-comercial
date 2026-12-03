import { textoSql, numeroSql } from "../../base.js";

/**
 * CONTAS A PAGAR (versão do aluno).
 *
 * Cada função abaixo devolve SOMENTE O TEXTO de um comando SQL. Quem executa o comando é a tela
 * (financeiro/contas-pagar.html): ela envia o texto devolvido ao Supabase pela função
 * executa_sql_autenticado. Escreva o SQL de cada função no lugar do TODO e troque o
 * `return "";` pelo seu comando. Enquanto a função devolver "", a tela só mostra o aviso
 * "Escreva o SQL de ..." e não grava nada.
 *
 * Antes, no SQL Editor do Supabase, crie a tabela conta_pagar (depois de fornecedor), com:
 *   id               bigint, gerado pelo banco (identity), chave primária
 *   id_fornecedor    integer, obrigatório, chave estrangeira para fornecedor(codigo)
 *   descricao        varchar(200), obrigatória
 *   documento        varchar(60)
 *   emissao          date
 *   vencimento       date, obrigatório
 *   valor            numeric(12,2), obrigatório, nunca negativo
 *   juros            numeric(12,2), obrigatório, padrão 0
 *   desconto         numeric(12,2), obrigatório, padrão 0
 *   data_pagamento   date
 *   forma_pagamento  varchar(30)
 *   situacao         varchar(20), obrigatória, padrão 'Em aberto' (ou 'Paga' ou 'Cancelada')
 *
 * O nome de cada coluna é o mesmo do campo do formulário (name=): a tela monta a tabela e
 * preenche o formulário pelos nomes que o SELECT devolve.
 *
 * Valores sempre pelos auxiliares de base.js (textoSql para texto e data, numeroSql para
 * número): eles escapam as aspas e evitam SQL injection. Nunca concatene o valor direto no SQL.
 */

/**
 * Monta o comando que insere uma conta a pagar nova.
 * @param {{id_fornecedor: string, descricao: string, documento: string, emissao: string,
 *   vencimento: string, valor: string, juros: string, desconto: string,
 *   data_pagamento: string, forma_pagamento: string, situacao: string}} dados Campos da tela.
 * @returns {string} Texto do comando SQL de inserção.
 */
export function inserirContaPagar(dados) {
  // TODO: escreva o INSERT da tabela conta_pagar com todas as colunas, menos o id.
  // Dicas:
  // - NÃO coloque a coluna id: ela é gerada pelo banco (identity).
  // - Texto e datas → textoSql(...) (data vazia vira null). Números e o código do fornecedor
  //   (id_fornecedor) → numeroSql(...).
  // - juros e desconto não aceitam null: numeroSql devolve null quando o campo está vazio,
  //   então use numeroSql(dados.juros) ?? 0.
  // - Modelo de template (tabela fictícia "exemplo"):
  //   `insert into exemplo (campo) values (${textoSql(dados.nome)})`
  return "";
}

/**
 * Monta o comando que lista todas as contas a pagar.
 * @returns {string} Texto do comando SQL de consulta.
 */
export function listarContasPagar() {
  // TODO: escreva o SELECT da tabela conta_pagar com o id e as colunas na ordem do formulário.
  // Dicas:
  // - As colunas precisam ter o mesmo nome dos campos da tela (id_fornecedor, descricao...).
  // - Coloque um ORDER BY (por exemplo, vencimento e depois id) para a lista sair ordenada.
  return "";
}

/**
 * Monta o comando que altera uma conta a pagar já lançada.
 * @param {{id: number, id_fornecedor: string, descricao: string, documento: string,
 *   emissao: string, vencimento: string, valor: string, juros: string, desconto: string,
 *   data_pagamento: string, forma_pagamento: string, situacao: string}} dados Campos da tela.
 * @returns {string} Texto do comando SQL de alteração.
 */
export function atualizarContaPagar(dados) {
  // TODO: escreva o UPDATE da tabela conta_pagar, alterando as colunas que não são a chave.
  // Dicas:
  // - Não esqueça do WHERE pela chave id: sem ele, todas as contas mudam.
  // - Texto e datas → textoSql(...); números e a chave id → numeroSql(...).
  // - Mesma regra do INSERT para juros e desconto vazios (?? 0).
  // - Modelo de template (tabela fictícia "exemplo"):
  //   `update exemplo set campo = ${textoSql(dados.nome)} where id = ${numeroSql(dados.id)}`
  return "";
}

/**
 * Monta o comando que exclui uma conta a pagar pelo id.
 * @param {number} id Id da conta a pagar a excluir.
 * @returns {string} Texto do comando SQL de exclusão.
 */
export function excluirContaPagar(id) {
  // TODO: escreva o DELETE da tabela conta_pagar.
  // Dicas:
  // - Use o WHERE pela chave id, senão apaga a tabela inteira.
  // - Use numeroSql(id) para o valor.
  return "";
}
