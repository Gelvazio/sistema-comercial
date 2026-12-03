// Totais das telas de lançamentos (Financeiro e Compras sem itens), calculados sobre os
// registros VISÍVEIS da consulta (os que passaram pelos filtros).
// Cada registro é uma linha do banco (colunas com o nome dos campos da tela) mais `valorFinal`
// e `media`, calculados em lancamentosCampos.js.
// data-tipo="contas": em aberto, pago e vencido; "caixa": entradas, saídas e saldo;
// "lista": quantidade e média das notas.
import { mediaTexto, numero, reais } from "./lancamentosFormato.js";

const SITUACOES_QUITADAS = ["Paga", "Recebida"];
const SITUACAO_CANCELADA = "Cancelada";

/**
 * Escreve um texto no resumo, se o campo existir na página.
 * @param {string} id ID do elemento do resumo.
 * @param {string} texto Texto a mostrar.
 * @returns {void}
 */
function escreverResumo(id, texto) {
  const elemento = document.getElementById(id);
  if (elemento) elemento.textContent = texto;
}

/**
 * Resumo das contas: em aberto, quitado e vencido (aberto com vencimento antes de hoje).
 * Conta cancelada não entra em nenhum total.
 * @param {object[]} registros Registros visíveis na consulta.
 * @returns {void}
 */
function resumirContas(registros) {
  const hoje = new Date().toISOString().slice(0, 10);
  let aberto = 0;
  let quitado = 0;
  let vencido = 0;
  registros.forEach((registro) => {
    const { situacao, vencimento } = registro;
    const valor = numero(registro.valorFinal);
    if (situacao === SITUACAO_CANCELADA) return;
    if (SITUACOES_QUITADAS.includes(situacao)) {
      quitado += valor;
      return;
    }
    aberto += valor;
    if (vencimento && vencimento < hoje) vencido += valor;
  });
  escreverResumo("resumo-aberto", reais(aberto));
  escreverResumo("resumo-quitado", reais(quitado));
  escreverResumo("resumo-vencido", reais(vencido));
}

/**
 * Resumo do caixa: entradas, saídas e saldo (saldo inicial + entradas − saídas).
 * @param {object[]} registros Registros visíveis na consulta.
 * @returns {void}
 */
function resumirCaixa(registros) {
  let entradas = 0;
  let saidas = 0;
  registros.forEach((registro) => {
    const valor = numero(registro.valorFinal);
    if (registro.tipo === "Entrada") entradas += valor;
    else saidas += valor;
  });
  const inicial = numero(document.getElementById("saldo-inicial")?.value);
  escreverResumo("resumo-entradas", reais(entradas));
  escreverResumo("resumo-saidas", reais(saidas));
  escreverResumo("resumo-saldo", reais(inicial + entradas - saidas));
}

/**
 * Resumo da lista: quantidade de lançamentos e média das notas (campo media de cada registro).
 * @param {object[]} registros Registros visíveis na consulta.
 * @returns {void}
 */
function resumirLista(registros) {
  escreverResumo("resumo-quantidade", String(registros.length));
  const soma = registros.reduce((total, registro) => total + numero(registro.media), 0);
  escreverResumo("resumo-media", registros.length ? mediaTexto(soma / registros.length) : "—");
}

/**
 * Atualiza o resumo da página conforme o tipo da tela.
 * @param {string|undefined} tipo Tipo da tela (data-tipo do body): contas, caixa ou lista.
 * @param {object[]} registros Registros visíveis na consulta.
 * @returns {void}
 */
export function atualizarResumo(tipo, registros) {
  if (tipo === "caixa") resumirCaixa(registros);
  else if (tipo === "lista") resumirLista(registros);
  else resumirContas(registros);
}
