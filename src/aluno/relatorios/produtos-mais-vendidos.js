import { textoSql, numeroSql } from "../../base.js";

/**
 * RELATÓRIO DE PRODUTOS MAIS VENDIDOS (versão do aluno).
 *
 * A função abaixo devolve SOMENTE O TEXTO de um SELECT. Quem executa é a tela
 * (relatorios/produtos-mais-vendidos.html): ela envia o texto ao Supabase pela função
 * executa_sql_autenticado e preenche a tabela com as linhas devolvidas. Escreva o SELECT no
 * lugar do TODO e troque o `return "";` pelo seu comando.
 *
 * Tabelas usadas: item_pedido_venda e pedido_venda (db/07-documentos-GABARITO.sql), produto
 * (db/01-produto.sql) e categoria (db/06-produto-categoria.sql).
 *
 * Cada coluna do SELECT precisa ter o MESMO NOME (alias com AS) da coluna da tela:
 *   posicao, produto, categoria, quantidade, total_vendido
 *
 * Valores sempre pelos auxiliares de base.js (textoSql para texto e data, numeroSql para
 * número).
 */

/**
 * Monta o SELECT do ranking de produtos vendidos no período.
 * @param {{data_inicio: string, data_fim: string, id_categoria: string, ordem: string,
 *   limite: string}} filtros Valores dos campos de filtro da tela.
 * @returns {string} Texto do comando SQL.
 */
export function relatorioProdutosMaisVendidos(filtros) {
  // TODO: escreva o SELECT do ranking de produtos.
  // Dicas:
  // - JOIN de item_pedido_venda com pedido_venda (data) e produto; LEFT JOIN com categoria
  //   (produto sem categoria continua na lista).
  // - GROUP BY produto; quantidade = sum(quantidade); total = sum(quantidade * preco).
  // - Posição: row_number() over (order by ... desc).
  // - filtros.ordem ("quantidade" ou "valor") escolhe a expressão do ORDER BY numa lista fixa
  //   (nunca o texto da tela direto no SQL). LIMIT com numeroSql(filtros.limite) ?? 10.
  // - Categoria é opcional; período com between e ::date.
  return "";
}
