import { textoSql, numeroSql } from "../../base.js";

/**
 * NOTA FISCAL (versão do aluno).
 *
 * Cada função abaixo devolve SOMENTE O TEXTO de um comando SQL. Quem executa o comando é a tela:
 * ela envia o texto devolvido ao Supabase pela função executa_sql_autenticado, um comando por
 * vez. Escreva o SQL de cada função no lugar do TODO e troque o `return "";` pelo seu comando.
 *
 * A tela espera estas duas tabelas (você as cria no banco, com estes nomes e colunas):
 *  - nota_fiscal (cabeçalho): id, serie, data_emissao, id_pedido_venda, id_cliente, documento,
 *    natureza, situacao, observacao, frete, desconto e total.
 *  - item_nota_fiscal (itens): id, id_nota_fiscal, id_produto, ncm, cfop, quantidade e preco.
 * As colunas id são geradas pelo banco (identity). As colunas que começam com id_
 * (id_nota_fiscal, id_pedido_venda, id_cliente e id_produto) são chaves estrangeiras: guardam a
 * chave de um registro de outra tabela. Em item_nota_fiscal, id_nota_fiscal liga o item ao
 * cabeçalho, com on delete cascade (apagou o cabeçalho, apagou os itens).
 *
 * Como a tela salva (um comando por vez, nesta ordem):
 *  - Incluir: inserirNotaFiscal → ultimoNumeroNotaFiscal → inserirItensNotaFiscal.
 *  - Alterar: atualizarNotaFiscal → excluirItensNotaFiscal → inserirItensNotaFiscal.
 *  - Excluir: excluirNotaFiscal (os itens saem junto, por on delete cascade).
 *
 * Valores sempre pelos auxiliares de base.js (textoSql para texto, numeroSql para número): eles
 * escapam as aspas e evitam SQL injection. Nunca concatene o valor direto no SQL.
 */

/**
 * Monta o comando que insere o cabeçalho da nota fiscal.
 * @param {object} dados Cabeçalho digitado na tela: serie, data_emissao, id_pedido_venda,
 *   id_cliente, documento, natureza, situacao, observacao, frete, desconto e total (o total já
 *   vem calculado pela tela).
 * @returns {string} Texto do comando SQL de inserção.
 */
export function inserirNotaFiscal(dados) {
  // TODO: escreva o INSERT da tabela nota_fiscal com as colunas serie, data_emissao,
  // id_pedido_venda, id_cliente, documento, natureza, situacao, observacao, frete, desconto e
  // total.
  // Dicas:
  // - NÃO coloque a coluna id: ela é gerada pelo banco (identity).
  // - Use o auxiliar certo para cada valor:
  //   texto → textoSql(...): data_emissao, documento, natureza, situacao e observacao
  //   número → numeroSql(...): serie, id_pedido_venda, id_cliente, frete, desconto e total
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
export function listarNotaFiscal() {
  // TODO: escreva o SELECT das colunas id, serie, data_emissao, id_pedido_venda, id_cliente,
  // documento, natureza, situacao, observacao, frete, desconto e total da tabela nota_fiscal.
  // Dicas:
  // - A tela usa o NOME das colunas: não troque por apelido (alias).
  // - Coloque um ORDER BY pela chave (id) para a lista sair ordenada.
  return "";
}

/**
 * Monta o comando que devolve o número (id) gerado no último INSERT do cabeçalho.
 * @returns {string} Texto do comando SQL de consulta.
 */
export function ultimoNumeroNotaFiscal() {
  // TODO: escreva o SELECT que devolve o maior id da tabela nota_fiscal.
  // Dicas:
  // - O INSERT não devolve o id que o banco gerou; por isso a tela pergunta qual é o maior.
  // - Use a função de agregação max(id) e dê o apelido numero: max(id) as numero.
  return "";
}

/**
 * Monta o comando que altera o cabeçalho da nota fiscal.
 * @param {object} dados Cabeçalho digitado na tela: id, serie, data_emissao, id_pedido_venda,
 *   id_cliente, documento, natureza, situacao, observacao, frete, desconto e total.
 * @returns {string} Texto do comando SQL de alteração.
 */
export function atualizarNotaFiscal(dados) {
  // TODO: escreva o UPDATE da tabela nota_fiscal, alterando todas as colunas, menos o id.
  // Dicas:
  // - Não esqueça do WHERE pela chave id: sem ele, todos os registros mudam.
  // - O id vem em dados.id → numeroSql(dados.id).
  // - Use o auxiliar certo para cada valor:
  //   texto → textoSql(...): data_emissao, documento, natureza, situacao e observacao
  //   número → numeroSql(...): serie, id_pedido_venda, id_cliente, frete, desconto e total
  // - frete e desconto: a coluna é NOT NULL com padrão 0, mas campo vazio vira null em numeroSql.
  //   Use numeroSql(...) ?? 0 para trocar o null por 0.
  // - Modelo de template (tabela fictícia "exemplo"):
  //   `update exemplo set campo = ${textoSql(dados.nome)} where id = ${numeroSql(dados.id)}`
  return "";
}

/**
 * Monta o comando que exclui a nota fiscal pelo número.
 * @param {number} id Número da nota fiscal a excluir.
 * @returns {string} Texto do comando SQL de exclusão.
 */
export function excluirNotaFiscal(id) {
  // TODO: escreva o DELETE da tabela nota_fiscal.
  // Dicas:
  // - Use o WHERE pela chave id, senão apaga a tabela inteira.
  // - Os itens saem sozinhos: a chave estrangeira tem on delete cascade.
  // - Use numeroSql(id) para o valor.
  return "";
}

/**
 * Monta o comando que lista os itens da nota fiscal.
 * @param {number} id Número da nota fiscal.
 * @returns {string} Texto do comando SQL de consulta.
 */
export function listarItensNotaFiscal(id) {
  // TODO: escreva o SELECT das colunas id_produto, ncm, cfop, quantidade e preco da tabela
  // item_nota_fiscal.
  // Dicas:
  // - Filtre pelo cabeçalho: WHERE id_nota_fiscal = numeroSql(id).
  // - A tela usa o NOME das colunas: não troque por apelido (alias).
  // - Coloque um ORDER BY pela chave (id) para os itens saírem na ordem em que foram digitados.
  return "";
}

/**
 * Monta UM comando que insere todos os itens da nota fiscal.
 * @param {number} id Número da nota fiscal (o cabeçalho já foi inserido).
 * @param {object[]} itens Itens digitados na tela; cada um tem id_produto, ncm, cfop, quantidade
 *   e preco.
 * @returns {string} Texto do comando SQL de inserção.
 */
export function inserirItensNotaFiscal(id, itens) {
  // TODO: escreva o INSERT da tabela item_nota_fiscal com as colunas id_nota_fiscal, id_produto,
  // ncm, cfop, quantidade e preco.
  // Dicas:
  // - É UM insert só, com um grupo de valores entre parênteses para cada item:
  //   insert into tabela (colunas) values (...), (...), (...)
  // - Monte cada grupo com itens.map((item) => `(...)`) e junte os grupos com .join(", ").
  // - O primeiro valor de cada grupo é o id do cabeçalho: numeroSql(id).
  // - Use o auxiliar certo para cada valor do item:
  //   texto → textoSql(...): ncm e cfop
  //   número → numeroSql(...): id_produto, quantidade e preco
  // - Modelo de template (tabela fictícia "exemplo"):
  //   `(${numeroSql(id)}, ${textoSql(item.nome)})`
  return "";
}

/**
 * Monta o comando que exclui todos os itens da nota fiscal (usado ao alterar).
 * @param {number} id Número da nota fiscal.
 * @returns {string} Texto do comando SQL de exclusão.
 */
export function excluirItensNotaFiscal(id) {
  // TODO: escreva o DELETE da tabela item_nota_fiscal.
  // Dicas:
  // - Use o WHERE pela chave estrangeira id_nota_fiscal, senão apaga os itens de todos.
  // - Use numeroSql(id) para o valor.
  return "";
}
