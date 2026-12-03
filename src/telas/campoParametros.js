// Editor do campo "parametros" do cadastro (tela Config > Parâmetros).
// Mostra uma lista editável: cada linha é um parâmetro com nome, tipo e valor, e o campo
// guarda tudo como array no formato:
//   [{ "nome": "...", "tipo": "fixo|sim_nao|lista", "valor": "texto" | 1 | 0 | ["a", "b"] }]
// - fixo: um valor de texto; sim_nao: chave ON/OFF (1 ou 0); lista: um valor por linha.
// A coluna do banco é jsonb; as funções de SQL da tela recebem `dados.dados` já como array.
import "../estilos/parametros.css";

/** Tipo de campo (em configCadastros) que usa este editor. */
export const TIPO_PARAMETROS = "parametros";

const TIPO_FIXO = "fixo";
const TIPO_SIM_NAO = "sim_nao";
const TIPO_LISTA = "lista";
const TIPOS = [
  { valor: TIPO_FIXO, rotulo: "Fixo (um valor de texto)" },
  { valor: TIPO_SIM_NAO, rotulo: "Sim / Não" },
  { valor: TIPO_LISTA, rotulo: "Lista de valores" },
];
const MAX_NOMES_NO_RESUMO = 3;
const CLASSE_LINHAS = "parametros__linhas";

/**
 * Cria um elemento com classe e texto (sempre textContent, nunca innerHTML).
 * @param {string} etiqueta Nome da tag HTML.
 * @param {string} classe Classe CSS.
 * @param {string} texto Texto do elemento.
 * @returns {HTMLElement} Elemento criado.
 */
function criarElemento(etiqueta, classe, texto = "") {
  const elemento = document.createElement(etiqueta);
  if (classe) elemento.className = classe;
  if (texto) elemento.textContent = texto;
  return elemento;
}

/**
 * Valor inicial de um parâmetro novo de cada tipo.
 * @param {string} tipo "fixo", "sim_nao" ou "lista".
 * @returns {string|number|string[]} Texto vazio, 0 ou lista vazia.
 */
function valorPadrao(tipo) {
  if (tipo === TIPO_SIM_NAO) return 0;
  if (tipo === TIPO_LISTA) return [];
  return "";
}

/**
 * Deixa um item vindo do banco com nome, tipo conhecido e valor.
 * @param {object} item Parâmetro como está gravado.
 * @returns {{nome: string, tipo: string, valor: *}} Parâmetro normalizado.
 */
function normalizarItem(item) {
  const tipo = TIPOS.some((opcao) => opcao.valor === item.tipo) ? item.tipo : TIPO_FIXO;
  return { nome: String(item.nome ?? ""), tipo, valor: item.valor ?? valorPadrao(tipo) };
}

/**
 * Converte o que o banco devolveu (array, texto JSON ou vazio) em lista de parâmetros.
 * @param {*} valor Conteúdo da coluna jsonb.
 * @returns {{nome: string, tipo: string, valor: *}[]} Lista de parâmetros (vazia se inválido).
 */
export function normalizarParametros(valor) {
  let lista = valor;
  if (typeof valor === "string") {
    try {
      lista = JSON.parse(valor);
    } catch {
      return [];
    }
  }
  if (!Array.isArray(lista)) return [];
  return lista.filter((item) => item && typeof item === "object").map(normalizarItem);
}

/**
 * Resumo da lista para a célula da listagem. Ex.: "3 parâmetros: Moeda, Fiado, Formas…".
 * @param {*} valor Conteúdo da coluna jsonb.
 * @returns {string} Quantidade de parâmetros e os primeiros nomes.
 */
export function resumoParametros(valor) {
  const lista = normalizarParametros(valor);
  if (lista.length === 0) return "Nenhum parâmetro";
  const nomes = lista.slice(0, MAX_NOMES_NO_RESUMO).map((item) => item.nome).join(", ");
  const reticencias = lista.length > MAX_NOMES_NO_RESUMO ? "…" : "";
  const quantidade = lista.length === 1 ? "1 parâmetro" : `${lista.length} parâmetros`;
  return `${quantidade}: ${nomes}${reticencias}`;
}

/**
 * Cria a chave ON/OFF do parâmetro sim/não (o estilo vem do input[type="checkbox"] global).
 * @param {*} valor 1 (ligado) ou 0 (desligado).
 * @returns {HTMLLabelElement} Rótulo com a chave e o texto que explica ON e OFF.
 */
function criarChave(valor) {
  const rotulo = criarElemento("label", "chave");
  const entrada = document.createElement("input");
  entrada.type = "checkbox";
  entrada.checked = Number(valor) === 1 || valor === true;
  rotulo.append(entrada, criarElemento("span", "", "Valor do parâmetro (ON = sim, OFF = não)"));
  return rotulo;
}

/**
 * Cria a área de texto da lista (um valor por linha).
 * @param {*} valor Lista de valores.
 * @returns {HTMLTextAreaElement} Área já preenchida.
 */
function criarAreaLista(valor) {
  const area = document.createElement("textarea");
  area.className = "parametros__entrada";
  area.rows = 3;
  area.placeholder = "Um valor por linha";
  area.value = (Array.isArray(valor) ? valor : [valor]).join("\n");
  return area;
}

/**
 * Cria o controle de valor do tipo escolhido.
 * @param {string} tipo "fixo", "sim_nao" ou "lista".
 * @param {*} valor Valor atual do parâmetro.
 * @returns {HTMLElement} Input de texto, chave ON/OFF ou área de texto.
 */
function criarEntradaValor(tipo, valor) {
  if (tipo === TIPO_SIM_NAO) return criarChave(valor);
  if (tipo === TIPO_LISTA) return criarAreaLista(valor);
  const entrada = document.createElement("input");
  entrada.type = "text";
  entrada.className = "parametros__entrada";
  entrada.placeholder = "Valor";
  entrada.value = String(valor ?? "");
  return entrada;
}

/**
 * Lê o valor digitado na caixa de valor de uma linha, no formato do tipo.
 * @param {string} tipo "fixo", "sim_nao" ou "lista".
 * @param {HTMLElement} caixa Elemento .parametros__valor da linha.
 * @returns {string|number|string[]} Texto, 1 ou 0, ou lista de textos (sem linhas vazias).
 */
function lerValor(tipo, caixa) {
  const controle = caixa.querySelector("input, textarea");
  if (tipo === TIPO_SIM_NAO) return controle.checked ? 1 : 0;
  if (tipo === TIPO_LISTA) {
    return controle.value.split(/\r?\n/).map((texto) => texto.trim()).filter(Boolean);
  }
  return controle.value.trim();
}

/**
 * Lê uma linha do editor.
 * @param {HTMLElement} linha Elemento .parametros__linha.
 * @returns {{nome: string, tipo: string, valor: *}} Parâmetro digitado.
 */
function lerLinha(linha) {
  const tipo = linha.querySelector(".parametros__tipo").value;
  return {
    nome: linha.querySelector(".parametros__nome").value.trim(),
    tipo,
    valor: lerValor(tipo, linha.querySelector(".parametros__valor")),
  };
}

/**
 * Cria o combobox do tipo do parâmetro.
 * @param {string} tipo Tipo selecionado.
 * @returns {HTMLSelectElement} Combobox com os três tipos.
 */
function criarSelecaoTipo(tipo) {
  const selecao = criarElemento("select", "parametros__tipo");
  selecao.setAttribute("aria-label", "Tipo do parâmetro");
  TIPOS.forEach((opcao) => selecao.append(new Option(opcao.rotulo, opcao.valor)));
  selecao.value = tipo;
  return selecao;
}

/**
 * Cria uma linha do editor: nome, tipo, botão Remover e o valor do tipo escolhido.
 * Trocar o tipo troca o controle de valor (texto, chave ON/OFF ou lista).
 * @param {{nome: string, tipo: string, valor: *}} item Parâmetro a mostrar.
 * @returns {HTMLElement} Linha pronta para entrar no editor.
 */
function criarLinha(item) {
  const linha = criarElemento("div", "parametros__linha");
  const nome = criarElemento("input", "parametros__nome");
  nome.type = "text";
  nome.required = true;
  nome.placeholder = "Nome do parâmetro";
  nome.setAttribute("aria-label", "Nome do parâmetro");
  nome.value = item.nome;
  const tipo = criarSelecaoTipo(item.tipo);
  const remover = criarElemento("button", "botao botao--perigo", "Remover");
  remover.type = "button";
  remover.addEventListener("click", () => linha.remove());
  const caixa = criarElemento("div", "parametros__valor");
  caixa.append(criarEntradaValor(item.tipo, item.valor));
  tipo.addEventListener("change", () => {
    caixa.replaceChildren(criarEntradaValor(tipo.value, valorPadrao(tipo.value)));
  });
  linha.append(nome, tipo, remover, caixa);
  return linha;
}

/**
 * Lista de linhas do editor a que o controle do campo pertence.
 * @param {HTMLInputElement} controle Entrada oculta (formulario.elements[nome do campo]).
 * @returns {HTMLElement} Elemento .parametros__linhas.
 */
function linhasDe(controle) {
  return controle.closest(".parametros").querySelector(`.${CLASSE_LINHAS}`);
}

/**
 * Cria o campo "parametros" do formulário: título, lista de linhas e o botão Adicionar.
 * Dentro vai uma entrada oculta com o nome do campo, para a tela achar o editor em
 * formulario.elements[nome] (os valores ficam nas linhas; lerParametros as lê).
 * @param {{nome: string, rotulo: string}} campo Campo da configuração.
 * @returns {HTMLElement} Bloco do editor.
 */
export function criarCampoParametros(campo) {
  const raiz = criarElemento("div", "parametros");
  raiz.setAttribute("role", "group");
  raiz.setAttribute("aria-label", campo.rotulo);
  const ancora = document.createElement("input");
  ancora.type = "hidden";
  ancora.name = campo.nome;
  const linhas = criarElemento("div", CLASSE_LINHAS);
  const vazio = criarElemento("p", "parametros__vazio", "Nenhum parâmetro cadastrado.");
  const adicionar = criarElemento("button", "botao parametros__adicionar", "Adicionar parâmetro");
  adicionar.type = "button";
  adicionar.addEventListener("click", () => {
    const linha = criarLinha(normalizarItem({ nome: "", tipo: TIPO_FIXO }));
    linhas.append(linha);
    linha.querySelector(".parametros__nome").focus();
  });
  raiz.append(criarElemento("span", "parametros__titulo", campo.rotulo), ancora);
  raiz.append(linhas, vazio, adicionar);
  return raiz;
}

/**
 * Coloca a lista do registro no editor (alteração), trocando as linhas que estiverem nele.
 * @param {HTMLInputElement} controle Entrada oculta do campo.
 * @param {*} valor Conteúdo da coluna jsonb (array ou texto JSON).
 * @returns {void}
 */
export function definirParametros(controle, valor) {
  const linhas = normalizarParametros(valor).map(criarLinha);
  linhasDe(controle).replaceChildren(...linhas);
}

/**
 * Lê o editor e devolve a lista de parâmetros (linhas sem nome são ignoradas).
 * @param {HTMLInputElement} controle Entrada oculta do campo.
 * @returns {{nome: string, tipo: string, valor: *}[]} Lista pronta para virar jsonb.
 */
export function lerParametros(controle) {
  const linhas = [...linhasDe(controle).querySelectorAll(".parametros__linha")];
  return linhas.map(lerLinha).filter((item) => item.nome !== "");
}
