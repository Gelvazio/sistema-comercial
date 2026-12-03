// Conversão e formatação de números e datas das telas de lançamentos (Financeiro e Compras).

/**
 * Converte o texto de um valor em número (vazio ou inválido vira 0; aceita vírgula).
 * @param {string|number|null|undefined} texto Valor digitado.
 * @returns {number} Número.
 */
export function numero(texto) {
  const valor = Number(String(texto ?? "").replace(",", "."));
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
 * Formata a data do campo date (aaaa-mm-dd) como dd/mm/aaaa.
 * @param {string} data Data do campo.
 * @returns {string} Data formatada, ou vazio.
 */
export function dataBr(data) {
  return data ? String(data).split("-").reverse().join("/") : "";
}

/**
 * Formata uma média de notas com uma casa decimal.
 * @param {number} valor Média das notas.
 * @returns {string} Ex.: "4,5".
 */
export function mediaTexto(valor) {
  return valor.toLocaleString("pt-BR", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
}
