import { textoSql, numeroSql } from "../../base.js";

/**
 * RECEBIMENTO/CONFERÊNCIA (versão do aluno).
 *
 * Cada função abaixo devolve SOMENTE O TEXTO de um comando SQL. Quem executa o comando é a tela:
 * ela envia o texto devolvido ao Supabase pela função executa_sql_autenticado, um comando por
 * vez. Escreva o SQL de cada função no lugar do TODO e troque o `return "";` pelo seu comando.
 *
 * A tela espera estas duas tabelas (você as cria no banco, com estes nomes e colunas):
 *  - recebimento_conferencia (cabeçalho): id, data, id_pedido_compra, id_fornecedor,
 *    id_conferente, situacao, observacao e total.
 *  - item_recebimento_conferencia (itens): id, id_recebimento_conferencia, id_produto,
 *    qtd_pedida, quantidade, avariada e preco.
 * As colunas id são geradas pelo banco (identity). As colunas que começam com id_
 * (id_recebimento_conferencia, id_pedido_compra, id_fornecedor, id_conferente e id_produto) são
 * chaves
 * estrangeiras: guardam a chave de um registro de outra tabela. Em item_recebimento_conferencia,
 * id_recebimento_conferencia liga o item ao cabeçalho, com on delete cascade (apagou o cabeçalho,
 * apagou os itens).
 *
 * Como a tela salva (um comando por vez, nesta ordem):
 *  - Incluir: inserirRecebimentoConferencia → ultimoNumeroRecebimentoConferencia →
 *    inserirItensRecebimentoConferencia.
 *  - Alterar: atualizarRecebimentoConferencia → excluirItensRecebimentoConferencia →
 *    inserirItensRecebimentoConferencia.
 *  - Excluir: excluirRecebimentoConferencia (os itens saem junto, por on delete cascade).
 *
 * Valores sempre pelos auxiliares de base.js (textoSql para texto, numeroSql para número): eles
 * escapam as aspas e evitam SQL injection. Nunca concatene o valor direto no SQL.
 */

/**
 * Monta o comando que insere o cabeçalho do recebimento/conferência.
 * @param {object} dados Cabeçalho digitado na tela: data, id_pedido_compra, id_fornecedor,
 *   id_conferente, situacao, observacao e total (o total já vem calculado pela tela).
 * @returns {string} Texto do comando SQL de inserção.
 */
export function inserirRecebimentoConferencia(dados) {
  // TODO: escreva o INSERT da tabela recebimento_conferencia com as colunas data,
  // id_pedido_compra, id_fornecedor, id_conferente, situacao, observacao e total.
  // Dicas:
  // - NÃO coloque a coluna id: ela é gerada pelo banco (identity).
  // - Use o auxiliar certo para cada valor:
  //   texto → textoSql(...): data, situacao e observacao
  //   número → numeroSql(...): id_pedido_compra, id_fornecedor, id_conferente (opcional: vazio
  //     vira null) e total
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
export function listarRecebimentoConferencia() {
  // TODO: escreva o SELECT das colunas id, data, id_pedido_compra, id_fornecedor, id_conferente,
  // situacao, observacao e total da tabela recebimento_conferencia.
  // Dicas:
  // - A tela usa o NOME das colunas: não troque por apelido (alias).
  // - Coloque um ORDER BY pela chave (id) para a lista sair ordenada.
  return "";
}

/**
 * Monta o comando que devolve o número (id) gerado no último INSERT do cabeçalho.
 * @returns {string} Texto do comando SQL de consulta.
 */
export function ultimoNumeroRecebimentoConferencia() {
  // TODO: escreva o SELECT que devolve o maior id da tabela recebimento_conferencia.
  // Dicas:
  // - O INSERT não devolve o id que o banco gerou; por isso a tela pergunta qual é o maior.
  // - Use a função de agregação max(id) e dê o apelido numero: max(id) as numero.
  return "";
}

/**
 * Monta o comando que altera o cabeçalho do recebimento/conferência.
 * @param {object} dados Cabeçalho digitado na tela: id, data, id_pedido_compra, id_fornecedor,
 *   id_conferente, situacao, observacao e total.
 * @returns {string} Texto do comando SQL de alteração.
 */
export function atualizarRecebimentoConferencia(dados) {
  // TODO: escreva o UPDATE da tabela recebimento_conferencia, alterando todas as colunas, menos o
  // id.
  // Dicas:
  // - Não esqueça do WHERE pela chave id: sem ele, todos os registros mudam.
  // - O id vem em dados.id → numeroSql(dados.id).
  // - Use o auxiliar certo para cada valor:
  //   texto → textoSql(...): data, situacao e observacao
  //   número → numeroSql(...): id_pedido_compra, id_fornecedor, id_conferente (opcional: vazio
  //     vira null) e total
  // - Modelo de template (tabela fictícia "exemplo"):
  //   `update exemplo set campo = ${textoSql(dados.nome)} where id = ${numeroSql(dados.id)}`
  return "";
}

/**
 * Monta o comando que exclui o recebimento/conferência pelo número.
 * @param {number} id Número do recebimento/conferência a excluir.
 * @returns {string} Texto do comando SQL de exclusão.
 */
export function excluirRecebimentoConferencia(id) {
  // TODO: escreva o DELETE da tabela recebimento_conferencia.
  // Dicas:
  // - Use o WHERE pela chave id, senão apaga a tabela inteira.
  // - Os itens saem sozinhos: a chave estrangeira tem on delete cascade.
  // - Use numeroSql(id) para o valor.
  return "";
}

/**
 * Monta o comando que lista os itens do recebimento/conferência.
 * @param {number} id Número do recebimento/conferência.
 * @returns {string} Texto do comando SQL de consulta.
 */
export function listarItensRecebimentoConferencia(id) {
  // TODO: escreva o SELECT das colunas id_produto, qtd_pedida, quantidade, avariada e preco da
  // tabela item_recebimento_conferencia.
  // Dicas:
  // - Filtre pelo cabeçalho: WHERE id_recebimento_conferencia = numeroSql(id).
  // - A tela usa o NOME das colunas: não troque por apelido (alias).
  // - Coloque um ORDER BY pela chave (id) para os itens saírem na ordem em que foram digitados.
  return "";
}

/**
 * Monta UM comando que insere todos os itens do recebimento/conferência.
 * @param {number} id Número do recebimento/conferência (o cabeçalho já foi inserido).
 * @param {object[]} itens Itens digitados na tela; cada um tem id_produto, qtd_pedida,
 *   quantidade, avariada e preco.
 * @returns {string} Texto do comando SQL de inserção.
 */
export function inserirItensRecebimentoConferencia(id, itens) {
  // TODO: escreva o INSERT da tabela item_recebimento_conferencia com as colunas
  // id_recebimento_conferencia, id_produto, qtd_pedida, quantidade, avariada e preco.
  // Dicas:
  // - É UM insert só, com um grupo de valores entre parênteses para cada item:
  //   insert into tabela (colunas) values (...), (...), (...)
  // - Monte cada grupo com itens.map((item) => `(...)`) e junte os grupos com .join(", ").
  // - O primeiro valor de cada grupo é o id do cabeçalho: numeroSql(id).
  // - Use o auxiliar certo para cada valor do item:
  //   número → numeroSql(...): id_produto, qtd_pedida, quantidade, avariada e preco
  // - avariada: a coluna é NOT NULL com padrão 0, mas campo vazio vira null em numeroSql. Use
  //   numeroSql(...) ?? 0 para trocar o null por 0.
  // - Modelo de template (tabela fictícia "exemplo"):
  //   `(${numeroSql(id)}, ${textoSql(item.nome)})`
  return "";
}

/**
 * Monta o comando que exclui todos os itens do recebimento/conferência (usado ao alterar).
 * @param {number} id Número do recebimento/conferência.
 * @returns {string} Texto do comando SQL de exclusão.
 */
export function excluirItensRecebimentoConferencia(id) {
  // TODO: escreva o DELETE da tabela item_recebimento_conferencia.
  // Dicas:
  // - Use o WHERE pela chave estrangeira id_recebimento_conferencia, senão apaga os itens de
  //   todos.
  // - Use numeroSql(id) para o valor.
  return "";
}
