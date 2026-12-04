import { numeroSql } from "../../base.js";

/**
 * RELATÓRIO DE ESTOQUE (versão do aluno).
 *
 * A função abaixo devolve SOMENTE O TEXTO de um SELECT. Quem executa é a tela
 * (relatorios/estoque.html): ela envia o texto ao Supabase pela função executa_sql_autenticado
 * e preenche a tabela com as linhas devolvidas. Escreva o SELECT no lugar do TODO e troque o
 * `return "";` pelo seu comando.
 *
 * Tabelas usadas: produto (db/01-produto.sql), categoria (db/06-produto-categoria.sql),
 * item_entrada_mercadoria, entrada_mercadoria, item_pedido_venda e item_devolucao_fornecedor
 * (db/07-documentos-GABARITO.sql).
 *
 * O produto não tem coluna de estoque: o saldo é calculado pelos movimentos
 *   entradas - saídas (vendas) - devoluções ao fornecedor.
 *
 * Cada coluna do SELECT precisa ter o MESMO NOME (alias com AS) da coluna da tela:
 *   produto, categoria, estoque, custo_unitario, valor_estoque
 *
 * Valores sempre pelos auxiliares de base.js (numeroSql para número).
 */

/**
 * Monta o SELECT do saldo e do valor em estoque de cada produto.
 * @param {{id_categoria: string, id_fornecedor: string}} filtros Valores dos campos de filtro.
 * @returns {string} Texto do comando SQL.
 */
export function relatorioEstoque(filtros) {
  // TODO: escreva o SELECT do saldo de cada produto.
  // Dicas:
  // - Some cada movimento por produto numa subconsulta (group by id_produto) e junte as somas
  //   no produto com LEFT JOIN: juntar as três tabelas direto multiplica as linhas.
  // - Use coalesce(..., 0) nas somas (produto sem movimento tem saldo 0).
  // - Custo unitário = custo médio das entradas: sum(quantidade * preco) / sum(quantidade).
  // - Um WITH (CTE) deixa o SELECT mais legível: with saldo_produto as (...) select ...
  // - Categoria e fornecedor são opcionais (numeroSql devolve null para campo vazio). O
  //   fornecedor é o da última entrada do produto
  //   (distinct on (id_produto) ... order by id_produto, data desc).
  return "";
}
