// Ponte entre o formulário das telas de lançamentos e a consulta: lê os dados do formulário
// (para o SQL de inserir e atualizar), preenche o formulário com a linha que veio do banco e
// monta as colunas e os filtros fixos a partir dos campos da página.
// Os nomes dos campos (name=) são os nomes das colunas da tabela: a linha do banco já chega
// com a chave certa para cada campo. Campos com data-coluna viram colunas da consulta.
import { dataBr, mediaTexto, numero, reais } from "./lancamentosFormato.js";

// Selects de opções fixas (ex.: Situação, Tipo) viram filtros fixos; os ligados ao banco
// (data-tabela) e as notas (data-nota) ficam só no filtro por campo.
const SELETOR_FILTRO_FIXO = "select[data-coluna]:not([data-tabela]):not([data-nota])";

/**
 * Tipo do campo para o filtro da consulta: date, number ou text.
 * @param {HTMLInputElement|HTMLSelectElement} campo Campo do formulário.
 * @returns {"date"|"number"|"text"} Tipo do filtro.
 */
function tipoDoCampo(campo) {
  if (campo.type === "date") return "date";
  if (campo.type === "number" || campo.hasAttribute("data-nota")) return "number";
  return "text";
}

/**
 * Lê os valores do formulário (tudo como texto, do jeito que foi digitado) para as funções de
 * SQL de inserir e atualizar. Na alteração, junta o id do registro.
 * @param {HTMLFormElement} formulario Formulário da tela.
 * @param {number|null} id Id do registro que está sendo alterado (nulo na inclusão).
 * @returns {Record<string, *>} Objeto { nomeDoCampo: valor } (e `id` na alteração).
 */
export function lerDados(formulario, id) {
  const dados = Object.fromEntries(new FormData(formulario));
  if (id !== null && id !== undefined) dados.id = id;
  return dados;
}

/**
 * Valor final do lançamento: valor + juros/multa − desconto.
 * @param {Record<string, *>} linha Linha vinda do banco.
 * @returns {number} Valor final.
 */
function valorFinal(linha) {
  return numero(linha.valor) + numero(linha.juros) - numero(linha.desconto);
}

/**
 * Média das notas de uma linha (avaliações de 1 a 5).
 * @param {Record<string, *>} linha Linha vinda do banco.
 * @param {string[]} camposNota Nomes dos campos marcados com data-nota.
 * @returns {number} Média, ou 0 sem notas.
 */
function mediaDasNotas(linha, camposNota) {
  if (camposNota.length === 0) return 0;
  const soma = camposNota.reduce((total, nome) => total + numero(linha[nome]), 0);
  return soma / camposNota.length;
}

/**
 * Acrescenta a cada linha do banco os valores calculados que o resumo e a consulta usam:
 * `valorFinal` (valor + juros − desconto) e `media` (média dos campos data-nota).
 * @param {HTMLFormElement} formulario Formulário da tela.
 * @param {Array<Record<string, *>>} linhas Linhas devolvidas pelo SELECT da tela.
 * @returns {Array<Record<string, *>>} Linhas completas.
 */
export function completarLinhas(formulario, linhas) {
  const camposNota = Array.from(formulario.querySelectorAll("[data-nota]"), (c) => c.name);
  return linhas.map((linha) => ({
    ...linha,
    valorFinal: valorFinal(linha),
    media: mediaDasNotas(linha, camposNota),
  }));
}

/**
 * Escolhe a opção do select; se ela não existe (ex.: o combobox do banco não carregou),
 * acrescenta a opção com o próprio valor para não perder o código na alteração.
 * @param {HTMLSelectElement} campo Select do formulário.
 * @param {string} valor Valor a escolher.
 * @returns {void}
 */
function escolherOpcao(campo, valor) {
  const existe = Array.from(campo.options).some((opcao) => opcao.value === valor);
  if (!existe && valor !== "") campo.append(new Option(valor, valor));
  campo.value = valor;
}

/**
 * Preenche o formulário com a linha do banco (alteração). Campo que a linha não traz fica
 * como está; valor nulo do banco deixa o campo vazio.
 * @param {HTMLFormElement} formulario Formulário da tela.
 * @param {Record<string, *>} registro Linha escolhida na consulta.
 * @returns {void}
 */
export function preencherFormulario(formulario, registro) {
  const campos = Array.from(formulario.elements).filter((campo) => campo.name);
  campos.forEach((campo) => {
    if (!(campo.name in registro)) return;
    const valor = String(registro[campo.name] ?? "");
    if (campo.tagName === "SELECT") escolherOpcao(campo, valor);
    else campo.value = valor;
  });
}

/**
 * Texto de uma opção do select pelo valor dela (ex.: a razão social do fornecedor no lugar
 * do código). Se a opção não existe, devolve o próprio valor.
 * @param {HTMLSelectElement} campo Select do formulário.
 * @param {*} valor Valor guardado no banco.
 * @returns {string} Texto da opção.
 */
function textoDaOpcao(campo, valor) {
  if (valor === null || valor === undefined) return "";
  const opcao = Array.from(campo.options).find((item) => item.value === String(valor));
  return opcao?.text ?? String(valor);
}

/**
 * Função que escreve o valor de um campo na célula da consulta: a data sai como dd/mm/aaaa,
 * o combobox ligado ao banco e o de nota (ex.: "5 – Ótimo") mostram o texto da opção e os
 * demais, o valor como veio.
 * @param {HTMLInputElement|HTMLSelectElement} campo Campo do formulário.
 * @returns {function(*): string} Formatador da coluna.
 */
function formatadorDoCampo(campo) {
  if (campo.type === "date") return (valor) => dataBr(valor);
  const mostraTexto = campo.dataset.tabela || campo.dataset.nota !== undefined;
  if (mostraTexto) return (valor) => textoDaOpcao(campo, valor);
  return (valor) => String(valor ?? "");
}

/**
 * Coluna da consulta para um campo com data-coluna.
 * @param {HTMLInputElement|HTMLSelectElement} campo Campo do formulário.
 * @returns {{ nome: string, rotulo: string, tipo: string, formatar: Function }} Coluna.
 */
function colunaDoCampo(campo) {
  return {
    nome: campo.name,
    rotulo: campo.dataset.coluna,
    tipo: tipoDoCampo(campo),
    formatar: formatadorDoCampo(campo),
  };
}

/**
 * Colunas da consulta: os campos com data-coluna, mais "Valor final" quando há o campo valor
 * e "Média" quando há campos de nota (data-nota).
 * @param {HTMLFormElement} formulario Formulário da tela.
 * @returns {Array<{ nome: string, rotulo: string, tipo: string, formatar: Function }>} Colunas.
 */
export function montarColunas(formulario) {
  const colunas = Array.from(formulario.querySelectorAll("[data-coluna]"), colunaDoCampo);
  if (formulario.elements.valor) {
    colunas.push({
      nome: "valorFinal",
      rotulo: "Valor final",
      tipo: "number",
      formatar: (valor) => reais(numero(valor)),
    });
  }
  if (formulario.querySelector("[data-nota]")) {
    colunas.push({
      nome: "media",
      rotulo: "Média",
      tipo: "number",
      formatar: (valor) => mediaTexto(numero(valor)),
    });
  }
  return colunas;
}

/**
 * Filtros fixos da consulta: um select por campo de opções fixas com data-coluna (ex.:
 * Situação, Tipo), com as opções da própria página. O valor é o texto da opção, que é o que
 * o banco guarda na coluna.
 * @param {HTMLFormElement} formulario Formulário da tela.
 * @returns {Array<{ nome: string, rotulo: string, opcoes: object[] }>} Filtros fixos.
 */
export function montarFiltrosFixos(formulario) {
  return Array.from(formulario.querySelectorAll(SELETOR_FILTRO_FIXO), (campo) => ({
    nome: campo.name,
    rotulo: campo.dataset.coluna,
    opcoes: Array.from(campo.options)
      .filter((opcao) => opcao.value !== "")
      .map((opcao) => ({ valor: opcao.text, texto: opcao.text })),
  }));
}
