import { textoSql, numeroSql } from "../../base.js";

/**
 * COTAÇÃO DE PREÇOS (versão do aluno).
 *
 * Cada função abaixo devolve SOMENTE O TEXTO de um comando SQL. Quem executa o comando é a tela:
 * ela envia o texto devolvido ao Supabase pela função executa_sql_autenticado, um comando por
 * vez. Escreva o SQL de cada função no lugar do TODO e troque o `return "";` pelo seu comando.
 *
 * A tela espera estas duas tabelas (você as cria no banco, com estes nomes e colunas):
 *  - cotacao_preco (cabeçalho): id, data, validade, id_solicitacao_compra, situacao, observacao e
 *    total.
 *  - item_cotacao_preco (itens): id, id_cotacao_preco, id_produto, id_fornecedor, prazo,
 *    quantidade e preco.
 * As colunas id são geradas pelo banco (identity). As colunas que começam com id_
 * (id_cotacao_preco, id_solicitacao_compra, id_produto e id_fornecedor) são chaves estrangeiras:
 * guardam a chave de um registro de outra tabela. Em item_cotacao_preco, id_cotacao_preco liga o
 * item ao cabeçalho, com on delete cascade (apagou o cabeçalho, apagou os itens).
 *
 * Como a tela salva (um comando por vez, nesta ordem):
 *  - Incluir: inserirCotacaoPrecos → ultimoNumeroCotacaoPrecos → inserirItensCotacaoPrecos.
 *  - Alterar: atualizarCotacaoPrecos → excluirItensCotacaoPrecos → inserirItensCotacaoPrecos.
 *  - Excluir: excluirCotacaoPrecos (os itens saem junto, por on delete cascade).
 *
 * Valores sempre pelos auxiliares de base.js (textoSql para texto, numeroSql para número): eles
 * escapam as aspas e evitam SQL injection. Nunca concatene o valor direto no SQL.
 */

/**
 * Monta o comando que insere o cabeçalho da cotação de preços.
 * @param {object} dados Cabeçalho digitado na tela: data, validade, id_solicitacao_compra,
 *   situacao, observacao e total (o total já vem calculado pela tela).
 * @returns {string} Texto do comando SQL de inserção.
 */
export function inserirCotacaoPrecos(dados) {
  // TODO: escreva o INSERT da tabela cotacao_preco com as colunas data, validade,
  // id_solicitacao_compra, situacao, observacao e total.
  // Dicas:
  // - NÃO coloque a coluna id: ela é gerada pelo banco (identity).
  // - Use o auxiliar certo para cada valor:
  //   texto → textoSql(...): data, validade, situacao e observacao
  //   número → numeroSql(...): id_solicitacao_compra e total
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
export function listarCotacaoPrecos() {
  // TODO: escreva o SELECT das colunas id, data, validade, id_solicitacao_compra, situacao,
  // observacao e total da tabela cotacao_preco.
  // Dicas:
  // - A tela usa o NOME das colunas: não troque por apelido (alias).
  // - Coloque um ORDER BY pela chave (id) para a lista sair ordenada.
  return "";
}

/**
 * Monta o comando que devolve o número (id) gerado no último INSERT do cabeçalho.
 * @returns {string} Texto do comando SQL de consulta.
 */
export function ultimoNumeroCotacaoPrecos() {
  // TODO: escreva o SELECT que devolve o maior id da tabela cotacao_preco.
  // Dicas:
  // - O INSERT não devolve o id que o banco gerou; por isso a tela pergunta qual é o maior.
  // - Use a função de agregação max(id) e dê o apelido numero: max(id) as numero.
  return "";
}

/**
 * Monta o comando que altera o cabeçalho da cotação de preços.
 * @param {object} dados Cabeçalho digitado na tela: id, data, validade, id_solicitacao_compra,
 *   situacao, observacao e total.
 * @returns {string} Texto do comando SQL de alteração.
 */
export function atualizarCotacaoPrecos(dados) {
  // TODO: escreva o UPDATE da tabela cotacao_preco, alterando todas as colunas, menos o id.
  // Dicas:
  // - Não esqueça do WHERE pela chave id: sem ele, todos os registros mudam.
  // - O id vem em dados.id → numeroSql(dados.id).
  // - Use o auxiliar certo para cada valor:
  //   texto → textoSql(...): data, validade, situacao e observacao
  //   número → numeroSql(...): id_solicitacao_compra e total
  // - Modelo de template (tabela fictícia "exemplo"):
  //   `update exemplo set campo = ${textoSql(dados.nome)} where id = ${numeroSql(dados.id)}`
  return "";
}

/**
 * Monta o comando que exclui a cotação de preços pelo número.
 * @param {number} id Número da cotação de preços a excluir.
 * @returns {string} Texto do comando SQL de exclusão.
 */
export function excluirCotacaoPrecos(id) {
  // TODO: escreva o DELETE da tabela cotacao_preco.
  // Dicas:
  // - Use o WHERE pela chave id, senão apaga a tabela inteira.
  // - Os itens saem sozinhos: a chave estrangeira tem on delete cascade.
  // - Use numeroSql(id) para o valor.
  return "";
}

/**
 * Monta o comando que lista os itens da cotação de preços.
 * @param {number} id Número da cotação de preços.
 * @returns {string} Texto do comando SQL de consulta.
 */
export function listarItensCotacaoPrecos(id) {
  // TODO: escreva o SELECT das colunas id_produto, id_fornecedor, prazo, quantidade e preco da
  // tabela item_cotacao_preco.
  // Dicas:
  // - Filtre pelo cabeçalho: WHERE id_cotacao_preco = numeroSql(id).
  // - A tela usa o NOME das colunas: não troque por apelido (alias).
  // - Coloque um ORDER BY pela chave (id) para os itens saírem na ordem em que foram digitados.
  return "";
}

/**
 * Monta UM comando que insere todos os itens da cotação de preços.
 * @param {number} id Número da cotação de preços (o cabeçalho já foi inserido).
 * @param {object[]} itens Itens digitados na tela; cada um tem id_produto, id_fornecedor, prazo,
 *   quantidade e preco.
 * @returns {string} Texto do comando SQL de inserção.
 */
export function inserirItensCotacaoPrecos(id, itens) {
  // TODO: escreva o INSERT da tabela item_cotacao_preco com as colunas id_cotacao_preco,
  // id_produto, id_fornecedor, prazo, quantidade e preco.
  // Dicas:
  // - É UM insert só, com um grupo de valores entre parênteses para cada item:
  //   insert into tabela (colunas) values (...), (...), (...)
  // - Monte cada grupo com itens.map((item) => `(...)`) e junte os grupos com .join(", ").
  // - O primeiro valor de cada grupo é o id do cabeçalho: numeroSql(id).
  // - Use o auxiliar certo para cada valor do item:
  //   número → numeroSql(...): id_produto, id_fornecedor, prazo, quantidade e preco
  // - Modelo de template (tabela fictícia "exemplo"):
  //   `(${numeroSql(id)}, ${textoSql(item.nome)})`
  return "";
}

/**
 * Monta o comando que exclui todos os itens da cotação de preços (usado ao alterar).
 * @param {number} id Número da cotação de preços.
 * @returns {string} Texto do comando SQL de exclusão.
 */
export function excluirItensCotacaoPrecos(id) {
  // TODO: escreva o DELETE da tabela item_cotacao_preco.
  // Dicas:
  // - Use o WHERE pela chave estrangeira id_cotacao_preco, senão apaga os itens de todos.
  // - Use numeroSql(id) para o valor.
  return "";
}
