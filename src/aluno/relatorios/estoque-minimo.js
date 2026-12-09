import { numeroSql } from "../../base.js";

/**
 * RELATÓRIO DE ESTOQUE MÍNIMO (versão do aluno).
 *
 * A função abaixo devolve SOMENTE O TEXTO de um SELECT. Quem executa é a tela
 * (relatorios/estoque-minimo.html): ela envia o texto ao Supabase pela função
 * executa_sql_autenticado e preenche a tabela com as linhas devolvidas. Escreva o SELECT no
 * lugar do TODO e troque o `return "";` pelo seu comando.
 *
 * A tabela produto já tem a coluna de estoque mínimo, com o nome do banco:
 *   estoqueminimo  integer, padrão 0 (sem underline)
 *
 * Tabelas usadas (SCRIPTS-AULA/database-POSTGRESQL.sql): produto, fornecedor (coluna nome) e
 * estoque. A tabela estoque tem um registro por movimento: tipo 'E' = pedido de entrada (soma)
 * e tipo 'S' = pedido de saída (subtrai); colunas id_produto, tipo, quantidade, custo,
 * id_fornecedor, numero_pedido e data. O saldo do produto é a soma das entradas menos a soma
 * das saídas da tabela estoque.
 *
 * Cada coluna do SELECT precisa ter o MESMO NOME (alias com AS) da coluna da tela:
 *   produto, estoque, estoque_minimo, falta, fornecedor
 * (a coluna do banco é estoqueminimo; no SELECT apelide: estoqueminimo as estoque_minimo)
 *
 * Valores sempre pelos auxiliares de base.js (numeroSql para número).
 */

/**
 * Monta o SELECT dos produtos com saldo abaixo do estoque mínimo.
 * @param {{id_categoria: string, id_fornecedor: string}} filtros Valores dos campos de filtro.
 * @returns {string} Texto do comando SQL.
 */
export function relatorioEstoqueMinimo(filtros) {
  // TODO: escreva o SELECT dos produtos com saldo menor que o estoque mínimo.
  // Dicas:
  // - Saldo do produto: some a quantidade da tabela estoque (entrada soma, saída subtrai,
  //   pelo tipo 'E' ou 'S'), num WITH saldo_produto as (...), agrupando por produto.
  // - LEFT JOIN no saldo e coalesce para 0: produto sem movimento em estoque tem saldo 0.
  // - WHERE saldo < estoqueminimo (com <, não <=: no mínimo exato ainda não falta).
  // - Falta = estoqueminimo - saldo; ORDER BY da maior falta para a menor.
  // - Fornecedor = o da última entrada (tipo 'E') do produto na tabela estoque, com LEFT JOIN
  //   (produto nunca comprado continua na lista, sem fornecedor).
  // - Categoria e fornecedor são opcionais (numeroSql devolve null para campo vazio).
  return "";
}
