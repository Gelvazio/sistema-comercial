import { textoSql } from "../../base.js";

/**
 * RELATÓRIO DE FLUXO DE CAIXA (versão do aluno).
 *
 * A função abaixo devolve SOMENTE O TEXTO de um SELECT. Quem executa é a tela
 * (relatorios/fluxo-caixa.html): ela envia o texto ao Supabase pela função
 * executa_sql_autenticado e preenche a tabela com as linhas devolvidas. Escreva o SELECT no
 * lugar do TODO e troque o `return "";` pelo seu comando.
 *
 * Tabela usada: caixa (data, tipo 'Entrada' ou 'Saída', valor), de
 * db/08-lancamentos-GABARITO.sql.
 *
 * Cada coluna do SELECT precisa ter o MESMO NOME (alias com AS) da coluna da tela:
 *   periodo, entradas, saidas, saldo_periodo, saldo_acumulado
 *
 * Valores sempre pelos auxiliares de base.js (textoSql para texto e data).
 */

/**
 * Monta o SELECT de entradas, saídas e saldo do caixa por dia ou por mês.
 * @param {{data_inicio: string, data_fim: string, agrupar: string}} filtros Valores dos
 *   campos de filtro da tela (agrupar: "dia" ou "mes").
 * @returns {string} Texto do comando SQL.
 */
export function relatorioFluxoCaixa(filtros) {
  // TODO: escreva o SELECT do caixa agrupado por período.
  // Dicas:
  // - date_trunc('day', data) ou date_trunc('month', data) agrupa as datas; escolha pelo
  //   filtros.agrupar numa lista fixa (nunca coloque o texto da tela direto no SQL).
  // - case when tipo = 'Entrada' then valor else 0 end separa a entrada da saída ('Saída' com
  //   acento, como exige a tabela).
  // - Saldo do período = entradas - saídas; saldo acumulado =
  //   sum(saldo) over (order by período).
  // - Ordene pela data, não pelo texto: use to_char só para mostrar (01/02 viria antes de 15/01).
  // - Período com between e ::date.
  return "";
}
