import { textoSql } from "../../base.js";

/**
 * RELATÓRIO DE VENDAS POR FORMA DE PAGAMENTO (versão do aluno).
 *
 * A função abaixo devolve SOMENTE O TEXTO de um SELECT. Quem executa é a tela
 * (relatorios/vendas-forma-pagamento.html): ela envia o texto ao Supabase pela função
 * executa_sql_autenticado e preenche a tabela com as linhas devolvidas. Escreva o SELECT no
 * lugar do TODO e troque o `return "";` pelo seu comando.
 *
 * Tabela usada: pedido_venda (db/07-documentos-GABARITO.sql).
 *
 * Cada coluna do SELECT precisa ter o MESMO NOME (alias com AS) da coluna da tela:
 *   forma_pagamento, vendas, total, percentual
 *
 * Valores sempre pelos auxiliares de base.js (textoSql para texto e data).
 */

/**
 * Monta o SELECT que soma as vendas de cada forma de pagamento no período.
 * @param {{data_inicio: string, data_fim: string}} filtros Valores dos campos de filtro.
 * @returns {string} Texto do comando SQL.
 */
export function relatorioVendasFormaPagamento(filtros) {
  // TODO: escreva o SELECT agrupado por forma_pagamento.
  // Dicas:
  // - count(*) = número de vendas; sum(total) = total da forma de pagamento.
  // - % do total: 100 * sum(total) / sum(sum(total)) over () (com nullif e round).
  // - Período com between e ::date (textoSql(filtros.data_inicio), textoSql(filtros.data_fim)).
  // - Toda coluna do SELECT que não é soma/contagem precisa estar no GROUP BY.
  // - ORDER BY do maior para o menor total.
  return "";
}
