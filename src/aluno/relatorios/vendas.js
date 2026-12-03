import { textoSql } from "../../base.js";

/**
 * RELATÓRIO DE VENDAS (versão do aluno).
 *
 * A função abaixo devolve SOMENTE O TEXTO de um SELECT. Quem executa é a tela
 * (relatorios/vendas.html): ela envia o texto ao Supabase pela função executa_sql_autenticado e
 * preenche a tabela com as linhas devolvidas. Escreva o SELECT no lugar do TODO e troque o
 * `return "";` pelo seu comando. Enquanto a função devolver "", a tela só mostra o aviso
 * "Escreva o SQL de ...".
 *
 * Tabelas usadas: pedido_venda (db/07-documentos-GABARITO.sql) e cliente
 * (db/03-cliente-GABARITO.sql).
 *
 * Cada coluna do SELECT precisa ter o MESMO NOME (alias com AS) da coluna da tela:
 *   data, numero, cliente, vendedor, forma_pagamento, total
 *
 * Valores sempre pelos auxiliares de base.js (textoSql para texto e data): eles escapam as aspas
 * e evitam SQL injection. Nunca concatene o valor direto no SQL.
 */

/**
 * Monta o SELECT das vendas do período (uma linha por pedido de venda).
 * @param {{data_inicio: string, data_fim: string, cliente: string, vendedor: string}} filtros
 *   Valores dos campos de filtro da tela.
 * @returns {string} Texto do comando SQL.
 */
export function relatorioVendas(filtros) {
  // TODO: escreva o SELECT dos pedidos de venda do período, com o nome do cliente.
  // Dicas:
  // - JOIN de pedido_venda com cliente (pedido_venda.id_cliente = cliente.codigo).
  // - Período: data_venda between ${textoSql(filtros.data_inicio)}::date and ... ::date.
  // - Cliente e vendedor são opcionais: só acrescente o "and ... ilike ..." quando o campo
  //   estiver preenchido (textoSql devolve null para campo vazio).
  // - ORDER BY pela data e pelo número do pedido.
  // - Modelo de template (tabela fictícia "exemplo"):
  //   `select e.nome as cliente from exemplo e where e.data >= ${textoSql(filtros.data_inicio)}::date`
  return "";
}
