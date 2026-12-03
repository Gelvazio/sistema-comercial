import { numeroSql } from "../../base.js";

/**
 * RELATÓRIO DE CLIENTES INATIVOS (versão do aluno).
 *
 * A função abaixo devolve SOMENTE O TEXTO de um SELECT. Quem executa é a tela
 * (relatorios/clientes-inativos.html): ela envia o texto ao Supabase pela função
 * executa_sql_autenticado e preenche a tabela com as linhas devolvidas. Escreva o SELECT no
 * lugar do TODO e troque o `return "";` pelo seu comando.
 *
 * Tabelas usadas: cliente (db/03-cliente-GABARITO.sql) e pedido_venda
 * (db/07-documentos-GABARITO.sql).
 *
 * Cada coluna do SELECT precisa ter o MESMO NOME (alias com AS) da coluna da tela:
 *   cliente, telefone, ultima_compra, dias_sem_comprar, total_comprado
 *
 * Valores sempre pelos auxiliares de base.js (numeroSql para número).
 */

/**
 * Monta o SELECT dos clientes que não compram há mais de X dias.
 * @param {{dias: string}} filtros Valores dos campos de filtro da tela.
 * @returns {string} Texto do comando SQL.
 */
export function relatorioClientesInativos(filtros) {
  // TODO: escreva o SELECT dos clientes cuja última compra foi há mais de X dias.
  // Dicas:
  // - JOIN de cliente com pedido_venda (só entra quem já comprou); GROUP BY cliente.
  // - Última compra = max(data_venda); dias sem comprar = current_date - max(data_venda).
  // - O filtro de dias é sobre o resultado do agrupamento: use HAVING, não WHERE
  //   (max() não pode ser usado no WHERE). Dias: numeroSql(filtros.dias) ?? 90.
  // - ORDER BY de quem está há mais tempo sem comprar para quem está há menos.
  return "";
}
