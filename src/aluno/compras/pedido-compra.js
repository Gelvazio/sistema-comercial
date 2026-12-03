import { textoSql, numeroSql } from "../../base.js";

/**
 * PEDIDO DE COMPRA (versão do aluno).
 *
 * Cada função abaixo devolve SOMENTE O TEXTO de um comando SQL. Quem executa o comando é a tela:
 * ela envia o texto devolvido ao Supabase pela função executa_sql_autenticado, um comando por
 * vez. Escreva o SQL de cada função no lugar do TODO e troque o `return "";` pelo seu comando.
 *
 * A tela espera estas duas tabelas (você as cria no banco, com estes nomes e colunas):
 *  - pedido_compra (cabeçalho): id, data_compra, id_fornecedor, id_comprador,
 *    forma_pagamento, previsao, situacao, observacao, frete, desconto e total.
 *  - item_pedido_compra (itens): id, id_pedido_compra, id_produto, quantidade e preco.
 * As colunas id são geradas pelo banco (identity). As colunas que começam com id_
 * (id_pedido_compra, id_fornecedor, id_comprador e id_produto) são chaves estrangeiras: guardam a
 * chave de um registro de outra tabela. Em item_pedido_compra, id_pedido_compra liga o item ao
 * cabeçalho, com on delete cascade (apagou o cabeçalho, apagou os itens).
 *
 * Como a tela salva (um comando por vez, nesta ordem):
 *  - Incluir: inserirPedidoCompra → ultimoNumeroPedidoCompra → inserirItensPedidoCompra.
 *  - Alterar: atualizarPedidoCompra → excluirItensPedidoCompra → inserirItensPedidoCompra.
 *  - Excluir: excluirPedidoCompra (os itens saem junto, por on delete cascade).
 *
 * Valores sempre pelos auxiliares de base.js (textoSql para texto, numeroSql para número): eles
 * escapam as aspas e evitam SQL injection. Nunca concatene o valor direto no SQL.
 */

/**
 * Monta o comando que insere o cabeçalho do pedido de compra.
 * @param {object} dados Cabeçalho digitado na tela: data_compra, id_fornecedor,
 *   id_comprador, forma_pagamento, previsao, situacao, observacao, frete, desconto e total (o
 *   total já vem calculado pela tela).
 * @returns {string} Texto do comando SQL de inserção.
 */
export function inserirPedidoCompra(dados) {
  // TODO: escreva o INSERT da tabela pedido_compra com as colunas data_compra, id_fornecedor,
  // id_comprador, forma_pagamento, previsao, situacao, observacao, frete, desconto e total.
  // Dicas:
  // - NÃO coloque a coluna id: ela é gerada pelo banco (identity).
  // - Use o auxiliar certo para cada valor:
  //   texto → textoSql(...): data_compra, forma_pagamento, previsao, situacao e observacao
  //   número → numeroSql(...): id_fornecedor, id_comprador (opcional: vazio vira null), frete,
  //     desconto e total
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
export function listarPedidoCompra() {
  // TODO: escreva o SELECT das colunas id, data_compra, id_fornecedor,
  // id_comprador, forma_pagamento, previsao, situacao, observacao, frete, desconto e total da
  // tabela pedido_compra.
  // Dicas:
  // - A tela usa o NOME das colunas: não troque por apelido (alias).
  // - Coloque um ORDER BY pela chave (id) para a lista sair ordenada.
  return "";
}

/**
 * Monta o comando que devolve o número (id) gerado no último INSERT do cabeçalho.
 * @returns {string} Texto do comando SQL de consulta.
 */
export function ultimoNumeroPedidoCompra() {
  // TODO: escreva o SELECT que devolve o maior id da tabela pedido_compra.
  // Dicas:
  // - O INSERT não devolve o id que o banco gerou; por isso a tela pergunta qual é o maior.
  // - Use a função de agregação max(id) e dê o apelido numero: max(id) as numero.
  return "";
}

/**
 * Monta o comando que altera o cabeçalho do pedido de compra.
 * @param {object} dados Cabeçalho digitado na tela: id, data_compra, id_fornecedor, id_comprador,
 *   forma_pagamento, previsao, situacao, observacao, frete, desconto e total.
 * @returns {string} Texto do comando SQL de alteração.
 */
export function atualizarPedidoCompra(dados) {
  // TODO: escreva o UPDATE da tabela pedido_compra, alterando todas as colunas, menos o id.
  // Dicas:
  // - Não esqueça do WHERE pela chave id: sem ele, todos os registros mudam.
  // - O id vem em dados.id → numeroSql(dados.id).
  // - Use o auxiliar certo para cada valor:
  //   texto → textoSql(...): data_compra, forma_pagamento, previsao, situacao e observacao
  //   número → numeroSql(...): id_fornecedor, id_comprador (opcional: vazio vira null), frete,
  //     desconto e total
  // - frete e desconto: a coluna é NOT NULL com padrão 0, mas campo vazio vira null em numeroSql.
  //   Use numeroSql(...) ?? 0 para trocar o null por 0.
  // - Modelo de template (tabela fictícia "exemplo"):
  //   `update exemplo set campo = ${textoSql(dados.nome)} where id = ${numeroSql(dados.id)}`
  return "";
}

/**
 * Monta o comando que exclui o pedido de compra pelo número.
 * @param {number} id Número do pedido de compra a excluir.
 * @returns {string} Texto do comando SQL de exclusão.
 */
export function excluirPedidoCompra(id) {
  // TODO: escreva o DELETE da tabela pedido_compra.
  // Dicas:
  // - Use o WHERE pela chave id, senão apaga a tabela inteira.
  // - Os itens saem sozinhos: a chave estrangeira tem on delete cascade.
  // - Use numeroSql(id) para o valor.
  return "";
}

/**
 * Monta o comando que lista os itens do pedido de compra.
 * @param {number} id Número do pedido de compra.
 * @returns {string} Texto do comando SQL de consulta.
 */
export function listarItensPedidoCompra(id) {
  // TODO: escreva o SELECT das colunas id_produto, quantidade e preco da tabela
  // item_pedido_compra.
  // Dicas:
  // - Filtre pelo cabeçalho: WHERE id_pedido_compra = numeroSql(id).
  // - A tela usa o NOME das colunas: não troque por apelido (alias).
  // - Coloque um ORDER BY pela chave (id) para os itens saírem na ordem em que foram digitados.
  return "";
}

/**
 * Monta UM comando que insere todos os itens do pedido de compra.
 * @param {number} id Número do pedido de compra (o cabeçalho já foi inserido).
 * @param {object[]} itens Itens digitados na tela; cada um tem id_produto, quantidade e preco.
 * @returns {string} Texto do comando SQL de inserção.
 */
export function inserirItensPedidoCompra(id, itens) {
  // TODO: escreva o INSERT da tabela item_pedido_compra com as colunas id_pedido_compra,
  // id_produto, quantidade e preco.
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
 * Monta o comando que exclui todos os itens do pedido de compra (usado ao alterar).
 * @param {number} id Número do pedido de compra.
 * @returns {string} Texto do comando SQL de exclusão.
 */
export function excluirItensPedidoCompra(id) {
  // TODO: escreva o DELETE da tabela item_pedido_compra.
  // Dicas:
  // - Use o WHERE pela chave estrangeira id_pedido_compra, senão apaga os itens de todos.
  // - Use numeroSql(id) para o valor.
  return "";
}
