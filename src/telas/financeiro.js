// Telas do Financeiro em HTML (contas a pagar, contas a receber e caixa), abertas dentro do
// painel. Os lançamentos ficam só na tela (memória da página): ainda não gravam no banco.
// <body data-tipo="contas"> soma em aberto, pago e vencido; data-tipo="caixa" calcula o saldo;
// data-tipo="lista" conta os lançamentos e tira a média dos campos com data-nota.
// Também serve às telas de Compras sem itens (tabela de preço e avaliação de fornecedor).
import "../tema.js";
import "../estilos/temas.css";
import "../estilos/app.css";
import { carregarComboboxDoBanco } from "./opcoesBanco.js";

const SITUACOES_QUITADAS = ["Paga", "Recebida"];
const SITUACAO_CANCELADA = "Cancelada";
const AVISO_SEM_BANCO = document.body.dataset.aviso
  ?? "Lançado só na tela: o salvamento no banco entra numa próxima atividade.";

/**
 * Converte o texto de um valor em número (vazio ou inválido vira 0; aceita vírgula).
 * @param {string} texto Valor digitado.
 * @returns {number} Número.
 */
function numero(texto) {
  const valor = Number(String(texto ?? "").replace(",", "."));
  return Number.isFinite(valor) ? valor : 0;
}

/**
 * Formata um valor em reais.
 * @param {number} valor Valor a formatar.
 * @returns {string} Ex.: "R$ 1.234,50".
 */
function reais(valor) {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

/**
 * Formata a data do campo date (aaaa-mm-dd) como dd/mm/aaaa.
 * @param {string} data Data do campo.
 * @returns {string} Data formatada, ou vazio.
 */
function dataBr(data) {
  return data ? data.split("-").reverse().join("/") : "";
}

/**
 * Valor final do lançamento: valor + juros/multa − desconto.
 * @param {FormData} dados Dados do formulário.
 * @returns {number} Valor final.
 */
function valorFinal(dados) {
  return numero(dados.get("valor")) + numero(dados.get("juros")) - numero(dados.get("desconto"));
}

/**
 * Monta a lista de lançamentos (linhas da tabela) já gravados nos atributos data-*.
 * @returns {HTMLTableRowElement[]} Linhas da tabela.
 */
function linhas() {
  return Array.from(document.querySelectorAll("#lancamentos tbody tr[data-valor]"));
}

/**
 * Escreve um valor no resumo, se o campo existir na página.
 * @param {string} id ID do elemento do resumo.
 * @param {number} valor Valor em reais.
 * @returns {void}
 */
function escreverResumo(id, valor) {
  const elemento = document.getElementById(id);
  if (elemento) elemento.textContent = reais(valor);
}

/**
 * Resumo das contas: em aberto, quitado e vencido (aberto com vencimento antes de hoje).
 * Conta cancelada não entra em nenhum total.
 * @returns {void}
 */
function resumirContas() {
  const hoje = new Date().toISOString().slice(0, 10);
  let aberto = 0;
  let quitado = 0;
  let vencido = 0;
  linhas().forEach((linha) => {
    const valor = numero(linha.dataset.valor);
    if (linha.dataset.situacao === SITUACAO_CANCELADA) return;
    if (SITUACOES_QUITADAS.includes(linha.dataset.situacao)) {
      quitado += valor;
      return;
    }
    aberto += valor;
    if (linha.dataset.vencimento && linha.dataset.vencimento < hoje) vencido += valor;
  });
  escreverResumo("resumo-aberto", aberto);
  escreverResumo("resumo-quitado", quitado);
  escreverResumo("resumo-vencido", vencido);
}

/**
 * Resumo do caixa: entradas, saídas e saldo (saldo inicial + entradas − saídas).
 * @returns {void}
 */
function resumirCaixa() {
  let entradas = 0;
  let saidas = 0;
  linhas().forEach((linha) => {
    if (linha.dataset.tipo === "Entrada") entradas += numero(linha.dataset.valor);
    else saidas += numero(linha.dataset.valor);
  });
  const inicial = numero(document.getElementById("saldo-inicial")?.value);
  escreverResumo("resumo-entradas", entradas);
  escreverResumo("resumo-saidas", saidas);
  escreverResumo("resumo-saldo", inicial + entradas - saidas);
}

/**
 * Resumo da lista: quantidade de lançamentos e média das notas (data-media de cada linha).
 * @returns {void}
 */
function resumirLista() {
  const todas = linhas();
  const quantidade = document.getElementById("resumo-quantidade");
  if (quantidade) quantidade.textContent = String(todas.length);
  const media = document.getElementById("resumo-media");
  if (!media) return;
  const soma = todas.reduce((total, linha) => total + numero(linha.dataset.media), 0);
  media.textContent = todas.length ? (soma / todas.length).toFixed(1) : "—";
}

/**
 * Atualiza o resumo da página e a linha "nenhum lançamento".
 * @returns {void}
 */
function atualizarResumo() {
  document.getElementById("sem-lancamentos").hidden = linhas().length > 0;
  const tipo = document.body.dataset.tipo;
  if (tipo === "caixa") resumirCaixa();
  else if (tipo === "lista") resumirLista();
  else resumirContas();
}

/**
 * Diz se a tela tem o campo "valor" (só então existe a coluna "Valor final").
 * @param {HTMLFormElement} formulario Formulário da tela.
 * @returns {boolean} true quando há o campo valor.
 */
function temValor(formulario) {
  return Boolean(formulario.elements.valor);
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
 * Texto que vai para a tabela: data em dd/mm/aaaa e, no combobox, o texto da opção
 * (ex.: a razão social do fornecedor, e não o código).
 * @param {HTMLInputElement|HTMLSelectElement} campo Campo do formulário.
 * @param {string} valor Valor digitado ou escolhido.
 * @returns {string} Texto da célula.
 */
function textoDoCampo(campo, valor) {
  if (campo.type === "date") return dataBr(valor);
  if (campo.tagName === "SELECT") return campo.selectedOptions[0]?.text ?? valor;
  return valor;
}

/**
 * Cria a linha da tabela com as colunas marcadas no formulário (data-coluna).
 * @param {HTMLFormElement} formulario Formulário da tela.
 * @param {FormData} dados Dados digitados.
 * @returns {HTMLTableRowElement} Linha pronta, com botão de remover.
 */
function criarLinha(formulario, dados) {
  const linha = document.createElement("tr");
  formulario.querySelectorAll("[data-coluna]").forEach((campo) => {
    const celula = document.createElement("td");
    celula.textContent = textoDoCampo(campo, dados.get(campo.name) ?? "");
    linha.append(celula);
  });
  if (temValor(formulario)) {
    const total = document.createElement("td");
    total.textContent = reais(valorFinal(dados));
    linha.append(total);
  }
  const remover = document.createElement("button");
  remover.type = "button";
  remover.className = "botao botao--perigo";
  remover.textContent = "✕";
  remover.setAttribute("aria-label", "Remover lançamento");
  remover.addEventListener("click", () => { linha.remove(); atualizarResumo(); });
  const acoes = document.createElement("td");
  acoes.append(remover);
  linha.append(acoes);
  return linha;
}

/**
 * Lança o formulário na tabela e guarda nos data-* o que o resumo usa.
 * @param {HTMLFormElement} formulario Formulário da tela.
 * @returns {void}
 */
function lancar(formulario) {
  if (!formulario.reportValidity()) return;
  const dados = new FormData(formulario);
  const linha = criarLinha(formulario, dados);
  linha.dataset.valor = String(valorFinal(dados));
  linha.dataset.situacao = dados.get("situacao") ?? "";
  linha.dataset.vencimento = dados.get("vencimento") ?? "";
  linha.dataset.tipo = dados.get("tipo") ?? "";
  linha.dataset.media = String(mediaNotas(formulario));
  document.querySelector("#lancamentos tbody").append(linha);
  const aviso = document.getElementById("aviso");
  aviso.textContent = AVISO_SEM_BANCO;
  aviso.hidden = false;
  formulario.reset();
  atualizarResumo();
}

/**
 * Monta o cabeçalho da tabela com os rótulos dos campos marcados com data-coluna.
 * @param {HTMLFormElement} formulario Formulário da tela.
 * @returns {void}
 */
function montarCabecalho(formulario) {
  const cabecalho = document.querySelector("#lancamentos thead tr");
  formulario.querySelectorAll("[data-coluna]").forEach((campo) => {
    const titulo = document.createElement("th");
    titulo.textContent = campo.dataset.coluna;
    cabecalho.append(titulo);
  });
  const extras = temValor(formulario) ? ["Valor final", ""] : [""];
  extras.forEach((texto) => {
    const titulo = document.createElement("th");
    titulo.textContent = texto;
    cabecalho.append(titulo);
  });
}

/**
 * Liga o formulário, o saldo inicial (caixa) e o resumo.
 * @returns {void}
 */
function iniciar() {
  const formulario = document.getElementById("formulario");
  montarCabecalho(formulario);
  formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();
    lancar(formulario);
  });
  document.getElementById("saldo-inicial")?.addEventListener("input", atualizarResumo);
  atualizarResumo();
}

iniciar();
carregarComboboxDoBanco();
