import { textoSql } from "../../base.js";

/**
 * RELATÓRIO DE VENDAS POR VENDEDOR (versão do aluno).
 *
 * A função abaixo devolve SOMENTE O TEXTO de um SELECT. Quem executa é a tela
 * (relatorios/vendas-vendedor.html): ela envia o texto ao Supabase pela função
 * executa_sql_autenticado e preenche a tabela com as linhas devolvidas. Escreva o SELECT no
 * lugar do TODO e troque o `return "";` pelo seu comando.
 *
 * Tabelas usadas: pedido_venda (db/07-documentos-GABARITO.sql) e usuario (o vendedor).
 *
 * Cada coluna do SELECT precisa ter o MESMO NOME (alias com AS) da coluna da tela:
 *   vendedor, vendas, ticket_medio, total_vendido, percentual
 *
 * Valores sempre pelos auxiliares de base.js (textoSql para texto e data).
 */

/**
 * Monta o SELECT que soma as vendas de cada vendedor no período.
 * @param {{data_inicio: string, data_fim: string}} filtros Valores dos campos de filtro.
 * @returns {string} Texto do comando SQL.
 */
export function relatorioVendasVendedor(filtros) {
  // TODO: escreva o SELECT agrupado por vendedor.
  // Dicas:
  // - pedido_venda guarda id_vendedor: faça LEFT JOIN com usuario (usuario.codigo =
  //   pedido_venda.id_vendedor) e agrupe por usuario.nome (alias vendedor).
  // - count(*) = vendas, avg(total) = ticket médio, sum(total) = total.
  // - Vendedor vazio: coalesce(usuario.nome, 'Sem vendedor') (no SELECT e no GROUP BY).
  // - % do total: 100 * sum(total) / sum(sum(total)) over () — use nullif(..., 0) para não
  //   dividir por zero e round(..., 1) para uma casa.
  // - Período com between e ::date (textoSql(filtros.data_inicio), textoSql(filtros.data_fim)).
  // - ORDER BY do maior para o menor total.
  return "";
}
