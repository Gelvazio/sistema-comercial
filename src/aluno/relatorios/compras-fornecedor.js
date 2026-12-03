import { textoSql } from "../../base.js";

/**
 * RELATÓRIO DE COMPRAS POR FORNECEDOR (versão do aluno).
 *
 * A função abaixo devolve SOMENTE O TEXTO de um SELECT. Quem executa é a tela
 * (relatorios/compras-fornecedor.html): ela envia o texto ao Supabase pela função
 * executa_sql_autenticado e preenche a tabela com as linhas devolvidas. Escreva o SELECT no
 * lugar do TODO e troque o `return "";` pelo seu comando.
 *
 * Tabelas usadas: pedido_compra, item_pedido_compra e fornecedor
 * (db/07-documentos-GABARITO.sql).
 *
 * Cada coluna do SELECT precisa ter o MESMO NOME (alias com AS) da coluna da tela:
 *   fornecedor, compras, itens, total_comprado, percentual
 *
 * Valores sempre pelos auxiliares de base.js (textoSql para texto e data).
 */

/**
 * Monta o SELECT que soma as compras de cada fornecedor no período.
 * @param {{data_inicio: string, data_fim: string}} filtros Valores dos campos de filtro.
 * @returns {string} Texto do comando SQL.
 */
export function relatorioComprasFornecedor(filtros) {
  // TODO: escreva o SELECT agrupado por fornecedor.
  // Dicas:
  // - JOIN de pedido_compra com fornecedor (id_fornecedor = fornecedor.codigo).
  // - Conte os itens numa subconsulta agrupada por pedido e junte com LEFT JOIN: se juntar os
  //   itens direto, o total de cada pedido é somado uma vez por item.
  // - count(*) = compras; sum(total) = total comprado; % com sum(sum(total)) over ().
  // - Deixe fora os pedidos com situacao 'Cancelado'.
  // - Período com between e ::date; ORDER BY do maior para o menor total.
  return "";
}
