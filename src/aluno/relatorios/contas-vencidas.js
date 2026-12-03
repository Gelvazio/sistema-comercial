import { textoSql } from "../../base.js";

/**
 * RELATÓRIO DE CONTAS VENCIDAS (versão do aluno).
 *
 * A função abaixo devolve SOMENTE O TEXTO de um SELECT. Quem executa é a tela
 * (relatorios/contas-vencidas.html): ela envia o texto ao Supabase pela função
 * executa_sql_autenticado e preenche a tabela com as linhas devolvidas. Escreva o SELECT no
 * lugar do TODO e troque o `return "";` pelo seu comando.
 *
 * Tabelas usadas: conta_pagar e conta_receber (db/08-lancamentos-GABARITO.sql), fornecedor e
 * cliente (db/03-cliente-GABARITO.sql).
 *
 * Cada coluna do SELECT precisa ter o MESMO NOME (alias com AS) da coluna da tela:
 *   tipo, fornecedor_cliente, descricao, vencimento, dias_atraso, valor
 *
 * Valores sempre pelos auxiliares de base.js (textoSql para texto e data).
 */

/**
 * Monta o SELECT das contas a pagar e/ou a receber vencidas até a data escolhida.
 * @param {{tipo: string, data_fim: string}} filtros Valores dos campos de filtro da tela
 *   (tipo: "todos", "pagar" ou "receber").
 * @returns {string} Texto do comando SQL.
 */
export function relatorioContasVencidas(filtros) {
  // TODO: escreva um SELECT para as contas a pagar e outro para as a receber e una os dois.
  // Dicas:
  // - Os dois SELECT precisam das MESMAS colunas, na MESMA ordem; una com UNION ALL.
  // - Tipo fixo no SELECT: 'A pagar' as tipo / 'A receber' as tipo.
  // - Só situação 'Em aberto' com vencimento antes da data: ${textoSql(filtros.data_fim)}::date.
  // - Dias de atraso = data escolhida - vencimento; valor = valor + juros - desconto.
  // - filtros.tipo "pagar" ou "receber" usa só um dos SELECT; "todos" usa os dois.
  // - ORDER BY vencimento só no final (ele vale para a união toda).
  return "";
}
