// Itens das telas de documento (Faturamento e Compras): linhas copiadas do <template>,
// subtotais, total e leitura/preenchimento dos valores dos campos da tela.
const SELETOR_CORPO_ITENS = "#itens tbody";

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
export function reais(valor) {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

/**
 * Recalcula o subtotal de cada item e o total da tela.
 * Campos com data-soma entram somando (frete) e com data-subtrai, subtraindo (desconto).
 * @returns {number} Total da tela (nunca negativo).
 */
export function recalcular() {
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
  const totalFinal = Math.max(total, 0);
  document.getElementById("total").textContent = reais(totalFinal);
  return totalFinal;
}

/**
 * Cria uma linha de item copiando o modelo (template) da página e a coloca na tabela.
 * Os combobox do modelo já vêm preenchidos por carregarComboboxDoBanco.
 * @returns {HTMLTableRowElement} Linha criada.
 */
function criarLinhaItem() {
  const modelo = document.getElementById("modelo-item");
  const linha = modelo.content.firstElementChild.cloneNode(true);
  linha.querySelector("[data-remover]").addEventListener("click", () => {
    linha.remove();
    recalcular();
  });
  document.querySelector(SELETOR_CORPO_ITENS).append(linha);
  return linha;
}

/**
 * Acrescenta uma linha de item vazia (botão "+ Adicionar item") e foca o primeiro campo.
 * @returns {void}
 */
export function adicionarItem() {
  criarLinhaItem().querySelector("input, select")?.focus();
  recalcular();
}

/**
 * Lista os campos com atributo name dentro de um elemento.
 * @param {ParentNode} raiz Formulário ou linha de item.
 * @returns {Array<HTMLInputElement|HTMLSelectElement>} Campos encontrados.
 */
export function listarControles(raiz) {
  return Array.from(raiz.querySelectorAll("[name]"));
}

/**
 * Lê o valor de cada campo.
 * @param {Array<HTMLInputElement|HTMLSelectElement>} controles Campos da tela.
 * @returns {Object<string, string>} Valores por nome do campo.
 */
export function lerValores(controles) {
  const valores = {};
  controles.forEach((controle) => { valores[controle.name] = controle.value; });
  return valores;
}

/**
 * Lê o texto da opção escolhida em cada select (vazio se nada foi escolhido).
 * @param {Array<HTMLInputElement|HTMLSelectElement>} controles Campos da tela.
 * @returns {Object<string, string>} Texto da opção por nome do select.
 */
export function lerTextos(controles) {
  const textos = {};
  controles.filter((controle) => controle.tagName === "SELECT").forEach((selecao) => {
    textos[selecao.name] = selecao.value ? selecao.selectedOptions[0]?.textContent ?? "" : "";
  });
  return textos;
}

/**
 * Escreve nos campos os valores guardados (só os nomes que existem em `valores`).
 * @param {Array<HTMLInputElement|HTMLSelectElement>} controles Campos da tela.
 * @param {Object<string, string>} valores Valores por nome do campo.
 * @returns {void}
 */
export function aplicarValores(controles, valores) {
  controles.forEach((controle) => {
    if (controle.name in valores) controle.value = valores[controle.name];
  });
}

/**
 * Lê as linhas de itens da tabela.
 * @returns {Array<Object<string, string>>} Valores de cada item, por nome do campo.
 */
export function lerItens() {
  const linhas = document.querySelectorAll(`${SELETOR_CORPO_ITENS} tr`);
  return Array.from(linhas, (linha) => lerValores(listarControles(linha)));
}

/**
 * Recria as linhas de itens a partir do modelo e preenche cada uma; recalcula o total.
 * Com `[{}]` deixa uma única linha vazia (valores padrão do modelo).
 * @param {Array<Object<string, string>>} itens Valores de cada item, por nome do campo.
 * @returns {void}
 */
export function preencherItens(itens) {
  document.querySelector(SELETOR_CORPO_ITENS).replaceChildren();
  itens.forEach((valores) => aplicarValores(listarControles(criarLinhaItem()), valores));
  recalcular();
}
