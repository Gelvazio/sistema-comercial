// Filtro de consulta reaproveitável: barra de filtros (fixos + "Filtro: campo operador valor"),
// aplicação do filtro em linhas já carregadas e o SQL equivalente (só para mostrar na tela).

/** Operadores do filtro, na ordem em que aparecem; `valores` = campos de valor que usa. */
export const OPERADORES = [
  { valor: "menorIgual", texto: "Menor ou Igual", valores: 1 },
  { valor: "menor", texto: "Menor que", valores: 1 },
  { valor: "igual", texto: "Igual", valores: 1 },
  { valor: "diferente", texto: "Diferente de", valores: 1 },
  { valor: "maior", texto: "Maior que", valores: 1 },
  { valor: "maiorIgual", texto: "Maior ou Igual", valores: 1 },
  { valor: "contido", texto: "Contido em", valores: 1 },
  { valor: "naoContido", texto: "Não Contido em", valores: 1 },
  { valor: "iniciaCom", texto: "Inicia com", valores: 1 },
  { valor: "naoIniciaCom", texto: "Não Inicia com", valores: 1 },
  { valor: "terminaCom", texto: "Termina com", valores: 1 },
  { valor: "entre", texto: "Entre", valores: 2 },
  { valor: "preenchido", texto: "Preenchido", valores: 0 },
];

const OPERADOR_PADRAO = "igual";
const OPERADORES_LISTA = ["contido", "naoContido"];
const OPERADORES_SO_TEXTO = ["iniciaCom", "naoIniciaCom", "terminaCom"];
const OPERADORES_ACEITAM_VAZIO = ["diferente", "naoContido"];
const TIPO_ENTRADA = { text: "text", number: "number", date: "date" };

/* ---------- Conversão de valores ---------- */

/**
 * Texto sem acentos, em minúsculas e sem espaços nas pontas (para comparar texto).
 * @param {*} valor Valor qualquer.
 * @returns {string} Texto normalizado.
 */
function normalizarTexto(valor) {
  return String(valor ?? "")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .trim();
}

/**
 * Lê um número, aceitando "12.5" e "1.234,56". Vazio ou inválido vira null.
 * @param {*} valor Valor qualquer.
 * @returns {number|null} Número lido.
 */
function lerNumero(valor) {
  let texto = String(valor ?? "").trim();
  if (texto.includes(",")) texto = texto.replace(/\./g, "").replace(",", ".");
  if (texto === "") return null;
  const numero = Number(texto);
  return Number.isFinite(numero) ? numero : null;
}

/**
 * Lê uma data ("aaaa-mm-dd..." ou "dd/mm/aaaa") como o dia em milissegundos (UTC).
 * @param {*} valor Texto ou Date.
 * @returns {number|null} Dia lido, ou null se não for data.
 */
function lerData(valor) {
  const texto = valor instanceof Date ? valor.toISOString() : String(valor ?? "").trim();
  const iso = texto.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (iso) return Date.UTC(Number(iso[1]), Number(iso[2]) - 1, Number(iso[3]));
  const br = texto.match(/^(\d{2})\/(\d{2})\/(\d{4})/);
  if (br) return Date.UTC(Number(br[3]), Number(br[2]) - 1, Number(br[1]));
  return null;
}

/**
 * Converte o valor para comparar conforme o tipo do campo.
 * @param {*} valor Valor da célula ou digitado.
 * @param {string} tipo "text", "number" ou "date".
 * @returns {string|number|null} Valor comparável (null = não é número/data válidos).
 */
function converter(valor, tipo) {
  if (tipo === "number") return lerNumero(valor);
  if (tipo === "date") return lerData(valor);
  return normalizarTexto(valor);
}

/**
 * Diz se a célula tem conteúdo.
 * @param {*} valor Valor da célula.
 * @returns {boolean} true se não for nulo nem texto vazio.
 */
function estaPreenchido(valor) {
  return valor !== null && valor !== undefined && String(valor).trim() !== "";
}

/* ---------- Preparo do filtro ---------- */

/**
 * Lê os textos de valor digitados conforme o operador. Lista: itens separados por ";".
 * Se faltar algum valor obrigatório, devolve lista vazia.
 * @param {{ valores: number, valor: string }} operador Operador escolhido.
 * @param {object} filtro Filtro ({ valor, valor2 }).
 * @returns {string[]} Textos de valor.
 */
function lerTextos(operador, filtro) {
  if (operador.valores === 0) return [];
  if (OPERADORES_LISTA.includes(operador.valor)) {
    return String(filtro.valor ?? "").split(";").map((item) => item.trim()).filter(Boolean);
  }
  const textos = [filtro.valor, filtro.valor2]
    .slice(0, operador.valores)
    .map((valor) => String(valor ?? "").trim());
  return textos.every(Boolean) ? textos : [];
}

/**
 * Prepara o filtro: acha o operador, converte os valores e descarta o que não filtra
 * (sem campo, operador desconhecido, valor vazio ou número/data inválidos).
 * @param {object|null} filtro Filtro ({ campo, operador, valor, valor2, tipo }).
 * @returns {object|null} { campo, chave, tipo, textos, convertidos } ou null.
 */
function prepararFiltro(filtro) {
  if (!filtro || !filtro.campo) return null;
  const operador = OPERADORES.find((item) => item.valor === filtro.operador);
  if (!operador) return null;
  const tipo = OPERADORES_SO_TEXTO.includes(operador.valor) ? "text" : (filtro.tipo ?? "text");
  const textos = lerTextos(operador, filtro);
  if (operador.valores > 0 && textos.length === 0) return null;
  const convertidos = textos.map((texto) => converter(texto, tipo));
  if (convertidos.some((valor) => valor === null)) return null;
  return { campo: filtro.campo, chave: operador.valor, tipo, textos, convertidos };
}

/* ---------- Aplicação do filtro ---------- */

const COMPARACOES = {
  menorIgual: (celula, valores) => celula <= valores[0],
  menor: (celula, valores) => celula < valores[0],
  igual: (celula, valores) => celula === valores[0],
  diferente: (celula, valores) => celula !== valores[0],
  maior: (celula, valores) => celula > valores[0],
  maiorIgual: (celula, valores) => celula >= valores[0],
  contido: (celula, valores) => valores.includes(celula),
  naoContido: (celula, valores) => !valores.includes(celula),
  iniciaCom: (celula, valores) => celula.startsWith(valores[0]),
  naoIniciaCom: (celula, valores) => !celula.startsWith(valores[0]),
  terminaCom: (celula, valores) => celula.endsWith(valores[0]),
  entre: (celula, valores) => celula >= valores[0] && celula <= valores[1],
};

/**
 * Cria a função que diz se o valor de uma célula passa no filtro.
 * @param {object} preparado Filtro preparado.
 * @returns {function(*): boolean} Teste da célula.
 */
function criarTeste(preparado) {
  const { chave, tipo, convertidos } = preparado;
  if (chave === "preenchido") return estaPreenchido;
  return (valorCelula) => {
    const celula = converter(valorCelula, tipo);
    if (celula === null) return OPERADORES_ACEITAM_VAZIO.includes(chave);
    return COMPARACOES[chave](celula, convertidos);
  };
}

/**
 * Filtra as linhas pelo campo, operador e valor(es). Texto compara sem maiúsculas e sem
 * acentos; número e data comparam como número e data.
 * @param {object[]} linhas Linhas carregadas.
 * @param {object|null} filtro { campo, operador, valor, valor2, tipo }.
 * @returns {object[]} Linhas que passam no filtro (todas, se o filtro não filtra).
 */
export function aplicarFiltro(linhas, filtro) {
  const preparado = prepararFiltro(filtro);
  if (!preparado) return linhas;
  const passa = criarTeste(preparado);
  return linhas.filter((linha) => passa(linha[preparado.campo]));
}

/* ---------- SQL de exibição ---------- */

/**
 * Coloca o texto entre aspas simples, dobrando as aspas do meio.
 * @param {string} texto Texto qualquer.
 * @returns {string} Literal SQL.
 */
function aspas(texto) {
  return `'${String(texto).replace(/'/g, "''")}'`;
}

const MODELOS_SQL = {
  menorIgual: ({ coluna, valores }) => `${coluna} <= ${valores[0]}`,
  menor: ({ coluna, valores }) => `${coluna} < ${valores[0]}`,
  igual: ({ coluna, valores, texto }) => `${coluna} ${texto ? "ilike" : "="} ${valores[0]}`,
  diferente: ({ coluna, valores, texto }) =>
    `${coluna} ${texto ? "not ilike" : "<>"} ${valores[0]}`,
  maior: ({ coluna, valores }) => `${coluna} > ${valores[0]}`,
  maiorIgual: ({ coluna, valores }) => `${coluna} >= ${valores[0]}`,
  contido: ({ coluna, valores }) => `${coluna} in (${valores.join(", ")})`,
  naoContido: ({ coluna, valores }) => `${coluna} not in (${valores.join(", ")})`,
  iniciaCom: ({ coluna, textos }) => `${coluna} ilike ${aspas(`${textos[0]}%`)}`,
  naoIniciaCom: ({ coluna, textos }) => `${coluna} not ilike ${aspas(`${textos[0]}%`)}`,
  terminaCom: ({ coluna, textos }) => `${coluna} ilike ${aspas(`%${textos[0]}`)}`,
  entre: ({ coluna, valores }) => `${coluna} between ${valores[0]} and ${valores[1]}`,
  preenchido: ({ coluna, texto }) =>
    texto ? `${coluna} is not null and ${coluna} <> ''` : `${coluna} is not null`,
};

/**
 * Monta o texto SQL do filtro (só para mostrar; a consulta roda no navegador).
 * @param {object|null} filtro { campo, operador, valor, valor2, tipo }.
 * @returns {string} Ex.: "where descricao ilike 'cam%'"; "" se o filtro não filtra.
 */
export function montarWhere(filtro) {
  const preparado = prepararFiltro(filtro);
  if (!preparado) return "";
  const { chave, tipo, textos, convertidos } = preparado;
  const valores = tipo === "number" ? convertidos.map(String) : textos.map(aspas);
  const coluna = String(preparado.campo).replace(/[^\w.]/g, "");
  const condicao = MODELOS_SQL[chave]({ coluna, valores, textos, texto: tipo === "text" });
  return `where ${condicao}`;
}

/* ---------- Barra de filtro ---------- */

/**
 * Cria um elemento com classe e texto.
 * @param {string} etiqueta Nome da tag HTML.
 * @param {string} classe Classe CSS.
 * @param {string} texto Texto (textContent).
 * @returns {HTMLElement} Elemento criado.
 */
function criarElemento(etiqueta, classe, texto = "") {
  const elemento = document.createElement(etiqueta);
  elemento.className = classe;
  if (texto) elemento.textContent = texto;
  return elemento;
}

/**
 * Cria um <select> com as opções dadas.
 * @param {string} classe Classe CSS.
 * @param {{ valor: string, texto: string }[]} opcoes Opções (valor e texto).
 * @returns {HTMLSelectElement} Select pronto.
 */
function criarSelect(classe, opcoes) {
  const selecao = criarElemento("select", classe);
  opcoes.forEach(({ valor, texto }) => selecao.append(new Option(texto, valor)));
  return selecao;
}

/**
 * Cria a linha dos filtros fixos: rótulo à esquerda de cada select "Todos".
 * @param {object[]} filtrosFixos [{ nome, rotulo, opcoes: [{ valor, texto }] }].
 * @returns {{ elemento: HTMLElement, ler: function(): object }} Linha e leitura { nome: valor }.
 */
function criarFiltrosFixos(filtrosFixos) {
  const elemento = criarElemento("div", "filtro__fixos");
  const selecoes = filtrosFixos.map((fixo) => {
    const selecao = criarSelect("filtro__fixo-select", [
      { valor: "", texto: "Todos" },
      ...fixo.opcoes,
    ]);
    const rotulo = criarElemento("label", "filtro__fixo");
    rotulo.append(criarElemento("span", "filtro__fixo-rotulo", `${fixo.rotulo}:`), selecao);
    elemento.append(rotulo);
    return { nome: fixo.nome, selecao };
  });
  const ler = () => Object.fromEntries(selecoes.map((item) => [item.nome, item.selecao.value]));
  return { elemento, ler };
}

/**
 * Tipo do <input> de valor: lista e "inicia/termina com" pedem texto livre.
 * @param {string} tipo Tipo do campo ("text", "number" ou "date").
 * @param {string} operador Operador escolhido.
 * @returns {string} Tipo do input.
 */
function tipoDaEntrada(tipo, operador) {
  const textoLivre = OPERADORES_LISTA.includes(operador) || OPERADORES_SO_TEXTO.includes(operador);
  return textoLivre ? "text" : (TIPO_ENTRADA[tipo] ?? "text");
}

/**
 * Cria um <input> de valor do filtro.
 * @param {string} classe Classe CSS extra.
 * @param {string} rotulo Texto para leitores de tela.
 * @returns {HTMLInputElement} Input.
 */
function criarEntrada(classe, rotulo) {
  const entrada = criarElemento("input", `filtro__valor ${classe}`);
  entrada.setAttribute("aria-label", rotulo);
  entrada.autocomplete = "off";
  return entrada;
}

/**
 * Cria a linha "Filtro: [campo] [operador] [valor] [valor 2] [Consultar]" e liga os eventos
 * (tipo do input muda com o campo; 2º valor só no "Entre"; nenhum no "Preenchido").
 * @param {object[]} campos [{ nome, rotulo, tipo }].
 * @param {function(): void} aoConsultar Chamado ao clicar Consultar ou dar Enter no valor.
 * @returns {{ elemento: HTMLElement, ler: function(): object|null }} Linha e leitura do filtro.
 */
function criarLinhaFiltro(campos, aoConsultar) {
  const elemento = criarElemento("div", "filtro__linha");
  const seletorCampo = criarSelect(
    "filtro__campo",
    campos.map((campo) => ({ valor: campo.nome, texto: campo.rotulo })),
  );
  const seletorOperador = criarSelect(
    "filtro__operador",
    OPERADORES.map(({ valor, texto }) => ({ valor, texto })),
  );
  seletorOperador.value = OPERADOR_PADRAO;
  const entrada = criarEntrada("filtro__valor1", "Valor do filtro");
  const entrada2 = criarEntrada("filtro__valor2", "Segundo valor do filtro");
  const botao = criarElemento("button", "filtro__consultar", "🔍 Consultar");
  botao.type = "button";
  elemento.append(
    criarElemento("span", "filtro__rotulo", "Filtro:"),
    seletorCampo, seletorOperador, entrada, entrada2, botao,
  );
  const tipoCampo = () => campos.find((campo) => campo.nome === seletorCampo.value)?.tipo ?? "text";
  const atualizar = () => atualizarEntradas({
    tipo: tipoCampo(), operador: seletorOperador.value, entradas: [entrada, entrada2],
  });
  seletorCampo.addEventListener("change", () => {
    entrada.value = "";
    entrada2.value = "";
    atualizar();
  });
  seletorOperador.addEventListener("change", atualizar);
  [entrada, entrada2].forEach((item) => item.addEventListener("keydown", (evento) => {
    if (evento.key === "Enter") aoConsultar();
  }));
  botao.addEventListener("click", aoConsultar);
  atualizar();
  const ler = () => ({
    campo: seletorCampo.value,
    operador: seletorOperador.value,
    valor: entrada.value,
    valor2: entrada2.value,
    tipo: tipoCampo(),
  });
  return { elemento, ler };
}

/**
 * Ajusta os inputs de valor ao tipo do campo e ao operador: tipo do input, 2º valor só no
 * "Entre", nenhum no "Preenchido" e dica da lista separada por ";".
 * @param {{ tipo: string, operador: string, entradas: HTMLInputElement[] }} estado Situação.
 * @returns {void}
 */
function atualizarEntradas({ tipo, operador, entradas }) {
  const usados = OPERADORES.find((item) => item.valor === operador)?.valores ?? 1;
  const dica = OPERADORES_LISTA.includes(operador) ? "valor1;valor2" : "";
  entradas.forEach((entrada, indice) => {
    entrada.type = tipoDaEntrada(tipo, operador);
    entrada.placeholder = dica;
    if (tipo === "number") entrada.step = "any";
    entrada.hidden = indice >= usados;
  });
}

/**
 * Cria a barra de filtro: filtros fixos (rótulo + select "Todos") e a linha
 * "Filtro: campo operador valor Consultar".
 * @param {{ campos: object[], filtrosFixos?: object[], aoConsultar: function }} opcoes
 *   campos = [{ nome, rotulo, tipo }]; filtrosFixos = [{ nome, rotulo, opcoes }];
 *   aoConsultar({ filtro, fixos }) roda ao clicar Consultar ou dar Enter no valor.
 * @returns {HTMLElement} Barra de filtro.
 */
export function criarBarraFiltro({ campos, filtrosFixos = [], aoConsultar }) {
  const barra = criarElemento("div", "filtro");
  const fixos = criarFiltrosFixos(filtrosFixos);
  const consultar = () => aoConsultar({ filtro: linha?.ler() ?? null, fixos: fixos.ler() });
  const linha = campos.length > 0 ? criarLinhaFiltro(campos, consultar) : null;
  if (filtrosFixos.length > 0) barra.append(fixos.elemento);
  if (linha) barra.append(linha.elemento);
  return barra;
}
