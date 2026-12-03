// Telas em HTML com itens (Faturamento e as de Compras com itens), abertas dentro do
// painel. Aqui só a parte da tela: itens, subtotais e total. Ainda não grava no banco.
import "../tema.js";
import "../estilos/temas.css";
import "../estilos/app.css";
import { carregarComboboxDoBanco } from "./opcoesBanco.js";

const SELETOR_CORPO_ITENS = "#itens tbody";
// O aviso pode vir da página (<body data-aviso="...">); senão, o padrão do faturamento.
const AVISO_SEM_BANCO = document.body.dataset.aviso
  ?? "Tela em HTML: o salvamento no banco entra numa próxima atividade "
    + "(tabelas venda e item_venda).";

/**
 * Converte o texto de um campo em número (vazio ou inválido vira 0; aceita vírgula).
 * @param {HTMLInputElement|null} campo Campo da tela.
 * @returns {number} Valor do campo.
 */
function numero(campo) {
  const valor = Number(String(campo?.value ?? "").replace(",", "."));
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
 * Recalcula o subtotal de cada item e o total da tela.
 * Campos com data-soma entram somando (frete) e com data-subtrai, subtraindo (desconto).
 * @returns {void}
 */
function recalcular() {
  let produtos = 0;
  document.querySelectorAll(`${SELETOR_CORPO_ITENS} tr`).forEach((linha) => {
    const subtotal = numero(linha.querySelector("[name=quantidade]"))
      * numero(linha.querySelector("[name=preco]"));
    linha.querySelector("[data-subtotal]").textContent = reais(subtotal);
    produtos += subtotal;
  });
  let total = produtos;
  document.querySelectorAll("[data-soma]").forEach((campo) => { total += numero(campo); });
  document.querySelectorAll("[data-subtrai]").forEach((campo) => { total -= numero(campo); });
  const saidaProdutos = document.getElementById("total-produtos");
  if (saidaProdutos) saidaProdutos.textContent = reais(produtos);
  document.getElementById("total").textContent = reais(Math.max(total, 0));
}

/**
 * Acrescenta uma linha de item copiando o modelo (template) da página.
 * @returns {void}
 */
function adicionarItem() {
  const modelo = document.getElementById("modelo-item");
  const linha = modelo.content.firstElementChild.cloneNode(true);
  linha.querySelector("[data-remover]").addEventListener("click", () => {
    linha.remove();
    recalcular();
  });
  document.querySelector(SELETOR_CORPO_ITENS).append(linha);
  linha.querySelector("input")?.focus();
  recalcular();
}

/**
 * Mostra o aviso da tela (sucesso ou erro).
 * @param {string} texto Texto do aviso.
 * @returns {void}
 */
function avisar(texto) {
  const aviso = document.getElementById("aviso");
  aviso.textContent = texto;
  aviso.hidden = false;
}

/**
 * Liga os botões, o recálculo e o envio do formulário.
 * @returns {void}
 */
function iniciar() {
  const formulario = document.getElementById("formulario");
  document.getElementById("botao-adicionar").addEventListener("click", adicionarItem);
  formulario.addEventListener("input", recalcular);
  formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();
    avisar(AVISO_SEM_BANCO);
  });
  formulario.addEventListener("reset", () => {
    document.querySelector(SELETOR_CORPO_ITENS).replaceChildren();
    document.getElementById("aviso").hidden = true;
    requestAnimationFrame(() => {
      adicionarItem();
      recalcular();
    });
  });
  adicionarItem();
}

iniciar();
carregarComboboxDoBanco();
