import { textoSql, numeroSql } from "../../base.js";

/**
 * CADASTRO DE PRODUTO (versão do aluno).
 *
 * Cada função abaixo devolve SOMENTE O TEXTO de um comando SQL. Quem executa o comando é a tela:
 * ela envia o texto devolvido ao Supabase pela função executa_sql_autenticado.
 * Escreva o SQL de cada função no lugar do TODO e troque o `return "";` pelo seu comando.
 *
 * A coluna id_categoria liga o produto à tabela categoria (db/06-produto-categoria.sql); na
 * tela ela é o combobox "Categoria" e chega em dados.id_categoria como o código (ou vazio).
 *
 * Colunas da tabela produto usadas neste cadastro:
 *   codigo             bigint — gerado pelo banco (identity), chave primária
 *   descricao          varchar(200) — obrigatória (texto)
 *   preco              decimal(10,2) — obrigatório (número)
 *   id_categoria       bigint — chave estrangeira de categoria (número)
 *   estoque_minimo     integer — número
 *   estoque_maximo     integer — número
 *   ponto_pedido       integer — número
 *   id_unidade_medida  bigint — chave estrangeira de unidade_medida(id) (número)
 *   classe             varchar(10) — texto: Comum, Frágil, Perecível ou Perigoso
 *   peso_kg            decimal(10,3) — número
 *   altura_cm, largura_cm, comprimento_cm  decimal(10,2) — números
 *   cubagem_m3         CALCULADA pelo banco (altura x largura x comprimento / 1000000):
 *                      não entra no INSERT nem no UPDATE; só aparece no SELECT.
 *
 * Valores sempre pelos auxiliares de base.js (textoSql para texto, numeroSql para número):
 * eles escapam as aspas e evitam SQL injection. Nunca concatene o valor direto no SQL.
 */

/**
 * Monta o comando que insere um produto novo.
 * @param {{codigo: number, descricao: string, preco: number, id_categoria: number,
 *   estoque_minimo: number, estoque_maximo: number, ponto_pedido: number,
 *   id_unidade_medida: number, classe: string, peso_kg: number, altura_cm: number,
 *   largura_cm: number, comprimento_cm: number}} dados Campos do produto.
 * @returns {string} Texto do comando SQL de inserção.
 */
export function inserirProduto(dados) {
  // TODO: escreva o INSERT da tabela produto com as colunas descricao, preco, id_categoria,
  // estoque_minimo, estoque_maximo, ponto_pedido, id_unidade_medida, classe, peso_kg,
  // altura_cm, largura_cm e comprimento_cm.
  // Dicas:
  // - NÃO coloque a coluna codigo: ela é gerada pelo banco (identity) e o
  //   PostgreSQL recusa valor nela.
  // - cubagem_m3 é calculada pelo banco: não entra no INSERT nem no UPDATE.
  // - Texto (descricao, classe) → textoSql(...); todo o resto é número → numeroSql(...).
  //   Categoria ou unidade de medida vazia vira null.
  // - Modelo de template (tabela fictícia "exemplo", só para mostrar a sintaxe):
  //   `insert into exemplo (campo) values (${textoSql(dados.nome)})`
  return "";
}

/**
 * Monta o comando que lista os produtos.
 * A tela chama esta função a cada clique em Consultar, passando o filtro digitado na linha
 * "Filtro" da consulta: um objeto { campo, operador, valor, valor2 } (todos textos) ou null
 * quando não há filtro. `campo` é o nome da coluna da grade; `operador` é "igual", "contem",
 * "iniciaCom", "maior", "menor" ou "entre" ("entre" usa valor e valor2); nos campos de chave
 * estrangeira (categoria, fornecedor, unidade, classe), `valor` é o código. Você pode usar o
 * filtro no WHERE do SELECT (valores pelos auxiliares textoSql e numeroSql, nunca concatenados
 * direto no SQL). Se ignorar o filtro, a tela ainda filtra as linhas que o SELECT devolver.
 * @param {{campo: string, operador: string, valor: string, valor2: string}|null} filtro
 *   Filtro da consulta, ou null para listar todos os produtos.
 * @returns {string} Texto do comando SQL de consulta.
 */
export function listarProduto(filtro) {
  // TODO: escreva o SELECT das colunas da tabela produto, na ordem da tabela, inclusive
  // cubagem_m3 (a coluna calculada pelo banco só aparece aqui, na consulta).
  // A grade da tela também mostra a coluna "estoque", que NÃO existe na tabela produto: traga
  // no SELECT uma coluna chamada estoque, calculada pelos movimentos do produto (entradas de
  // mercadoria, saídas de venda e devoluções ao fornecedor). Produto sem movimento tem estoque 0.
  // Dicas:
  // - Pense numa subconsulta por movimento, agrupada ou filtrada pelo produto (veja como os
  //   relatórios de estoque somam cada movimento) e use coalesce para não devolver null.
  // - Use o comando de consulta (SELECT) e não há valores a inserir aqui.
  // - Coloque um ORDER BY pela chave (codigo) para a lista sair ordenada.
  return "";
}

/**
 * Monta o comando que altera um produto já cadastrado.
 * @param {{codigo: number, descricao: string, preco: number, id_categoria: number,
 *   estoque_minimo: number, estoque_maximo: number, ponto_pedido: number,
 *   id_unidade_medida: number, classe: string, peso_kg: number, altura_cm: number,
 *   largura_cm: number, comprimento_cm: number}} dados Campos do produto.
 * @returns {string} Texto do comando SQL de alteração.
 */
export function atualizarProduto(dados) {
  // TODO: escreva o UPDATE da tabela produto, alterando todas as colunas que não são a chave:
  // descricao, preco, id_categoria, estoque_minimo, estoque_maximo, ponto_pedido,
  // id_unidade_medida, classe, peso_kg, altura_cm, largura_cm e comprimento_cm.
  // Dicas:
  // - Não esqueça do WHERE pela chave codigo: sem ele, todos os produtos mudam.
  // - cubagem_m3 é calculada pelo banco: não entra no INSERT nem no UPDATE.
  // - Use textoSql para descricao e classe; numeroSql para todo o resto, inclusive o codigo.
  // - Modelo de template (tabela fictícia "exemplo"):
  //   `update exemplo set campo = ${textoSql(dados.nome)} where id = ${numeroSql(dados.id)}`
  return "";
}

/**
 * Monta o comando que exclui um produto pelo código.
 * @param {number} codigo Código do produto a excluir.
 * @returns {string} Texto do comando SQL de exclusão.
 */
export function excluirProduto(codigo) {
  // TODO: escreva o DELETE da tabela produto.
  // Dicas:
  // - Use o WHERE pela chave codigo, senão apaga a tabela inteira.
  // - Use numeroSql(codigo) para o valor.
  return "";
}
