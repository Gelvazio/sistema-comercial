// Ponte entre o formulário das telas de lançamentos e a consulta: transforma o formulário em
// registro (e de volta) e monta as colunas e os filtros fixos a partir dos campos da página.
// Campos com data-coluna viram colunas da consulta (o rótulo é o texto do data-coluna).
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
 * Valor que o registro guarda no campo da coluna: no combobox, o texto da opção (ex.: a razão
 * social do fornecedor, e não o código); nos demais, o valor digitado (a data fica aaaa-mm-dd).
 * @param {HTMLInputElement|HTMLSelectElement} campo Campo do formulário.
 * @param {string} valor Valor digitado ou escolhido.
 * @returns {string} Texto que a consulta mostra e filtra.
 */
function textoDoCampo(campo, valor) {
  if (campo.tagName !== "SELECT") return valor;
  return valor === "" ? "" : (campo.selectedOptions[0]?.text ?? valor);
}

/**
 * Valor final do lançamento: valor + juros/multa − desconto.
 * @param {Record<string, string>} valores Valores dos campos do formulário.
 * @returns {number} Valor final.
 */
function valorFinal(valores) {
  return numero(valores.valor) + numero(valores.juros) - numero(valores.desconto);
}

/**
 * Média dos campos marcados com data-nota (avaliações de 1 a 5).
 * @param {HTMLFormElement} formulario Formulário da tela.
 * @returns {number} Média, ou 0 sem notas.
 */
function mediaNotas(formulario) {
  const notas = Array.from(formulario.querySelectorAll("[data-nota]"), (c) => numero(c.value));
  return notas.length ? notas.reduce((a, b) => a + b, 0) / notas.length : 0;
}

/**
 * Monta o registro do formulário: `valores` (o que o formulário tem, para reabrir na
 * alteração), um campo por coluna (texto mostrado), `valorFinal` e `media` (para o resumo).
 * @param {HTMLFormElement} formulario Formulário da tela.
 * @param {number|null} id Código do registro que está sendo alterado (nulo na inclusão).
 * @returns {object} Registro pronto para salvar.
 */
export function montarRegistro(formulario, id) {
  const valores = Object.fromEntries(new FormData(formulario));
  const registro = { valores, valorFinal: valorFinal(valores), media: mediaNotas(formulario) };
  formulario.querySelectorAll("[data-coluna]").forEach((campo) => {
    registro[campo.name] = textoDoCampo(campo, valores[campo.name] ?? "");
  });
  if (id !== null && id !== undefined) registro.id = id;
  return registro;
}

/**
 * Escolhe a opção do select; se ela não existe (ex.: o combobox do banco não carregou ou o
 * cadastro foi apagado), acrescenta a opção com o texto guardado para não perder o valor.
 * @param {HTMLSelectElement} campo Select do formulário.
 * @param {string} valor Valor a escolher.
 * @param {string} texto Texto guardado no registro para esse valor.
 * @returns {void}
 */
function escolherOpcao(campo, valor, texto) {
  const existe = Array.from(campo.options).some((opcao) => opcao.value === valor);
  if (!existe && valor !== "") campo.append(new Option(texto || valor, valor));
  campo.value = valor;
}

/**
 * Preenche o formulário com os valores de um registro (alteração).
 * @param {HTMLFormElement} formulario Formulário da tela.
 * @param {{ valores: Record<string, string> }} registro Registro a alterar.
 * @returns {void}
 */
export function preencherFormulario(formulario, registro) {
  Object.entries(registro.valores).forEach(([nome, valor]) => {
    const campo = formulario.elements[nome];
    if (!campo) return;
    if (campo.tagName === "SELECT") escolherOpcao(campo, valor, registro[nome]);
    else campo.value = valor;
  });
}

/**
 * Coluna da consulta para um campo com data-coluna; a data aparece como dd/mm/aaaa.
 * @param {HTMLInputElement|HTMLSelectElement} campo Campo do formulário.
 * @returns {{ nome: string, rotulo: string, tipo: string, formatar: Function }} Coluna.
 */
function colunaDoCampo(campo) {
  const ehData = campo.type === "date";
  return {
    nome: campo.name,
    rotulo: campo.dataset.coluna,
    tipo: tipoDoCampo(campo),
    formatar: ehData ? (valor) => dataBr(valor) : (valor) => String(valor ?? ""),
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
 * Situação, Tipo), com as opções da própria página. O valor é o texto da opção, que é o que o
 * registro guarda no campo.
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
