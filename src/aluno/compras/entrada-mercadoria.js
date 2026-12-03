import { textoSql, numeroSql } from "../../base.js";

/**
 * ENTRADA DE MERCADORIA (versão do aluno).
 *
 * Cada função abaixo devolve SOMENTE O TEXTO de um comando SQL. Quem executa o comando é a tela:
 * ela envia o texto devolvido ao Supabase pela função executa_sql_autenticado, um comando por
 * vez. Escreva o SQL de cada função no lugar do TODO e troque o `return "";` pelo seu comando.
 *
 * A tela espera estas duas tabelas (você as cria no banco, com estes nomes e colunas):
 *  - entrada_mercadoria (cabeçalho): id, data, id_fornecedor, nota, serie, id_pedido_compra,
 *    observacao, frete, desconto e total.
 *  - item_entrada_mercadoria (itens): id, id_entrada_mercadoria, id_produto, lote, validade,
 *    quantidade e preco.
 * As colunas id são geradas pelo banco (identity). As colunas que começam com id_
 * (id_entrada_mercadoria, id_fornecedor, id_pedido_compra e id_produto) são chaves estrangeiras:
 * guardam a chave de um registro de outra tabela. Em item_entrada_mercadoria,
 * id_entrada_mercadoria liga o item ao cabeçalho, com on delete cascade (apagou o cabeçalho,
 * apagou os itens).
 *
 * Como a tela salva (um comando por vez, nesta ordem):
 *  - Incluir: inserirEntradaMercadoria → ultimoNumeroEntradaMercadoria →
 *    inserirItensEntradaMercadoria.
 *  - Alterar: atualizarEntradaMercadoria → excluirItensEntradaMercadoria →
 *    inserirItensEntradaMercadoria.
 *  - Excluir: excluirEntradaMercadoria (os itens saem junto, por on delete cascade).
 *
 * Valores sempre pelos auxiliares de base.js (textoSql para texto, numeroSql para número): eles
 * escapam as aspas e evitam SQL injection. Nunca concatene o valor direto no SQL.
 */

/**
 * Monta o comando que insere o cabeçalho da entrada de mercadoria.
 * @param {object} dados Cabeçalho digitado na tela: data, id_fornecedor, nota, serie,
 *   id_pedido_compra, observacao, frete, desconto e total (o total já vem calculado pela tela).
 * @returns {string} Texto do comando SQL de inserção.
 */
export function inserirEntradaMercadoria(dados) {
  // TODO: escreva o INSERT da tabela entrada_mercadoria com as colunas data, id_fornecedor, nota,
  // serie, id_pedido_compra, observacao, frete, desconto e total.
  // Dicas:
  // - NÃO coloque a coluna id: ela é gerada pelo banco (identity).
  // - Use o auxiliar certo para cada valor:
  //   texto → textoSql(...): data e observacao
  //   número → numeroSql(...): id_fornecedor, nota, serie, id_pedido_compra, frete, desconto e
  //     total
  // - frete e desconto: a coluna é NOT NULL com padrão 0, mas campo vazio vira null em numeroSql.
  //   Use numeroSql(...) ?? 0 para trocar o null por 0.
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
export function listarEntradaMercadoria() {
  // TODO: escreva o SELECT das colunas id, data, id_fornecedor, nota, serie, id_pedido_compra,
  // observacao, frete, desconto e total da tabela entrada_mercadoria.
  // Dicas:
  // - A tela usa o NOME das colunas: não troque por apelido (alias).
  // - Coloque um ORDER BY pela chave (id) para a lista sair ordenada.
  return "";
}

/**
 * Monta o comando que devolve o número (id) gerado no último INSERT do cabeçalho.
 * @returns {string} Texto do comando SQL de consulta.
 */
export function ultimoNumeroEntradaMercadoria() {
  // TODO: escreva o SELECT que devolve o maior id da tabela entrada_mercadoria.
  // Dicas:
  // - O INSERT não devolve o id que o banco gerou; por isso a tela pergunta qual é o maior.
  // - Use a função de agregação max(id) e dê o apelido numero: max(id) as numero.
  return "";
}

/**
 * Monta o comando que altera o cabeçalho da entrada de mercadoria.
 * @param {object} dados Cabeçalho digitado na tela: id, data, id_fornecedor, nota, serie,
 *   id_pedido_compra, observacao, frete, desconto e total.
 * @returns {string} Texto do comando SQL de alteração.
 */
export function atualizarEntradaMercadoria(dados) {
  // TODO: escreva o UPDATE da tabela entrada_mercadoria, alterando todas as colunas, menos o id.
  // Dicas:
  // - Não esqueça do WHERE pela chave id: sem ele, todos os registros mudam.
  // - O id vem em dados.id → numeroSql(dados.id).
  // - Use o auxiliar certo para cada valor:
  //   texto → textoSql(...): data e observacao
  //   número → numeroSql(...): id_fornecedor, nota, serie, id_pedido_compra, frete, desconto e
  //     total
  // - frete e desconto: a coluna é NOT NULL com padrão 0, mas campo vazio vira null em numeroSql.
  //   Use numeroSql(...) ?? 0 para trocar o null por 0.
  // - Modelo de template (tabela fictícia "exemplo"):
  //   `update exemplo set campo = ${textoSql(dados.nome)} where id = ${numeroSql(dados.id)}`
  return "";
}

/**
 * Monta o comando que exclui a entrada de mercadoria pelo número.
 * @param {number} id Número da entrada de mercadoria a excluir.
 * @returns {string} Texto do comando SQL de exclusão.
 */
export function excluirEntradaMercadoria(id) {
  // TODO: escreva o DELETE da tabela entrada_mercadoria.
  // Dicas:
  // - Use o WHERE pela chave id, senão apaga a tabela inteira.
  // - Os itens saem sozinhos: a chave estrangeira tem on delete cascade.
  // - Use numeroSql(id) para o valor.
  return "";
}

/**
 * Monta o comando que lista os itens da entrada de mercadoria.
 * @param {number} id Número da entrada de mercadoria.
 * @returns {string} Texto do comando SQL de consulta.
 */
export function listarItensEntradaMercadoria(id) {
  // TODO: escreva o SELECT das colunas id_produto, lote, validade, quantidade e preco da tabela
  // item_entrada_mercadoria.
  // Dicas:
  // - Filtre pelo cabeçalho: WHERE id_entrada_mercadoria = numeroSql(id).
  // - A tela usa o NOME das colunas: não troque por apelido (alias).
  // - Coloque um ORDER BY pela chave (id) para os itens saírem na ordem em que foram digitados.
  return "";
}

/**
 * Monta UM comando que insere todos os itens da entrada de mercadoria.
 * @param {number} id Número da entrada de mercadoria (o cabeçalho já foi inserido).
 * @param {object[]} itens Itens digitados na tela; cada um tem id_produto, lote, validade,
 *   quantidade e preco.
 * @returns {string} Texto do comando SQL de inserção.
 */
export function inserirItensEntradaMercadoria(id, itens) {
  // TODO: escreva o INSERT da tabela item_entrada_mercadoria com as colunas
  // id_entrada_mercadoria, id_produto, lote, validade, quantidade e preco.
  // Dicas:
  // - É UM insert só, com um grupo de valores entre parênteses para cada item:
  //   insert into tabela (colunas) values (...), (...), (...)
  // - Monte cada grupo com itens.map((item) => `(...)`) e junte os grupos com .join(", ").
  // - O primeiro valor de cada grupo é o id do cabeçalho: numeroSql(id).
  // - Use o auxiliar certo para cada valor do item:
  //   texto → textoSql(...): lote e validade
  //   número → numeroSql(...): id_produto, quantidade e preco
  // - Modelo de template (tabela fictícia "exemplo"):
  //   `(${numeroSql(id)}, ${textoSql(item.nome)})`
  return "";
}

/**
 * Monta o comando que exclui todos os itens da entrada de mercadoria (usado ao alterar).
 * @param {number} id Número da entrada de mercadoria.
 * @returns {string} Texto do comando SQL de exclusão.
 */
export function excluirItensEntradaMercadoria(id) {
  // TODO: escreva o DELETE da tabela item_entrada_mercadoria.
  // Dicas:
  // - Use o WHERE pela chave estrangeira id_entrada_mercadoria, senão apaga os itens de todos.
  // - Use numeroSql(id) para o valor.
  return "";
}
