// Registro das telas de documento: lê e preenche o formulário (cabeçalho + itens + total) e
// monta as colunas e o filtro fixo da consulta a partir dos campos de .campos-cabecalho.
import {
  aplicarValores,
  lerItens,
  lerValores,
  listarControles,
  preencherItens,
  recalcular,
  reais,
} from "./documentoItens.js";

/** Campos do cabeçalho que não viram coluna da consulta (o Número é a coluna id). */
const NOMES_FORA_DA_CONSULTA = ["numero", "observacao"];
const TIPOS_DA_CONSULTA = { date: "date", number: "number" };
const ROTULO_SITUACAO = "Situação";

/**
 * Formata a data do campo date (aaaa-mm-dd) como dd/mm/aaaa.
 * @param {string} data Data do campo.
 * @returns {string} Data formatada, ou vazio.
 */
function dataBr(data) {
  return data ? String(data).split("-").reverse().join("/") : "";
}

/**
 * Campos do formulário que não são itens: o cabeçalho e os totais (frete, desconto).
 * O Número (readonly) fica de fora: ele mostra o id do registro.
 * @param {HTMLFormElement} formulario Formulário da tela.
 * @returns {Array<HTMLInputElement|HTMLSelectElement>} Campos do cabeçalho.
 */
function controlesDoCabecalho(formulario) {
  return listarControles(formulario)
    .filter((controle) => !controle.closest("#itens") && controle.name !== "numero");
}

/**
 * Lê o formulário inteiro num registro (sem o id): cabeçalho, itens e total. O texto dos
 * campos vai como foi digitado; os selects ligados ao banco entram com o código escolhido.
 * @param {HTMLFormElement} formulario Formulário da tela.
 * @returns {{ campos: Object, itens: Object[], total: number }} Registro.
 */
export function lerRegistro(formulario) {
  return {
    campos: lerValores(controlesDoCabecalho(formulario)),
    itens: lerItens(),
    total: recalcular(),
  };
}

/**
 * Preenche o formulário com um registro vindo do banco: cabeçalho, itens (linhas recriadas
 * do modelo; sem itens, uma linha vazia) e o campo Número com o id. Chamar depois dos combobox
 * do banco terem carregado.
 * @param {HTMLFormElement} formulario Formulário da tela.
 * @param {{ id: number, campos: Object, itens: Object[] }} registro Registro do banco.
 * @returns {void}
 */
export function preencherFormulario(formulario, registro) {
  aplicarValores(controlesDoCabecalho(formulario), registro.campos);
  preencherItens(registro.itens.length > 0 ? registro.itens : [{}]);
  const campoNumero = formulario.querySelector("[name=numero]");
  if (campoNumero) campoNumero.value = registro.id;
}

/**
 * Texto da opção que tem o código dado num combobox (ex.: o nome do cliente de id_cliente).
 * @param {HTMLSelectElement} selecao Combobox ligado ao banco (já carregado).
 * @param {*} valor Código guardado no registro.
 * @returns {string} Texto da opção; o próprio código se a opção não existir; vazio se nulo.
 */
function textoDaOpcao(selecao, valor) {
  if (valor === null || valor === undefined || valor === "") return "";
  const codigo = String(valor);
  const opcao = Array.from(selecao.options).find((item) => item.value === codigo);
  return opcao?.textContent ?? codigo;
}

/**
 * Lista os campos do cabeçalho que aparecem na consulta, com o rótulo de cada um.
 * @param {HTMLFormElement} formulario Formulário da tela.
 * @returns {Array<{ controle: HTMLElement, rotulo: string }>} Campos e rótulos.
 */
function camposDaConsulta(formulario) {
  const rotulos = formulario.querySelectorAll(".campos-cabecalho .campo");
  return Array.from(rotulos, (rotulo) => ({
    controle: rotulo.querySelector("input, select"),
    rotulo: rotulo.querySelector("span")?.textContent.trim() ?? "",
  })).filter(({ controle }) => controle && !NOMES_FORA_DA_CONSULTA.includes(controle.name));
}

/**
 * Monta a coluna da consulta de um campo do cabeçalho: data aparece como dd/mm/aaaa e combobox
 * ligado ao banco (data-tabela) mostra o texto da opção no lugar do código.
 * @param {{ controle: HTMLElement, rotulo: string }} campo Campo e rótulo.
 * @returns {{ nome: string, rotulo: string, tipo: string, formatar?: Function }} Coluna.
 */
function criarColuna({ controle, rotulo }) {
  const tipo = TIPOS_DA_CONSULTA[controle.type] ?? "text";
  const coluna = { nome: controle.name, rotulo, tipo };
  if (tipo === "date") coluna.formatar = (valor) => dataBr(valor);
  if (controle.dataset.tabela) coluna.formatar = (valor) => textoDaOpcao(controle, valor);
  return coluna;
}

/**
 * Formata o total da coluna Total em reais.
 * @param {number|string} valor Total do registro.
 * @returns {string} Ex.: "R$ 1.234,50".
 */
function formatarTotal(valor) {
  return reais(Number(valor) || 0);
}

/**
 * Colunas da consulta: Número (id), os campos do cabeçalho (sem Observação) e Total.
 * @param {HTMLFormElement} formulario Formulário da tela.
 * @returns {Array<{ nome: string, rotulo: string, tipo: string, formatar?: Function }>} Colunas.
 */
export function montarColunas(formulario) {
  return [
    { nome: "id", rotulo: "Número", tipo: "number" },
    ...camposDaConsulta(formulario).map(criarColuna),
    { nome: "total", rotulo: "Total", tipo: "number", formatar: formatarTotal },
  ];
}

/**
 * Filtro fixo da consulta: o select "Situação" da página (com as opções dela), se houver.
 * O valor da opção é o texto, porque a linha da consulta guarda o texto escolhido.
 * @param {HTMLFormElement} formulario Formulário da tela.
 * @returns {Array<{ nome: string, rotulo: string, opcoes: Object[] }>} Filtros fixos.
 */
export function montarFiltrosFixos(formulario) {
  const campo = camposDaConsulta(formulario).find(({ controle, rotulo }) => (
    rotulo === ROTULO_SITUACAO && controle.tagName === "SELECT"
  ));
  if (!campo) return [];
  const opcoes = Array.from(campo.controle.options)
    .filter((opcao) => opcao.value !== "")
    .map((opcao) => ({ valor: opcao.textContent, texto: opcao.textContent }));
  return [{ nome: campo.controle.name, rotulo: ROTULO_SITUACAO, opcoes }];
}
