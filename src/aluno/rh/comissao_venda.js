import { textoSql, numeroSql } from "../../base.js";

/**
 * CADASTRO DE COMISSÃO DE VENDAS (versão do aluno) — módulo RH.
 *
 * Cada função abaixo devolve SOMENTE O TEXTO de um comando SQL. Quem executa o comando é a tela:
 * ela envia o texto devolvido ao Supabase pela função executa_sql_autenticado.
 * Escreva o SQL de cada função no lugar do TODO e troque o `return "";` pelo seu comando.
 *
 * Colunas da tabela comissao_venda:
 *   id              bigint — gerado pelo banco (identity), chave primária
 *   id_usuario      integer — obrigatório; chave estrangeira de usuario(codigo)
 *   competencia     varchar(7) — obrigatório; formato AAAA-MM
 *   valor_vendas    numeric(12,2) — obrigatório
 *   percentual      numeric(5,2) — obrigatório
 *   valor_comissao  numeric(12,2) — calculado pelo banco: não entra no INSERT nem no UPDATE
 *   situacao        varchar(10) — obrigatório; só aceita: pendente, paga
 *   data_pagamento  date
 *
 * Regra da tabela: unique (id_usuario, competencia)
 *
 * Valores sempre pelos auxiliares de base.js (textoSql para texto, numeroSql para número):
 * eles escapam as aspas e evitam SQL injection. Nunca concatene o valor direto no SQL.
 */

/**
 * Monta o comando que insere um registro novo em comissao_venda.
 * @param {{id: number, id_usuario: number, competencia: string, valor_vendas: number,
 *   percentual: number, valor_comissao: number, situacao: string,
 *   data_pagamento: string}} dados Campos do cadastro "Comissão de Vendas".
 * @returns {string} Texto do comando SQL de inserção.
 */
export function inserirComissaoVenda(dados) {
  // TODO: escreva o INSERT da tabela comissao_venda com as colunas id_usuario, competencia,
  // valor_vendas, percentual, situacao, data_pagamento.
  // Dicas:
  // - NÃO coloque a coluna id: ela é gerada pelo banco (identity).
  // - NÃO coloque valor_comissao: o banco calcula (coluna gerada).
  // - Texto, data e hora → textoSql(...); número e chave estrangeira (id_...) → numeroSql(...).
  // - Modelo de template (tabela fictícia "exemplo"):
  //   `insert into exemplo (campo) values (${textoSql(dados.nome)})`
  return "";
}

/**
 * Monta o comando que lista todos os registros de comissao_venda.
 * @returns {string} Texto do comando SQL de consulta.
 */
export function listarComissaoVenda() {
  // TODO: escreva o SELECT das colunas da tabela comissao_venda, na ordem da tabela.
  // Dica: coloque um ORDER BY pela chave (id) para a lista sair ordenada.
  return "";
}

/**
 * Monta o comando que altera um registro já cadastrado em comissao_venda.
 * @param {{id: number, id_usuario: number, competencia: string, valor_vendas: number,
 *   percentual: number, valor_comissao: number, situacao: string,
 *   data_pagamento: string}} dados Campos do cadastro "Comissão de Vendas".
 * @returns {string} Texto do comando SQL de alteração.
 */
export function atualizarComissaoVenda(dados) {
  // TODO: escreva o UPDATE da tabela comissao_venda, alterando as colunas que não são a chave:
  // id_usuario, competencia, valor_vendas, percentual, situacao, data_pagamento.
  // Dicas:
  // - Não esqueça do WHERE pela chave id: sem ele, todos os registros de comissao_venda mudam.
  // - Texto, data e hora → textoSql(...); número, chave estrangeira e a chave id → numeroSql(...).
  // - NÃO altere valor_comissao: coluna calculada pelo banco.
  // - Modelo de template (tabela fictícia "exemplo"):
  //   `update exemplo set campo = ${textoSql(dados.nome)} where id = ${numeroSql(dados.id)}`
  return "";
}

/**
 * Monta o comando que exclui um registro de comissao_venda pelo id.
 * @param {number} id Id do registro a excluir.
 * @returns {string} Texto do comando SQL de exclusão.
 */
export function excluirComissaoVenda(id) {
  // TODO: escreva o DELETE da tabela comissao_venda.
  // Dicas:
  // - Use o WHERE pela chave id, senão apaga a tabela inteira.
  // - Use numeroSql(id) para o valor.
  return "";
}
