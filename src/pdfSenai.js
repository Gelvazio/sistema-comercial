/**
 * Padrão SENAI de impressão das atividades: cabeçalho com logo e campos, faixa lateral, logo em
 * cada página e botão "Exportar em PDF" (impressão do navegador, "Salvar como PDF").
 * Usado por atividades.js e atividadeProdutoFeita.js.
 */
const ID_BOTAO_EXPORTAR_PDF = "botao-exportar-pdf";
const SELETOR_PAGINA = "main.pagina";
const CAMINHO_LOGO = "img/logo-sesi-senai.png";
const TEXTO_ALTERNATIVO_LOGO = "SESI SENAI";
const NOME_INSTITUICAO = "Serviço Nacional de Aprendizagem Industrial";
const ESTADO_INSTITUICAO = "Santa Catarina";
const TITULO_PADRAO_CABECALHO_SENAI = "ATIVIDADE AVALIATIVA PRÁTICA - Sistema Comercial";
/** Título do cabeçalho em uso (cada página pode definir o seu). */
let tituloCabecalhoSenai = TITULO_PADRAO_CABECALHO_SENAI;
const DOCENTE = "Gelvazio Camargo";
const CURSO = "Curso Técnico em Informática para Internet";
const UNIDADE_CURRICULAR = "Banco de Dados";
const TEXTO_DESEMPENHO = "Desempenho";
const TOTAL_LINHAS_CABECALHO = 7;
const CLASSE_LOGO_PAGINA = "logo-pagina-senai";
const CLASSE_FAIXA_PAGINA = "faixa-pagina-senai";
const SELETOR_IMAGENS_PDF = `.cabecalho-senai__imagem, .${CLASSE_LOGO_PAGINA}`;
const TEMPO_MAXIMO_LOGO_MS = 3000;
/** Accordions da página: no PDF todos saem abertos. */
const SELETOR_ACORDEAO = "details.acordeao";

/**
 * Cria um elemento com classe e texto opcionais.
 * @param {string} tag Nome da tag.
 * @param {string} [classe] Classe CSS.
 * @param {string} [texto] Texto do elemento.
 * @returns {HTMLElement} Elemento criado.
 */
function criarElemento(tag, classe, texto) {
  const elemento = document.createElement(tag);
  if (classe) elemento.className = classe;
  if (texto) elemento.textContent = texto;
  return elemento;
}

/**
 * Cria a célula mesclada com o logo e o nome da instituição.
 * @returns {HTMLTableCellElement} Célula da coluna esquerda.
 */
function criarCelulaLogo() {
  const celula = criarElemento("td", "cabecalho-senai__logo");
  celula.rowSpan = TOTAL_LINHAS_CABECALHO;
  const imagem = criarElemento("img", "cabecalho-senai__imagem");
  imagem.src = CAMINHO_LOGO;
  imagem.alt = TEXTO_ALTERNATIVO_LOGO;
  celula.append(
    imagem,
    criarElemento("p", "cabecalho-senai__instituicao", NOME_INSTITUICAO),
    criarElemento("p", "cabecalho-senai__estado", ESTADO_INSTITUICAO)
  );
  return celula;
}

/**
 * Cria a célula de um item do meio, com rótulo em negrito opcional.
 * @param {string} rotulo Rótulo em negrito (pode ser vazio).
 * @param {string} valor Texto após o rótulo.
 * @param {string} [classe] Classe extra da célula.
 * @returns {HTMLTableCellElement} Célula do item.
 */
function criarCelulaItem(rotulo, valor, classe = "") {
  const celula = criarElemento("td", `cabecalho-senai__item ${classe}`.trim());
  if (rotulo) celula.append(criarElemento("strong", "", rotulo));
  if (valor) celula.append(document.createTextNode(valor));
  return celula;
}

/**
 * Cria a célula "Desempenho" (primeira linha) ou a célula vazia mesclada da nota.
 * @param {boolean} ehPrimeiraLinha Se é a linha do título "Desempenho".
 * @returns {HTMLTableCellElement} Célula da coluna direita.
 */
function criarCelulaDesempenho(ehPrimeiraLinha) {
  if (ehPrimeiraLinha) {
    return criarElemento("td", "cabecalho-senai__desempenho", TEXTO_DESEMPENHO);
  }
  const celula = criarElemento("td", "cabecalho-senai__nota");
  celula.rowSpan = TOTAL_LINHAS_CABECALHO - 1;
  return celula;
}

/**
 * Monta as linhas do cabeçalho: item do meio mais as colunas das pontas.
 * @returns {HTMLTableRowElement[]} Linhas da tabela.
 */
function criarLinhasCabecalho() {
  const itens = [
    criarCelulaItem("", tituloCabecalhoSenai, "cabecalho-senai__titulo"),
    criarCelulaItem("Data: ", "__/__/2026"),
    criarCelulaItem("Docente: ", DOCENTE),
    criarCelulaItem(CURSO, "", ""),
    criarCelulaItem("Unidade Curricular: ", UNIDADE_CURRICULAR),
    criarCelulaItem("Turma: ", "", "cabecalho-senai__preencher"),
    criarCelulaItem("Estudante: ", "", "cabecalho-senai__preencher cabecalho-senai__alta"),
  ];
  return itens.map((item, indice) => {
    const linha = criarElemento("tr");
    if (indice === 0) linha.append(criarCelulaLogo());
    linha.append(item);
    if (indice <= 1) linha.append(criarCelulaDesempenho(indice === 0));
    return linha;
  });
}

/**
 * Cria o cabeçalho padrão SENAI e o insere como primeiro filho da página.
 * Fica oculto na tela e aparece só na impressão (PDF).
 * @returns {void}
 */
function montarCabecalhoSenai() {
  const pagina = document.querySelector(SELETOR_PAGINA);
  if (!pagina) return;
  const tabela = criarElemento("table", "cabecalho-senai");
  tabela.append(...criarLinhasCabecalho());
  pagina.prepend(tabela);
}

/**
 * Espera o logo do cabeçalho terminar de carregar (ou falhar), com limite de tempo.
 * @returns {Promise<void>} Resolve quando o logo está pronto ou o tempo acabou.
 */
function aguardarLogoCarregar() {
  const imagens = document.querySelectorAll(SELETOR_IMAGENS_PDF);
  const pendentes = [...imagens].filter((imagem) => !imagem.complete);
  if (pendentes.length === 0) return Promise.resolve();
  const esperas = pendentes.map(
    (imagem) =>
      new Promise((resolver) => {
        imagem.addEventListener("load", resolver, { once: true });
        imagem.addEventListener("error", resolver, { once: true });
      })
  );
  const limite = new Promise((resolver) => setTimeout(resolver, TEMPO_MAXIMO_LOGO_MS));
  return Promise.race([Promise.all(esperas), limite]);
}

/**
 * Insere o logo fixo (aparece uma vez por página impressa; oculto na tela).
 * @returns {void}
 */
function montarLogoPaginaSenai() {
  const logo = criarElemento("img", CLASSE_LOGO_PAGINA);
  logo.src = CAMINHO_LOGO;
  logo.alt = "";
  document.body.prepend(logo);
}

/**
 * Insere a faixa lateral SENAI fixa (azul claro, recorte branco e azul escuro), que aparece
 * em toda página impressa; oculta na tela. O desenho é só CSS.
 * @returns {void}
 */
function montarFaixaPaginaSenai() {
  document.body.prepend(criarElemento("div", CLASSE_FAIXA_PAGINA));
}

/**
 * Cria uma linha de uma célula da tabela de layout de impressão.
 * @param {string} tagGrupo "thead", "tbody" ou "tfoot".
 * @param {Node|null} conteudo Conteúdo da célula (espaçador ou conteúdo da página).
 * @returns {HTMLElement} Grupo com a linha e a célula.
 */
function criarGrupoLayout(tagGrupo, conteudo) {
  const grupo = criarElemento(tagGrupo);
  const linha = criarElemento("tr", "layout-impressao__linha");
  const celula = criarElemento("td", "layout-impressao__celula");
  if (conteudo) celula.append(conteudo);
  linha.append(celula);
  grupo.append(linha);
  return grupo;
}

/**
 * Envolve o conteúdo da página (menos o header) numa tabela com thead/tfoot
 * espaçadores, que o navegador repete em cada página impressa.
 * @returns {void}
 */
function montarLayoutImpressao() {
  const pagina = document.querySelector(SELETOR_PAGINA);
  if (!pagina) return;
  const conteudo = [...pagina.children].filter((filho) => filho.tagName !== "HEADER");
  const tabela = criarElemento("table", "layout-impressao");
  const corpo = criarGrupoLayout("tbody", null);
  corpo.querySelector("td").append(...conteudo);
  tabela.append(
    criarGrupoLayout("thead", criarElemento("div", "layout-impressao__topo")),
    corpo,
    criarGrupoLayout("tfoot", criarElemento("div", "layout-impressao__rodape"))
  );
  pagina.append(tabela);
}

/**
 * Abre a janela de impressão do navegador para salvar a atividade em PDF,
 * depois que o logo do cabeçalho carregou.
 * @returns {Promise<void>}
 */
async function exportarAtividadeEmPdf() {
  await aguardarLogoCarregar();
  window.print();
}

/**
 * Liga o clique do botão à exportação em PDF.
 * @returns {void}
 */
function iniciarBotaoExportarPdf() {
  const botao = document.getElementById(ID_BOTAO_EXPORTAR_PDF);
  if (!botao) return;
  botao.addEventListener("click", exportarAtividadeEmPdf);
}

/**
 * Abre todos os accordions antes da impressão (o PDF traz a atividade inteira) e, quando a
 * impressão fecha, volta cada um ao estado em que estava.
 * @returns {void}
 */
function iniciarAcordeoesNaImpressao() {
  let abertosAntes = [];
  window.addEventListener("beforeprint", () => {
    const acordeoes = [...document.querySelectorAll(SELETOR_ACORDEAO)];
    abertosAntes = acordeoes.map((acordeao) => acordeao.open);
    acordeoes.forEach((acordeao) => {
      acordeao.open = true;
    });
  });
  window.addEventListener("afterprint", () => {
    document.querySelectorAll(SELETOR_ACORDEAO).forEach((acordeao, indice) => {
      acordeao.open = Boolean(abertosAntes[indice]);
    });
  });
}

/**
 * Liga o padrão SENAI de PDF na página: faixa, logo, cabeçalho, layout e botão de exportar.
 * @param {string} [titulo] Título do cabeçalho SENAI (padrão: atividade avaliativa prática).
 * @returns {void}
 */
export function iniciarPdfSenai(titulo = TITULO_PADRAO_CABECALHO_SENAI) {
  tituloCabecalhoSenai = titulo;
  montarFaixaPaginaSenai();
  montarLogoPaginaSenai();
  montarCabecalhoSenai();
  montarLayoutImpressao();
  iniciarBotaoExportarPdf();
  iniciarAcordeoesNaImpressao();
}
