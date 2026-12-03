import { textoSql, numeroSql } from "../../base.js";

/**
 * HISTÓRICO DE COMPRAS (versão do aluno).
 *
 * A função abaixo devolve SOMENTE O TEXTO de um SELECT. Quem executa é a tela
 * (compras/historico-compras.html): ela envia o texto ao Supabase pela função
 * executa_sql_autenticado e preenche a tabela com as linhas devolvidas. Escreva o SELECT no
 * lugar do TODO e troque o `return "";` pelo seu comando.
 *
 * Tabelas usadas: pedido_compra, item_pedido_compra e fornecedor
 * (db/07-documentos-GABARITO.sql).
 *
 * Cada coluna do SELECT precisa ter o MESMO NOME (alias com AS) da coluna da tela:
 *   data, numero, fornecedor, itens, forma_pagamento, total
 *
 * Valores sempre pelos auxiliares de base.js (textoSql para texto e data, numeroSql para
 * número).
 */

/**
 * Monta o SELECT das compras (pedidos de compra) do período.
 * @param {{data_inicio: string, data_fim: string, id_fornecedor: string, id_produto: string}}
 *   filtros Valores dos campos de filtro da tela.
 * @returns {string} Texto do comando SQL.
 */
export function relatorioHistoricoCompras(filtros) {
  // TODO: escreva o SELECT dos pedidos de compra do período, com o número de itens.
  // Dicas:
  // - JOIN de pedido_compra com fornecedor; LEFT JOIN com item_pedido_compra e count(i.id) =
  //   número de itens; GROUP BY pedido e fornecedor.
  // - Deixe fora os pedidos com situacao 'Cancelado'.
  // - Fornecedor e produto são opcionais (numeroSql devolve null para campo vazio).
  // - Produto: use EXISTS (select 1 from item_pedido_compra ... ) — filtrar pelo JOIN dos
  //   itens estraga a contagem de itens.
  // - Período com between e ::date; ORDER BY data e número.
  return "";
}
