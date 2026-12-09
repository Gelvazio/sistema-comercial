// Consulta reaproveitável: barra de filtro + botões de ação + tabela de resultados.
// A tela só diz as colunas, como carregar as linhas e o que fazer em incluir/alterar/excluir;
// a consulta cuida do filtro (no navegador), da seleção da linha e do desenho da tabela.
import "../estilos/consulta.css";
import { aplicarFiltro, criarBarraFiltro, filtroParaCarga } from "./filtro.js";

const TEXTO_VAZIO = "Nenhum registro encontrado.";
const TEXTO_CARREGANDO = "Carregando...";
const TEXTO_ERRO_PADRAO = "Não foi possível carregar os dados.";
const CLASSE_SELECIONADA = "consulta__linha--selecionada";

/** Botões da barra de ações; os que dependem de uma linha começam desabilitados. */
const BOTOES = [
  { chave: "incluir", texto: "+ Incluir", classe: "botao", precisaLinha: false },
  { chave: "alterar", texto: "✎ Alterar", classe: "botao", precisaLinha: true },
  { chave: "excluir", texto: "🗑 Excluir", classe: "botao botao--perigo", precisaLinha: true },
];

/**
 * Cria um elemento com classe e texto.
 * @param {string} etiqueta Nome da tag HTML.
 * @param {string} classe Classe CSS.
 * @param {string} texto Texto (usa textContent, nunca innerHTML).
 * @returns {HTMLElement} Elemento criado.
 */
function criarElemento(etiqueta, classe, texto = "") {
  const elemento = document.createElement(etiqueta);
  if (classe) elemento.className = classe;
  if (texto) elemento.textContent = texto;
  return elemento;
}

/**
 * Guarda tudo o que uma consulta usa: opções, estado e os elementos fixos.
 * @param {object} opcoes Opções recebidas em criarConsulta.
 * @returns {object} Contexto da consulta.
 */
function criarContexto(opcoes) {
  return {
    opcoes,
    estado: {
      linhas: [],
      visiveis: [],
      filtro: null,
      filtroCarga: null,
      fixos: {},
      selecionada: null,
      linhaDom: null,
      erro: null,
      versao: 0,
    },
    botoes: {},
    areaTabela: criarElemento("div", "consulta__tabela"),
    rodape: criarElemento("p", "consulta__rodape"),
  };
}

/* ---------- Texto das células ---------- */

/**
 * Mostra "aaaa-mm-dd..." como "dd/mm/aaaa"; qualquer outro valor fica como veio.
 * @param {*} valor Valor da data.
 * @returns {string} Data para mostrar.
 */
function formatarData(valor) {
  const partes = String(valor).match(/^(\d{4})-(\d{2})-(\d{2})/);
  return partes ? `${partes[3]}/${partes[2]}/${partes[1]}` : String(valor);
}

/**
 * Texto de uma célula: usa `formatar` da coluna, se houver; data sai em dd/mm/aaaa.
 * @param {object} coluna Coluna ({ nome, tipo, formatar }).
 * @param {object} linha Linha carregada.
 * @returns {string} Texto da célula.
 */
function textoDaCelula(coluna, linha) {
  const valor = linha[coluna.nome];
  if (coluna.formatar) return String(coluna.formatar(valor, linha) ?? "");
  if (valor === null || valor === undefined) return "";
  return coluna.tipo === "date" ? formatarData(valor) : String(valor);
}

/* ---------- Filtro das linhas ---------- */

/**
 * Diz se a coluna filtra pelo texto mostrado: coluna de texto com `formatar`. Coluna com
 * `tipoFiltro` "numero" ou "fk" filtra sempre pelo valor carregado (número ou código).
 * @param {object|undefined} coluna Coluna do filtro ({ tipo, tipoFiltro, formatar }).
 * @returns {boolean} true se o filtro compara o texto formatado.
 */
function filtraPeloTextoMostrado(coluna) {
  if (!coluna?.formatar) return false;
  if (coluna.tipoFiltro) return coluna.tipoFiltro === "texto";
  return (coluna.tipo ?? "text") === "text";
}

/**
 * Aplica o filtro de campo. Coluna de texto com `formatar` filtra pelo texto mostrado (o que
 * o usuário vê); as demais filtram pelo valor carregado (número e "fk", pelo código).
 * @param {object[]} linhas Linhas já filtradas pelos filtros fixos.
 * @param {object|null} filtro Filtro digitado.
 * @param {object[]} colunas Colunas da consulta.
 * @returns {object[]} Linhas que passam no filtro.
 */
function filtrarPorCampo(linhas, filtro, colunas) {
  const coluna = colunas.find((item) => item.nome === filtro?.campo);
  const porTextoMostrado = filtraPeloTextoMostrado(coluna);
  if (!porTextoMostrado) return aplicarFiltro(linhas, filtro);
  const origem = new Map();
  const vistas = linhas.map((linha) => {
    const vista = { ...linha, [coluna.nome]: coluna.formatar(linha[coluna.nome], linha) };
    origem.set(vista, linha);
    return vista;
  });
  return aplicarFiltro(vistas, filtro).map((vista) => origem.get(vista));
}

/**
 * Linhas visíveis: filtros fixos (igualdade, quando preenchidos) e depois o filtro de campo.
 * @param {object} ctx Contexto da consulta.
 * @returns {object[]} Linhas para mostrar.
 */
function filtrarLinhas({ opcoes, estado }) {
  const fixas = Object.entries(estado.fixos).filter(([, valor]) => valor !== "");
  const base = estado.linhas.filter((linha) =>
    fixas.every(([nome, valor]) => String(linha[nome]) === valor));
  return filtrarPorCampo(base, estado.filtro, opcoes.colunas);
}

/* ---------- Ações e seleção ---------- */

/**
 * Habilita Alterar e Excluir só com uma linha selecionada.
 * @param {object} ctx Contexto da consulta.
 * @returns {void}
 */
function atualizarBotoes(ctx) {
  BOTOES.filter((botao) => botao.precisaLinha).forEach(({ chave }) => {
    if (ctx.botoes[chave]) ctx.botoes[chave].disabled = !ctx.estado.selecionada;
  });
}

/**
 * Executa a ação da tela (incluir, alterar ou excluir), passando a linha quando preciso.
 * @param {object} ctx Contexto da consulta.
 * @param {string} chave "incluir", "alterar" ou "excluir".
 * @returns {*} O que a ação devolver (pode ser uma Promise).
 */
function executarAcao(ctx, chave) {
  const acao = ctx.opcoes.acoes?.[chave];
  if (!acao) return undefined;
  if (chave === "incluir") return acao();
  const linha = ctx.estado.selecionada;
  return linha ? acao(linha) : undefined;
}

/**
 * Marca a linha como selecionada (destaque + botões habilitados).
 * @param {object} ctx Contexto da consulta.
 * @param {HTMLElement} elemento Linha <tr> clicada.
 * @param {object} linha Registro da linha.
 * @returns {void}
 */
function selecionarLinha(ctx, elemento, linha) {
  const { estado } = ctx;
  estado.linhaDom?.classList.remove(CLASSE_SELECIONADA);
  elemento.classList.add(CLASSE_SELECIONADA);
  estado.linhaDom = elemento;
  estado.selecionada = linha;
  atualizarBotoes(ctx);
}

/**
 * Cria a barra com os botões das ações que a tela informou.
 * @param {object} ctx Contexto da consulta.
 * @returns {HTMLElement|null} Barra de ações, ou null se não houver nenhuma ação.
 */
function criarBarraAcoes(ctx) {
  const disponiveis = BOTOES.filter(({ chave }) => ctx.opcoes.acoes?.[chave]);
  if (disponiveis.length === 0) return null;
  const barra = criarElemento("div", "consulta__acoes");
  disponiveis.forEach(({ chave, texto, classe }) => {
    const botao = criarElemento("button", `${classe} consulta__botao`, texto);
    botao.type = "button";
    botao.addEventListener("click", () => executarAcao(ctx, chave));
    ctx.botoes[chave] = botao;
    barra.append(botao);
  });
  atualizarBotoes(ctx);
  return barra;
}

/* ---------- Tabela ---------- */

/**
 * Cria a linha <tr> de um registro, com seleção por clique e duplo clique = alterar.
 * @param {object} ctx Contexto da consulta.
 * @param {object} linha Registro da linha.
 * @returns {HTMLElement} Linha da tabela.
 */
function criarLinha(ctx, linha) {
  const elemento = criarElemento("tr", "consulta__linha");
  elemento.tabIndex = 0;
  ctx.opcoes.colunas.forEach((coluna) => {
    const celula = criarElemento("td", "", textoDaCelula(coluna, linha));
    if (coluna.tipo === "number") celula.classList.add("consulta__celula--numero");
    elemento.append(celula);
  });
  if (linha === ctx.estado.selecionada) {
    elemento.classList.add(CLASSE_SELECIONADA);
    ctx.estado.linhaDom = elemento;
  }
  elemento.addEventListener("click", () => selecionarLinha(ctx, elemento, linha));
  elemento.addEventListener("dblclick", () => {
    selecionarLinha(ctx, elemento, linha);
    executarAcao(ctx, "alterar");
  });
  elemento.addEventListener("keydown", (evento) => aoTeclar(ctx, evento, elemento, linha));
  return elemento;
}

/**
 * Teclado na linha: Espaço seleciona; Enter seleciona e altera.
 * @param {object} ctx Contexto da consulta.
 * @param {KeyboardEvent} evento Tecla apertada.
 * @param {HTMLElement} elemento Linha <tr>.
 * @param {object} linha Registro da linha.
 * @returns {void}
 */
function aoTeclar(ctx, evento, elemento, linha) {
  if (evento.key !== "Enter" && evento.key !== " ") return;
  evento.preventDefault();
  selecionarLinha(ctx, elemento, linha);
  if (evento.key === "Enter") executarAcao(ctx, "alterar");
}

/**
 * Cria o cabeçalho (<thead>) com o rótulo de cada coluna.
 * @param {object[]} colunas Colunas da consulta.
 * @returns {HTMLElement} Cabeçalho da tabela.
 */
function criarCabecalho(colunas) {
  const cabecalho = document.createElement("thead");
  const linha = document.createElement("tr");
  colunas.forEach((coluna) => linha.append(criarElemento("th", "", coluna.rotulo)));
  cabecalho.append(linha);
  return cabecalho;
}

/**
 * Cria o corpo (<tbody>) com as linhas visíveis, ou o aviso de "nenhum registro".
 * @param {object} ctx Contexto da consulta.
 * @returns {HTMLElement} Corpo da tabela.
 */
function criarCorpo(ctx) {
  const corpo = document.createElement("tbody");
  const { visiveis } = ctx.estado;
  if (visiveis.length === 0) {
    const linha = document.createElement("tr");
    const celula = criarElemento("td", "consulta__vazio", TEXTO_VAZIO);
    celula.colSpan = ctx.opcoes.colunas.length;
    linha.append(celula);
    corpo.append(linha);
    return corpo;
  }
  visiveis.forEach((linha) => corpo.append(criarLinha(ctx, linha)));
  return corpo;
}

/**
 * Redesenha a tabela (ou a mensagem de erro), o rodapé e os botões, e avisa `aoMostrar`.
 * @param {object} ctx Contexto da consulta.
 * @returns {void}
 */
function desenhar(ctx) {
  const { estado, opcoes } = ctx;
  estado.visiveis = estado.erro ? [] : filtrarLinhas(ctx);
  if (!estado.visiveis.includes(estado.selecionada)) estado.selecionada = null;
  estado.linhaDom = null;
  if (estado.erro) {
    const texto = estado.erro?.message || TEXTO_ERRO_PADRAO;
    ctx.areaTabela.replaceChildren(criarElemento("p", "mensagem mensagem--erro", texto));
  } else {
    const tabela = criarElemento("table", "tabela");
    tabela.append(criarCabecalho(opcoes.colunas), criarCorpo(ctx));
    ctx.areaTabela.replaceChildren(tabela);
  }
  ctx.rodape.textContent = `${estado.visiveis.length} registro(s)`;
  atualizarBotoes(ctx);
  opcoes.aoMostrar?.(estado.visiveis);
}

/* ---------- Carga e consulta ---------- */

/**
 * Chama `carregar(filtro)` com o filtro do último Consultar (null se não houver), reaplica o
 * filtro atual nas linhas e redesenha. Se outra carga começar antes desta terminar, só a mais
 * nova é desenhada.
 * @param {object} ctx Contexto da consulta.
 * @returns {Promise<void>}
 */
async function recarregar(ctx) {
  const { estado } = ctx;
  estado.versao += 1;
  const versao = estado.versao;
  try {
    const linhas = await ctx.opcoes.carregar(estado.filtroCarga);
    if (versao !== estado.versao) return;
    estado.linhas = linhas ?? [];
    estado.erro = null;
  } catch (erro) {
    if (versao !== estado.versao) return;
    estado.linhas = [];
    estado.erro = erro ?? new Error(TEXTO_ERRO_PADRAO);
  }
  estado.selecionada = null;
  desenhar(ctx);
}

/**
 * Diz se alguma coluna tem `tipoFiltro`, ou seja, se o filtro de campo vai para `carregar`.
 * @param {object[]} colunas Colunas da consulta.
 * @returns {boolean} true se alguma coluna declarou `tipoFiltro`.
 */
function filtraNaCarga(colunas) {
  return colunas.some((coluna) => Boolean(coluna.tipoFiltro));
}

/**
 * Guarda o filtro e os filtros fixos digitados e redesenha. Se a consulta tem colunas com
 * `tipoFiltro`, chama antes `carregar(filtro)` (null se o filtro não filtra) e depois aplica o
 * filtro nas linhas carregadas; sem `tipoFiltro`, só filtra as linhas que já estão carregadas.
 * @param {object} ctx Contexto da consulta.
 * @param {{ filtro: object|null, fixos: object }} consulta Valores da barra de filtro.
 * @returns {Promise<void>}
 */
async function consultar(ctx, { filtro, fixos }) {
  ctx.estado.filtro = filtro;
  ctx.estado.fixos = fixos;
  ctx.estado.selecionada = null;
  if (!filtraNaCarga(ctx.opcoes.colunas)) {
    desenhar(ctx);
    return;
  }
  ctx.estado.filtroCarga = filtroParaCarga(filtro);
  await recarregar(ctx);
}

/**
 * Cria a consulta: barra de filtro, botões de ação, tabela e rodapé com a contagem.
 * A primeira carga é feita sozinha (logo após a criação); depois, use `recarregar()`.
 * @param {object} opcoes Configuração da consulta:
 *   colunas = [{ nome, rotulo, tipo, formatar(valor, linha), tipoFiltro?, opcoes? }] (também
 *     são os campos do filtro; coluna "text" com formatar filtra pelo texto mostrado).
 *     `tipoFiltro` opcional: "texto" (igual, contém, inicia com), "numero" (igual, maior,
 *     menor, entre) ou "fk" (igual, por um <select> com `opcoes` = [{ valor, texto }], valor =
 *     código); sem `tipoFiltro` vale a lista geral de operadores e `carregar` não recebe filtro;
 *   filtrosFixos = [{ nome, rotulo, opcoes: [{ valor, texto }] }] (igualdade);
 *   carregar = async (filtro) => linhas; `filtro` = { campo, operador, valor, valor2 } do último
 *     Consultar (null se sem filtro ou sem valor); só muda de null se houver `tipoFiltro`;
 *     quem ignora o argumento continua valendo (o filtro também é aplicado nas linhas);
 *   acoes = { incluir(), alterar(linha), excluir(linha) } (todas opcionais);
 *   aoMostrar(linhasVisiveis) opcional, chamado a cada redesenho.
 * @returns {{ elemento: HTMLElement, recarregar: function(): Promise<void>,
 *   linhaSelecionada: function(): object|null, filtroAtual: function(): object }}
 *   Elemento da consulta e suas operações.
 */
export function criarConsulta(opcoes) {
  const ctx = criarContexto(opcoes);
  const campos = opcoes.colunas.map(({ nome, rotulo, tipo, tipoFiltro, opcoes: opcoesFk }) => ({
    nome,
    rotulo,
    tipo: tipo ?? "text",
    tipoFiltro,
    opcoes: opcoesFk,
  }));
  const barraFiltro = criarBarraFiltro({
    campos,
    filtrosFixos: opcoes.filtrosFixos ?? [],
    aoConsultar: (valores) => consultar(ctx, valores),
  });
  const elemento = criarElemento("section", "consulta");
  const barraAcoes = criarBarraAcoes(ctx);
  elemento.append(barraFiltro);
  if (barraAcoes) elemento.append(barraAcoes);
  elemento.append(ctx.areaTabela, ctx.rodape);
  ctx.areaTabela.replaceChildren(criarElemento("p", "consulta__aviso", TEXTO_CARREGANDO));
  queueMicrotask(() => recarregar(ctx));
  return {
    elemento,
    recarregar: () => recarregar(ctx),
    linhaSelecionada: () => ctx.estado.selecionada,
    filtroAtual: () => ({ filtro: ctx.estado.filtro, fixos: ctx.estado.fixos }),
  };
}
