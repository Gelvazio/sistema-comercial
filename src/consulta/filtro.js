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

/**
 * "Contém" fica fora de OPERADORES de propósito: só as colunas com `tipoFiltro` "texto" o
 * oferecem; a lista geral (colunas sem `tipoFiltro`) segue como sempre foi.
 */
const OPERADOR_CONTEM = { valor: "contem", texto: "Contém", valores: 1 };
const TODOS_OPERADORES = [...OPERADORES, OPERADOR_CONTEM];

/** Operadores (chaves) que cada `tipoFiltro` da coluna oferece, na ordem do combo. */
const OPERADORES_POR_TIPO_FILTRO = {
  texto: ["igual", "contem", "iniciaCom"],
  numero: ["igual", "maior", "menor", "entre"],
  fk: ["igual"],
};
/** Como cada `tipoFiltro` é comparado: texto sem maiúsculas, número, ou código exato. */
const TIPO_DO_FILTRO = { texto: "text", numero: "number", fk: "codigo" };

const OPERADOR_PADRAO = "igual";
const OPERADORES_LISTA = ["contido", "naoContido"];
const OPERADORES_SO_TEXTO = ["iniciaCom", "naoIniciaCom", "terminaCom", "contem"];
const OPERADORES_ACEITAM_VAZIO = ["diferente", "naoContido"];
const TIPO_ENTRADA = { text: "text", number: "number", date: "date" };
const TEXTO_SELECIONE = "Selecione";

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
 * @param {string} tipo "text", "number", "date" ou "codigo" (texto exato, sem aparar acentos).
 * @returns {string|number|null} Valor comparável (null = não é número/data válidos).
 */
function converter(valor, tipo) {
  if (tipo === "number") return lerNumero(valor);
  if (tipo === "date") return lerData(valor);
  if (tipo === "codigo") return String(valor ?? "").trim();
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
  const operador = TODOS_OPERADORES.find((item) => item.valor === filtro.operador);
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
  contem: (celula, valores) => celula.includes(valores[0]),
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

/**
 * Filtro no formato enviado a `carregar(filtro)`, só se ele de fato filtra (campo, operador
 * conhecido e valor(es) preenchidos e válidos). Os valores seguem como texto, sem espaços nas
 * pontas; `valor2` só vem preenchido no "Entre".
 * @param {object|null} filtro Filtro lido da barra ({ campo, operador, valor, valor2, tipo }).
 * @returns {{ campo: string, operador: string, valor: string, valor2: string }|null}
 *   Filtro para a carga, ou null se o filtro não filtra.
 */
export function filtroParaCarga(filtro) {
  const preparado = prepararFiltro(filtro);
  if (!preparado) return null;
  const operador = TODOS_OPERADORES.find((item) => item.valor === preparado.chave);
  const [valor = "", valor2 = ""] = [filtro.valor, filtro.valor2]
    .slice(0, operador.valores)
    .map((texto) => String(texto ?? "").trim());
  return { campo: preparado.campo, operador: preparado.chave, valor, valor2 };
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
  contem: ({ coluna, textos }) => `${coluna} ilike ${aspas(`%${textos[0]}%`)}`,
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
 * Tipo de comparação do campo: o do `tipoFiltro` ("texto", "numero" ou "fk"), se tiver; senão
 * o `tipo` da coluna ("text", "number" ou "date").
 * @param {{ tipo?: string, tipoFiltro?: string }|undefined} campo Campo do filtro.
 * @returns {string} "text", "number", "date" ou "codigo".
 */
function tipoDoCampo(campo) {
  return TIPO_DO_FILTRO[campo?.tipoFiltro] ?? campo?.tipo ?? "text";
}

/**
 * Operadores que o campo oferece: os do seu `tipoFiltro`, ou a lista geral (OPERADORES) se
 * o campo não tiver `tipoFiltro`.
 * @param {{ tipoFiltro?: string }|undefined} campo Campo do filtro.
 * @returns {{ valor: string, texto: string, valores: number }[]} Operadores na ordem do combo.
 */
function operadoresDoCampo(campo) {
  const chaves = OPERADORES_POR_TIPO_FILTRO[campo?.tipoFiltro];
  if (!chaves) return OPERADORES;
  return chaves.map((chave) => TODOS_OPERADORES.find((item) => item.valor === chave));
}

/**
 * Troca as opções do combo de operador. Mantém o operador já escolhido se o campo novo o
 * oferece; senão volta para "Igual".
 * @param {HTMLSelectElement} seletor Combo de operador.
 * @param {{ valor: string, texto: string }[]} operadores Operadores do campo.
 * @returns {void}
 */
function preencherOperadores(seletor, operadores) {
  const anterior = seletor.value;
  const chaves = operadores.map((item) => item.valor);
  seletor.replaceChildren(...operadores.map(({ valor, texto }) => new Option(texto, valor)));
  const padrao = chaves.includes(OPERADOR_PADRAO) ? OPERADOR_PADRAO : chaves[0];
  seletor.value = chaves.includes(anterior) ? anterior : padrao;
}

/**
 * Cria o <select> que troca a caixa de valor nos campos "fk" (as opções vêm depois).
 * @returns {HTMLSelectElement} Select escondido até um campo "fk" ser escolhido.
 */
function criarSelecaoValor() {
  const selecao = criarSelect("filtro__valor filtro__valor1 filtro__valor--selecao", []);
  selecao.setAttribute("aria-label", "Valor do filtro");
  selecao.hidden = true;
  return selecao;
}

/**
 * Troca as opções do <select> de valor: "Selecione" (vazio) e depois as opções do campo.
 * @param {HTMLSelectElement} selecao Select de valor.
 * @param {{ valor: *, texto: string }[]} opcoes Opções do campo "fk" (valor = código).
 * @returns {void}
 */
function preencherSelecao(selecao, opcoes) {
  const itens = opcoes.map(({ valor, texto }) => new Option(texto, valor));
  selecao.replaceChildren(new Option(TEXTO_SELECIONE, ""), ...itens);
}

/**
 * Cria os controles da linha de filtro, ainda sem eventos nem opções de operador.
 * @param {object[]} campos Campos do filtro ([{ nome, rotulo, ... }]).
 * @returns {object} { seletorCampo, seletorOperador, entrada, entrada2, selecao, botao }.
 */
function criarControles(campos) {
  const botao = criarElemento("button", "filtro__consultar", "🔍 Consultar");
  botao.type = "button";
  return {
    seletorCampo: criarSelect(
      "filtro__campo",
      campos.map((campo) => ({ valor: campo.nome, texto: campo.rotulo })),
    ),
    seletorOperador: criarSelect("filtro__operador", []),
    entrada: criarEntrada("filtro__valor1", "Valor do filtro"),
    entrada2: criarEntrada("filtro__valor2", "Segundo valor do filtro"),
    selecao: criarSelecaoValor(),
    botao,
  };
}

/**
 * Cria a linha "Filtro: [campo] [operador] [valor] [valor 2] [Consultar]" e liga os eventos
 * (operadores e caixa de valor mudam com o campo; 2º valor só no "Entre"; nenhum no
 * "Preenchido"; campo "fk" troca a caixa de valor por um <select>).
 * @param {object[]} campos [{ nome, rotulo, tipo, tipoFiltro?, opcoes? }].
 * @param {function(): void} aoConsultar Chamado ao clicar Consultar ou dar Enter no valor.
 * @returns {{ elemento: HTMLElement, ler: function(): object|null }} Linha e leitura do filtro.
 */
function criarLinhaFiltro(campos, aoConsultar) {
  const { seletorCampo, seletorOperador, entrada, entrada2, selecao, botao } =
    criarControles(campos);
  const elemento = criarElemento("div", "filtro__linha");
  elemento.append(
    criarElemento("span", "filtro__rotulo", "Filtro:"),
    seletorCampo, seletorOperador, entrada, selecao, entrada2, botao,
  );
  const campoAtual = () => campos.find((campo) => campo.nome === seletorCampo.value);
  const atualizar = () => atualizarEntradas({
    campo: campoAtual(), operador: seletorOperador.value, entradas: [entrada, entrada2], selecao,
  });
  const aoTrocarCampo = () => {
    entrada.value = "";
    entrada2.value = "";
    preencherOperadores(seletorOperador, operadoresDoCampo(campoAtual()));
    preencherSelecao(selecao, campoAtual()?.opcoes ?? []);
    atualizar();
  };
  seletorCampo.addEventListener("change", aoTrocarCampo);
  seletorOperador.addEventListener("change", atualizar);
  [entrada, entrada2].forEach((item) => item.addEventListener("keydown", (evento) => {
    if (evento.key === "Enter") aoConsultar();
  }));
  botao.addEventListener("click", aoConsultar);
  aoTrocarCampo();
  const ler = () => {
    const porSelecao = campoAtual()?.tipoFiltro === "fk";
    return {
      campo: seletorCampo.value,
      operador: seletorOperador.value,
      valor: porSelecao ? selecao.value : entrada.value,
      valor2: porSelecao ? "" : entrada2.value,
      tipo: tipoDoCampo(campoAtual()),
    };
  };
  return { elemento, ler };
}

/**
 * Ajusta as caixas de valor ao campo e ao operador: tipo do input, 2º valor só no "Entre",
 * nenhum no "Preenchido", dica da lista separada por ";" e, no campo "fk", só o <select>.
 * @param {{ campo: object|undefined, operador: string, entradas: HTMLInputElement[],
 *   selecao: HTMLSelectElement }} estado Situação (campo = { tipo, tipoFiltro }).
 * @returns {void}
 */
function atualizarEntradas({ campo, operador, entradas, selecao }) {
  const tipo = tipoDoCampo(campo);
  const porSelecao = campo?.tipoFiltro === "fk";
  const usados = TODOS_OPERADORES.find((item) => item.valor === operador)?.valores ?? 1;
  const dica = OPERADORES_LISTA.includes(operador) ? "valor1;valor2" : "";
  entradas.forEach((entrada, indice) => {
    entrada.type = tipoDaEntrada(tipo, operador);
    entrada.placeholder = dica;
    if (tipo === "number") entrada.step = "any";
    entrada.hidden = porSelecao || indice >= usados;
  });
  selecao.hidden = !porSelecao;
}

/**
 * Cria a barra de filtro: filtros fixos (rótulo + select "Todos") e a linha
 * "Filtro: campo operador valor Consultar".
 * @param {{ campos: object[], filtrosFixos?: object[], aoConsultar: function }} opcoes
 *   campos = [{ nome, rotulo, tipo, tipoFiltro?, opcoes? }] (`tipoFiltro` "texto", "numero" ou
 *     "fk" limita os operadores; "fk" pede `opcoes` = [{ valor, texto }], valor = código);
 *   filtrosFixos = [{ nome, rotulo, opcoes }];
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
