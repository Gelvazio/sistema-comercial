// Botão-ícone "Copiar SQL" do quadro "SQL executado": copia o texto do <pre> para a área de
// transferência e mostra um check por um instante.
const TEXTO_COPIAR = "Copiar SQL";
const TEXTO_COPIADO = "Copiado!";
const TEMPO_FEEDBACK_MS = 1500;
const NS_SVG = "http://www.w3.org/2000/svg";
const ICONE_COPIAR = ["M9 9h10v12H9z", "M5 15V3h10"];
const ICONE_CHECK = ["M5 13l4 4L19 7"];

/**
 * Cria um SVG inline de traço a partir de caminhos.
 * @param {string[]} caminhos Atributos "d" dos <path>.
 * @returns {SVGElement} Ícone pronto (decorativo).
 */
function criarIcone(caminhos) {
  const svg = document.createElementNS(NS_SVG, "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("width", "18");
  svg.setAttribute("height", "18");
  svg.setAttribute("fill", "none");
  svg.setAttribute("stroke", "currentColor");
  svg.setAttribute("stroke-width", "2");
  svg.setAttribute("stroke-linecap", "round");
  svg.setAttribute("stroke-linejoin", "round");
  svg.setAttribute("aria-hidden", "true");
  caminhos.forEach((d) => {
    const caminho = document.createElementNS(NS_SVG, "path");
    caminho.setAttribute("d", d);
    svg.append(caminho);
  });
  return svg;
}

/**
 * Copia o texto pela API de área de transferência ou, sem ela, por um textarea temporário.
 * @param {string} texto Texto a copiar.
 * @returns {Promise<void>}
 */
async function copiarTexto(texto) {
  try {
    await navigator.clipboard.writeText(texto);
    return;
  } catch {
    const area = document.createElement("textarea");
    area.value = texto;
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.append(area);
    area.select();
    document.execCommand("copy");
    area.remove();
  }
}

/**
 * Define o ícone e o texto acessível do botão.
 * @param {HTMLButtonElement} botao Botão de copiar.
 * @param {string[]} icone Caminhos do ícone.
 * @param {string} texto aria-label e title.
 * @returns {void}
 */
function definirEstado(botao, icone, texto) {
  botao.replaceChildren(criarIcone(icone));
  botao.setAttribute("aria-label", texto);
  botao.title = texto;
}

/**
 * Cria o botão que copia o conteúdo do <pre> informado.
 * @param {HTMLElement} codigo Elemento <pre> com o SQL.
 * @returns {HTMLButtonElement} Botão pronto, para o canto superior direito do quadro.
 */
export function criarBotaoCopiarSql(codigo) {
  const botao = document.createElement("button");
  botao.type = "button";
  botao.className = "caixa-sql__copiar";
  definirEstado(botao, ICONE_COPIAR, TEXTO_COPIAR);
  botao.addEventListener("click", async () => {
    await copiarTexto(codigo.textContent);
    definirEstado(botao, ICONE_CHECK, TEXTO_COPIADO);
    clearTimeout(botao.temporizador);
    botao.temporizador = setTimeout(
      () => definirEstado(botao, ICONE_COPIAR, TEXTO_COPIAR),
      TEMPO_FEEDBACK_MS,
    );
  });
  return botao;
}
