import { numeroSql } from "../../base.js";

/**
 * SUGESTÃO DE COMPRA (versão do aluno).
 *
 * A função abaixo devolve SOMENTE O TEXTO de um SELECT. Quem executa é a tela
 * (compras/sugestao-compra.html): ela envia o texto ao Supabase pela função
 * executa_sql_autenticado e preenche a tabela com as linhas devolvidas. Escreva o SELECT no
 * lugar do TODO e troque o `return "";` pelo seu comando.
 *
 * A tabela produto já tem a coluna estoqueminimo (integer, padrão 0, sem underline), a mesma
 * do relatório de Estoque Mínimo.
 *
 * Tabelas usadas (SCRIPTS-AULA/database-POSTGRESQL.sql): produto, fornecedor (coluna nome) e
 * estoque. A tabela estoque tem um registro por movimento: tipo 'E' = pedido de entrada (soma)
 * e tipo 'S' = pedido de saída (subtrai); colunas id_produto, tipo, quantidade, custo,
 * id_fornecedor, numero_pedido e data. O saldo do produto é a soma das entradas menos a soma
 * das saídas da tabela estoque.
 *
 * Cada coluna do SELECT precisa ter o MESMO NOME (alias com AS) da coluna da tela:
 *   produto, estoque, estoque_minimo, sugestao, ultimo_fornecedor, ultimo_custo
 * (a coluna do banco é estoqueminimo; no SELECT apelide: estoqueminimo as estoque_minimo)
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
  // - Saldo do produto: some a quantidade da tabela estoque (entrada soma, saída subtrai,
  //   pelo tipo 'E' ou 'S'), num WITH saldo_produto as (...); LEFT JOIN e coalesce para 0.
  // - WHERE saldo < estoqueminimo; sugestão = estoqueminimo - saldo.
  // - Último fornecedor e último custo (colunas id_fornecedor e custo): a entrada mais recente
  //   do produto na tabela estoque, só com tipo 'E' (distinct on (id_produto) ...
  //   order by id_produto, data desc).
  // - LEFT JOIN na última entrada e no fornecedor: produto nunca comprado continua na lista.
  // - Categoria e fornecedor são opcionais (numeroSql devolve null para campo vazio).
  return "";
}
