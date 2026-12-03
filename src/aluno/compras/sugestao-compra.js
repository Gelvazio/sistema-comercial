import { numeroSql } from "../../base.js";

/**
 * SUGESTÃO DE COMPRA (versão do aluno).
 *
 * A função abaixo devolve SOMENTE O TEXTO de um SELECT. Quem executa é a tela
 * (compras/sugestao-compra.html): ela envia o texto ao Supabase pela função
 * executa_sql_autenticado e preenche a tabela com as linhas devolvidas. Escreva o SELECT no
 * lugar do TODO e troque o `return "";` pelo seu comando.
 *
 * Antes, no SQL Editor do Supabase, o produto precisa da coluna estoque_minimo (integer,
 * padrão 0, nunca negativo), a mesma do relatório de Estoque Mínimo.
 *
 * Tabelas usadas: produto, fornecedor, item_entrada_mercadoria, entrada_mercadoria,
 * item_pedido_venda e item_devolucao_fornecedor (db/07-documentos-GABARITO.sql).
 *
 * Cada coluna do SELECT precisa ter o MESMO NOME (alias com AS) da coluna da tela:
 *   produto, estoque, estoque_minimo, sugestao, ultimo_fornecedor, ultimo_custo
 *
 * Valores sempre pelos auxiliares de base.js (numeroSql para número).
 */

/**
 * Monta o SELECT dos produtos abaixo do estoque mínimo e a quantidade a comprar.
 * @param {{id_categoria: string, id_fornecedor: string}} filtros Valores dos campos de filtro
 *   (o fornecedor do filtro é o da última entrada do produto).
 * @returns {string} Texto do comando SQL.
 */
export function relatorioSugestaoCompra(filtros) {
  // TODO: escreva o SELECT dos produtos que precisam ser comprados.
  // Dicas:
  // - Saldo pelos movimentos (entradas - vendas - devoluções), num WITH saldo_produto as (...).
  // - WHERE saldo < estoque_minimo; sugestão = estoque_minimo - saldo.
  // - Último fornecedor e último custo: a entrada de mercadoria mais recente do produto
  //   (distinct on (id_produto) ... order by id_produto, data desc).
  // - LEFT JOIN na última entrada e no fornecedor: produto nunca comprado continua na lista.
  // - Categoria e fornecedor são opcionais (numeroSql devolve null para campo vazio).
  return "";
}
