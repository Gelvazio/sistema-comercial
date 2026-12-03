import { textoSql, numeroSql } from "../../base.js";

/**
 * CADASTRO DE FOLHA DE PAGAMENTO (versão do aluno) — módulo RH.
 *
 * Cada função abaixo devolve SOMENTE O TEXTO de um comando SQL. Quem executa o comando é a tela:
 * ela envia o texto devolvido ao Supabase pela função executa_sql_autenticado.
 * Escreva o SQL de cada função no lugar do TODO e troque o `return "";` pelo seu comando.
 *
 * Colunas da tabela folha_pagamento:
 *   id               bigint — gerado pelo banco (identity), chave primária
 *   id_funcionario   bigint — obrigatório; chave estrangeira de funcionario(id)
 *   competencia      varchar(7) — obrigatório; formato AAAA-MM
 *   salario_bruto    numeric(10,2) — obrigatório
 *   proventos        numeric(10,2) — obrigatório
 *   descontos        numeric(10,2) — obrigatório
 *   salario_liquido  numeric(10,2) — calculado pelo banco: não entra no INSERT nem no UPDATE
 *   data_pagamento   date
 *
 * Regra da tabela: unique (id_funcionario, competencia)
 *
 * Valores sempre pelos auxiliares de base.js (textoSql para texto, numeroSql para número):
 * eles escapam as aspas e evitam SQL injection. Nunca concatene o valor direto no SQL.
 */

/**
 * Monta o comando que insere um registro novo em folha_pagamento.
 * @param {{id: number, id_funcionario: number, competencia: string, salario_bruto: number,
 *   proventos: number, descontos: number, salario_liquido: number,
 *   data_pagamento: string}} dados Campos do cadastro "Folha de Pagamento".
 * @returns {string} Texto do comando SQL de inserção.
 */
export function inserirFolhaPagamento(dados) {
  // TODO: escreva o INSERT da tabela folha_pagamento com as colunas id_funcionario, competencia,
  // salario_bruto, proventos, descontos, data_pagamento.
  // Dicas:
  // - NÃO coloque a coluna id: ela é gerada pelo banco (identity).
  // - NÃO coloque salario_liquido: o banco calcula (coluna gerada).
  // - Texto, data e hora → textoSql(...); número e chave estrangeira (id_...) → numeroSql(...).
  // - Modelo de template (tabela fictícia "exemplo"):
  //   `insert into exemplo (campo) values (${textoSql(dados.nome)})`
  return "";
}

/**
 * Monta o comando que lista todos os registros de folha_pagamento.
 * @returns {string} Texto do comando SQL de consulta.
 */
export function listarFolhaPagamento() {
  // TODO: escreva o SELECT das colunas da tabela folha_pagamento, na ordem da tabela.
  // Dica: coloque um ORDER BY pela chave (id) para a lista sair ordenada.
  return "";
}

/**
 * Monta o comando que altera um registro já cadastrado em folha_pagamento.
 * @param {{id: number, id_funcionario: number, competencia: string, salario_bruto: number,
 *   proventos: number, descontos: number, salario_liquido: number,
 *   data_pagamento: string}} dados Campos do cadastro "Folha de Pagamento".
 * @returns {string} Texto do comando SQL de alteração.
 */
export function atualizarFolhaPagamento(dados) {
  // TODO: escreva o UPDATE da tabela folha_pagamento, alterando as colunas que não são a chave:
  // id_funcionario, competencia, salario_bruto, proventos, descontos, data_pagamento.
  // Dicas:
  // - Não esqueça do WHERE pela chave id: sem ele, todos os registros de folha_pagamento mudam.
  // - Texto, data e hora → textoSql(...); número, chave estrangeira e a chave id → numeroSql(...).
  // - NÃO altere salario_liquido: coluna calculada pelo banco.
  // - Modelo de template (tabela fictícia "exemplo"):
  //   `update exemplo set campo = ${textoSql(dados.nome)} where id = ${numeroSql(dados.id)}`
  return "";
}

/**
 * Monta o comando que exclui um registro de folha_pagamento pelo id.
 * @param {number} id Id do registro a excluir.
 * @returns {string} Texto do comando SQL de exclusão.
 */
export function excluirFolhaPagamento(id) {
  // TODO: escreva o DELETE da tabela folha_pagamento.
  // Dicas:
  // - Use o WHERE pela chave id, senão apaga a tabela inteira.
  // - Use numeroSql(id) para o valor.
  return "";
}
