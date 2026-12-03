import { textoSql, numeroSql } from "../../base.js";

/**
 * DEVOLUÇÃO AO FORNECEDOR (versão do aluno).
 *
 * Cada função abaixo devolve SOMENTE O TEXTO de um comando SQL. Quem executa o comando é a tela:
 * ela envia o texto devolvido ao Supabase pela função executa_sql_autenticado, um comando por
 * vez. Escreva o SQL de cada função no lugar do TODO e troque o `return "";` pelo seu comando.
 *
 * A tela espera estas duas tabelas (você as cria no banco, com estes nomes e colunas):
 *  - devolucao_fornecedor (cabeçalho): id, data, id_fornecedor, id_entrada_mercadoria, motivo,
 *    situacao, observacao e total.
 *  - item_devolucao_fornecedor (itens): id, id_devolucao_fornecedor, id_produto, quantidade e
 *    preco.
 * As colunas id são geradas pelo banco (identity). As colunas que começam com id_
 * (id_devolucao_fornecedor, id_fornecedor, id_entrada_mercadoria e id_produto) são chaves
 * estrangeiras: guardam a chave de um registro de outra tabela. Em item_devolucao_fornecedor,
 * id_devolucao_fornecedor liga o item ao cabeçalho, com on delete cascade (apagou o cabeçalho,
 * apagou os itens).
 *
 * Como a tela salva (um comando por vez, nesta ordem):
 *  - Incluir: inserirDevolucaoFornecedor → ultimoNumeroDevolucaoFornecedor →
 *    inserirItensDevolucaoFornecedor.
 *  - Alterar: atualizarDevolucaoFornecedor → excluirItensDevolucaoFornecedor →
 *    inserirItensDevolucaoFornecedor.
 *  - Excluir: excluirDevolucaoFornecedor (os itens saem junto, por on delete cascade).
 *
 * Valores sempre pelos auxiliares de base.js (textoSql para texto, numeroSql para número): eles
 * escapam as aspas e evitam SQL injection. Nunca concatene o valor direto no SQL.
 */

/**
 * Monta o comando que insere o cabeçalho da devolução ao fornecedor.
 * @param {object} dados Cabeçalho digitado na tela: data, id_fornecedor, id_entrada_mercadoria,
 *   motivo, situacao, observacao e total (o total já vem calculado pela tela).
 * @returns {string} Texto do comando SQL de inserção.
 */
export function inserirDevolucaoFornecedor(dados) {
  // TODO: escreva o INSERT da tabela devolucao_fornecedor com as colunas data, id_fornecedor,
  // id_entrada_mercadoria, motivo, situacao, observacao e total.
  // Dicas:
  // - NÃO coloque a coluna id: ela é gerada pelo banco (identity).
  // - Use o auxiliar certo para cada valor:
  //   texto → textoSql(...): data, motivo, situacao e observacao
  //   número → numeroSql(...): id_fornecedor, id_entrada_mercadoria e total
  // - Campo de data chega como texto 'aaaa-mm-dd'; o banco converte para date.
  // - Campo vazio vira null (o banco recusa se a coluna for NOT NULL).
  // - Modelo de template (tabela fictícia "exemplo"):
  //   `insert into exemplo (campo) values (${textoSql(dados.nome)})`
  return "";
}

/**
 * Monta o comando que lista os cabeçalhos (a consulta da tela).
 * @returns {string} Texto do comando SQL de consulta.
 */
export function listarDevolucaoFornecedor() {
  // TODO: escreva o SELECT das colunas id, data, id_fornecedor, id_entrada_mercadoria, motivo,
  // situacao, observacao e total da tabela devolucao_fornecedor.
  // Dicas:
  // - A tela usa o NOME das colunas: não troque por apelido (alias).
  // - Coloque um ORDER BY pela chave (id) para a lista sair ordenada.
  return "";
}

/**
 * Monta o comando que devolve o número (id) gerado no último INSERT do cabeçalho.
 * @returns {string} Texto do comando SQL de consulta.
 */
export function ultimoNumeroDevolucaoFornecedor() {
  // TODO: escreva o SELECT que devolve o maior id da tabela devolucao_fornecedor.
  // Dicas:
  // - O INSERT não devolve o id que o banco gerou; por isso a tela pergunta qual é o maior.
  // - Use a função de agregação max(id) e dê o apelido numero: max(id) as numero.
  return "";
}

/**
 * Monta o comando que altera o cabeçalho da devolução ao fornecedor.
 * @param {object} dados Cabeçalho digitado na tela: id, data, id_fornecedor,
 *   id_entrada_mercadoria, motivo, situacao, observacao e total.
 * @returns {string} Texto do comando SQL de alteração.
 */
export function atualizarDevolucaoFornecedor(dados) {
  // TODO: escreva o UPDATE da tabela devolucao_fornecedor, alterando todas as colunas, menos o
  // id.
  // Dicas:
  // - Não esqueça do WHERE pela chave id: sem ele, todos os registros mudam.
  // - O id vem em dados.id → numeroSql(dados.id).
  // - Use o auxiliar certo para cada valor:
  //   texto → textoSql(...): data, motivo, situacao e observacao
  //   número → numeroSql(...): id_fornecedor, id_entrada_mercadoria e total
  // - Modelo de template (tabela fictícia "exemplo"):
  //   `update exemplo set campo = ${textoSql(dados.nome)} where id = ${numeroSql(dados.id)}`
  return "";
}

/**
 * Monta o comando que exclui a devolução ao fornecedor pelo número.
 * @param {number} id Número da devolução ao fornecedor a excluir.
 * @returns {string} Texto do comando SQL de exclusão.
 */
export function excluirDevolucaoFornecedor(id) {
  // TODO: escreva o DELETE da tabela devolucao_fornecedor.
  // Dicas:
  // - Use o WHERE pela chave id, senão apaga a tabela inteira.
  // - Os itens saem sozinhos: a chave estrangeira tem on delete cascade.
  // - Use numeroSql(id) para o valor.
  return "";
}

/**
 * Monta o comando que lista os itens da devolução ao fornecedor.
 * @param {number} id Número da devolução ao fornecedor.
 * @returns {string} Texto do comando SQL de consulta.
 */
export function listarItensDevolucaoFornecedor(id) {
  // TODO: escreva o SELECT das colunas id_produto, quantidade e preco da tabela
  // item_devolucao_fornecedor.
  // Dicas:
  // - Filtre pelo cabeçalho: WHERE id_devolucao_fornecedor = numeroSql(id).
  // - A tela usa o NOME das colunas: não troque por apelido (alias).
  // - Coloque um ORDER BY pela chave (id) para os itens saírem na ordem em que foram digitados.
  return "";
}

/**
 * Monta UM comando que insere todos os itens da devolução ao fornecedor.
 * @param {number} id Número da devolução ao fornecedor (o cabeçalho já foi inserido).
 * @param {object[]} itens Itens digitados na tela; cada um tem id_produto, quantidade e preco.
 * @returns {string} Texto do comando SQL de inserção.
 */
export function inserirItensDevolucaoFornecedor(id, itens) {
  // TODO: escreva o INSERT da tabela item_devolucao_fornecedor com as colunas
  // id_devolucao_fornecedor, id_produto, quantidade e preco.
  // Dicas:
  // - É UM insert só, com um grupo de valores entre parênteses para cada item:
  //   insert into tabela (colunas) values (...), (...), (...)
  // - Monte cada grupo com itens.map((item) => `(...)`) e junte os grupos com .join(", ").
  // - O primeiro valor de cada grupo é o id do cabeçalho: numeroSql(id).
  // - Use o auxiliar certo para cada valor do item:
  //   número → numeroSql(...): id_produto, quantidade e preco
  // - Modelo de template (tabela fictícia "exemplo"):
  //   `(${numeroSql(id)}, ${textoSql(item.nome)})`
  return "";
}

/**
 * Monta o comando que exclui todos os itens da devolução ao fornecedor (usado ao alterar).
 * @param {number} id Número da devolução ao fornecedor.
 * @returns {string} Texto do comando SQL de exclusão.
 */
export function excluirItensDevolucaoFornecedor(id) {
  // TODO: escreva o DELETE da tabela item_devolucao_fornecedor.
  // Dicas:
  // - Use o WHERE pela chave estrangeira id_devolucao_fornecedor, senão apaga os itens de todos.
  // - Use numeroSql(id) para o valor.
  return "";
}
