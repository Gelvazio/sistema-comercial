/**
 * Página de atividades do sistema-comercial: botão que exporta a atividade em PDF.
 * Usa a impressão do navegador ("Salvar como PDF"); o CSS de impressão esconde o botão.
 */

const ID_BOTAO_EXPORTAR_PDF = "botao-exportar-pdf";
const SELETOR_PAGINA = "main.pagina";
const CAMINHO_LOGO = "img/logo-sesi-senai.png";
const TEXTO_ALTERNATIVO_LOGO = "SESI SENAI";
const NOME_INSTITUICAO = "Serviço Nacional de Aprendizagem Industrial";
const ESTADO_INSTITUICAO = "Santa Catarina";
const TITULO_CABECALHO_SENAI = "ATIVIDADE AVALIATIVA PRÁTICA - Sistema Comercial";
const DOCENTE = "Gelvazio Camargo";
const CURSO = "Curso Técnico em Informática para Internet";
const UNIDADE_CURRICULAR = "Banco de Dados";
const TEXTO_DESEMPENHO = "Desempenho";
const TOTAL_LINHAS_CABECALHO = 7;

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
    criarCelulaItem("", TITULO_CABECALHO_SENAI, "cabecalho-senai__titulo"),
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
 * Abre a janela de impressão do navegador para salvar a atividade em PDF.
 * @returns {void}
 */
function exportarAtividadeEmPdf() {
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
 * Inicia os recursos da página: cabeçalho SENAI e botão de PDF.
 * @returns {void}
 */
function iniciarPagina() {
  montarCabecalhoSenai();
  iniciarBotaoExportarPdf();
}

document.addEventListener("DOMContentLoaded", iniciarPagina);
