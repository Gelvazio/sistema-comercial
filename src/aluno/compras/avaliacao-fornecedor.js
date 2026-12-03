import { textoSql, numeroSql } from "../../base.js";

/**
 * AVALIAÇÃO DE FORNECEDOR (versão do aluno).
 *
 * Cada função abaixo devolve SOMENTE O TEXTO de um comando SQL. Quem executa o comando é a tela
 * (compras/avaliacao-fornecedor.html): ela envia o texto devolvido ao Supabase pela função
 * executa_sql_autenticado. Escreva o SQL de cada função no lugar do TODO e troque o
 * `return "";` pelo seu comando. Enquanto a função devolver "", a tela só mostra o aviso
 * "Escreva o SQL de ..." e não grava nada.
 *
 * Antes, no SQL Editor do Supabase, crie a tabela avaliacao_fornecedor (depois de fornecedor):
 *   id                bigint, gerado pelo banco (identity), chave primária
 *   id_fornecedor     integer, obrigatório, chave estrangeira para fornecedor(codigo)
 *   data              date, obrigatória
 *   nota_prazo        smallint, obrigatória, padrão 5, só de 1 a 5
 *   nota_qualidade    smallint, obrigatória, padrão 5, só de 1 a 5
 *   nota_preco        smallint, obrigatória, padrão 5, só de 1 a 5
 *   nota_atendimento  smallint, obrigatória, padrão 5, só de 1 a 5
 *   observacao        varchar(200)
 * A média das notas não é gravada: a tela calcula.
 *
 * O nome de cada coluna é o mesmo do campo do formulário (name=): a tela monta a tabela e
 * preenche o formulário pelos nomes que o SELECT devolve.
 *
 * Valores sempre pelos auxiliares de base.js (textoSql para texto e data, numeroSql para
 * número): eles escapam as aspas e evitam SQL injection. Nunca concatene o valor direto no SQL.
 */

/**
 * Monta o comando que insere uma avaliação nova.
 * @param {{id_fornecedor: string, data: string, nota_prazo: string, nota_qualidade: string,
 *   nota_preco: string, nota_atendimento: string, observacao: string}} dados Campos da tela.
 * @returns {string} Texto do comando SQL de inserção.
 */
export function inserirAvaliacaoFornecedor(dados) {
  // TODO: escreva o INSERT da tabela avaliacao_fornecedor com todas as colunas, menos o id.
  // Dicas:
  // - NÃO coloque a coluna id: ela é gerada pelo banco (identity).
  // - Texto e data → textoSql(...). As notas e o código do fornecedor (id_fornecedor) →
  //   numeroSql(...).
  // - Modelo de template (tabela fictícia "exemplo"):
  //   `insert into exemplo (campo) values (${textoSql(dados.nome)})`
  return "";
}

/**
 * Monta o comando que lista todas as avaliações.
 * @returns {string} Texto do comando SQL de consulta.
 */
export function listarAvaliacoesFornecedor() {
  // TODO: escreva o SELECT da tabela avaliacao_fornecedor com o id e as colunas na ordem
  // do formulário.
  // Dicas:
  // - As colunas precisam ter o mesmo nome dos campos da tela (id_fornecedor, nota_prazo...).
  // - Coloque um ORDER BY (por exemplo, data e depois id) para a lista sair ordenada.
  return "";
}

/**
 * Monta o comando que altera uma avaliação já lançada.
 * @param {{id: number, id_fornecedor: string, data: string, nota_prazo: string,
 *   nota_qualidade: string, nota_preco: string, nota_atendimento: string,
 *   observacao: string}} dados Campos da tela.
 * @returns {string} Texto do comando SQL de alteração.
 */
export function atualizarAvaliacaoFornecedor(dados) {
  // TODO: escreva o UPDATE da tabela avaliacao_fornecedor, alterando as colunas que não são
  // a chave.
  // Dicas:
  // - Não esqueça do WHERE pela chave id: sem ele, todas as avaliações mudam.
  // - Texto e data → textoSql(...); notas, fornecedor e a chave id → numeroSql(...).
  // - Modelo de template (tabela fictícia "exemplo"):
  //   `update exemplo set campo = ${textoSql(dados.nome)} where id = ${numeroSql(dados.id)}`
  return "";
}

/**
 * Monta o comando que exclui uma avaliação pelo id.
 * @param {number} id Id da avaliação a excluir.
 * @returns {string} Texto do comando SQL de exclusão.
 */
export function excluirAvaliacaoFornecedor(id) {
  // TODO: escreva o DELETE da tabela avaliacao_fornecedor.
  // Dicas:
  // - Use o WHERE pela chave id, senão apaga a tabela inteira.
  // - Use numeroSql(id) para o valor.
  return "";
}
