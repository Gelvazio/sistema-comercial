import { textoSql } from "../../base.js";

/**
 * RELATÓRIO DE CLIENTES (versão do aluno).
 *
 * A função abaixo devolve SOMENTE O TEXTO de um SELECT. Quem executa é a tela
 * (relatorios/clientes.html): ela envia o texto ao Supabase pela função executa_sql_autenticado
 * e preenche a tabela com as linhas devolvidas. Escreva o SELECT no lugar do TODO e troque o
 * `return "";` pelo seu comando.
 *
 * Tabelas usadas: cliente (id_estado FK de estado), estado (codigo, sigla, nome) e
 * pedido_venda. A tabela cliente NÃO tem coluna "estado": a sigla vem de estado.sigla.
 *
 * Cada coluna do SELECT precisa ter o MESMO NOME (alias com AS) da coluna da tela:
 *   codigo, nome, telefone, cidade, estado, total_comprado
 *
 * Valores sempre pelos auxiliares de base.js (textoSql para texto).
 */

/**
 * Monta o SELECT dos clientes com o total já comprado.
 * @param {{estado: string, cidade: string}} filtros Valores dos campos de filtro da tela.
 * @returns {string} Texto do comando SQL.
 */
export function relatorioClientes(filtros) {
  // TODO: escreva o SELECT dos clientes com a soma do total dos pedidos de venda de cada um.
  // Dicas:
  // - LEFT JOIN de cliente com pedido_venda (pedido_venda.id_cliente = cliente.codigo): o
  //   cliente que nunca comprou também precisa aparecer.
  // - LEFT JOIN estado e (e.codigo = cliente.id_estado); a coluna "estado" da tela é
  //   e.sigla AS estado (o GROUP BY também precisa de e.sigla).
  // - GROUP BY cliente; total comprado = coalesce(sum(total), 0) (sem compra, mostra 0).
  // - Estado e cidade são opcionais: só acrescente a condição quando o campo estiver
  //   preenchido. O filtro digita a sigla: compare com e.sigla (ou cliente.id_estado), em
  //   maiúsculas: textoSql(String(filtros.estado ?? "").toUpperCase()).
  // - Cidade parecida: cidade ilike '%' || ${textoSql(filtros.cidade)} || '%'.
  // - ORDER BY nome.
  return "";
}
