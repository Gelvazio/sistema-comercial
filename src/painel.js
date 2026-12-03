// Painel: mostra o usuário, o menu principal (módulos), o submenu com as telas do módulo
// escolhido e a tela aberta.
import { iniciarSeletorTema } from "./tema.js";
import "./estilos/temas.css";
import "./estilos/app.css";
import { isProfessor } from "./base.js";
import { exigirLogin, sair } from "./sessao.js";
import { telaCadastro } from "./telas/telaCadastro.js";
import { MENU_MODULOS, MODULO_INICIAL } from "./telas/menuModulos.js";

const CLASSE_ATIVO = "menu__item--ativo";
const CLASSE_MODULO_ATIVO = "menu-principal__item--ativo";
// Só os botões de módulo; o link NORA AI abre outro app numa aba nova.
const SELETOR_ITENS_MODULO = "#menu-principal [data-modulo]";

/**
 * Leva o indicador deslizante até o botão do módulo selecionado (posição e tamanho dele).
 * @returns {void}
 */
function moverIndicador() {
  const indicador = document.getElementById("indicador-modulo");
  const ativo = document.querySelector(`.${CLASSE_MODULO_ATIVO}`);
  if (!indicador) return;
  // Atividades fica fora do menu (no lugar do nome): sem módulo ativo, o indicador some.
  indicador.classList.toggle("menu-principal__indicador--visivel", Boolean(ativo));
  if (!ativo) return;
  indicador.style.width = `${ativo.offsetWidth}px`;
  indicador.style.height = `${ativo.offsetHeight}px`;
  indicador.style.transform = `translate(${ativo.offsetLeft}px, ${ativo.offsetTop}px)`;
}

/**
 * Mostra só a área da tela: cadastro, página (atividades) ou tela em construção.
 * @param {"cadastro"|"pagina"|"modulo"} area Área a mostrar.
 * @returns {void}
 */
function mostrarArea(area) {
  document.getElementById("area-cadastro").hidden = area !== "cadastro";
  document.getElementById("area-pagina").hidden = area !== "pagina";
  document.getElementById("area-modulo").hidden = area !== "modulo";
}

/**
 * Abre uma página do site (atividades) dentro do painel.
 * @param {{titulo: string, pagina: string}} tela Tela do módulo.
 * @returns {void}
 */
function abrirPagina(tela) {
  const quadro = document.getElementById("quadro-pagina");
  quadro.title = tela.titulo;
  // Compara com a página aberta de fato (a data pode ter trocado a página dentro do quadro)
  const aberta = quadro.contentWindow?.location.pathname;
  if (aberta !== tela.pagina) quadro.src = tela.pagina;
  mostrarArea("pagina");
}

/**
 * Quando a página do quadro troca por um link dela (a data da atividade), marca no submenu
 * o botão da página que ficou aberta.
 * @returns {void}
 */
function sincronizarSubmenuComPagina() {
  const quadro = document.getElementById("quadro-pagina");
  const caminho = quadro.contentWindow?.location.pathname;
  const telas = MENU_MODULOS.atividades;
  const indice = telas.findIndex((tela) => tela.pagina === caminho);
  if (indice < 0) return;
  document.querySelectorAll("#menu-cadastros .menu__item").forEach((botao) => {
    botao.classList.toggle(CLASSE_ATIVO, botao.textContent === telas[indice].titulo);
  });
}

/**
 * Abre uma tela do submenu: o cadastro, a página ou o aviso de tela em construção.
 * @param {HTMLButtonElement} botaoTela Botão da tela clicada.
 * @param {{titulo: string, cadastro?: string, pagina?: string}} tela Tela do módulo.
 * @returns {Promise<void>}
 */
async function abrirTela(botaoTela, tela) {
  document.querySelectorAll("#menu-cadastros .menu__item").forEach((botao) => {
    botao.classList.toggle(CLASSE_ATIVO, botao === botaoTela);
  });
  if (tela.pagina) return abrirPagina(tela);
  if (!tela.cadastro) {
    mostrarArea("modulo");
    document.getElementById("titulo-modulo").textContent = tela.titulo;
    return;
  }
  mostrarArea("cadastro");
  await telaCadastro(document.getElementById("area-cadastro"), tela.cadastro);
}

/**
 * Cria o botão de uma tela no submenu.
 * @param {{titulo: string, cadastro?: string}} tela Tela do módulo.
 * @returns {HTMLButtonElement} Botão pronto.
 */
function criarBotaoTela(tela) {
  const botao = document.createElement("button");
  botao.type = "button";
  botao.className = "menu__item";
  botao.textContent = tela.titulo;
  botao.addEventListener("click", () => abrirTela(botao, tela));
  return botao;
}

/**
 * Marca o módulo no menu principal, monta o submenu com as telas dele e abre a primeira.
 * @param {string} modulo Chave do módulo em MENU_MODULOS.
 * @returns {Promise<void>}
 */
async function abrirModulo(modulo) {
  document.querySelectorAll(SELETOR_ITENS_MODULO).forEach((botao) => {
    const ativo = botao.dataset.modulo === modulo;
    botao.classList.toggle(CLASSE_MODULO_ATIVO, ativo);
    botao.toggleAttribute("aria-current", ativo);
  });
  const botaoAtividades = document.getElementById("botao-atividades");
  botaoAtividades.classList.toggle("logo__botao--ativo", modulo === "atividades");
  botaoAtividades.toggleAttribute("aria-current", modulo === "atividades");
  moverIndicador();
  const telas = MENU_MODULOS[modulo] ?? [];
  const botoes = telas.map(criarBotaoTela);
  document.getElementById("menu-cadastros").replaceChildren(...botoes);
  if (botoes.length) await abrirTela(botoes[0], telas[0]);
}

/**
 * Preenche o cabeçalho com o usuário e o aviso de modo professor.
 * @param {object} usuario Usuário logado.
 * @returns {void}
 */
function preencherCabecalho(usuario) {
  document.getElementById("usuario-logado").textContent = usuario.email;
  document.getElementById("aviso-professor").hidden = !isProfessor();
  document.getElementById("botao-sair").addEventListener("click", sair);
}

/**
 * Inicia o painel: exige login, monta cabeçalho e menus.
 * @returns {Promise<void>}
 */
async function iniciar() {
  iniciarSeletorTema(document.getElementById("seletor-tema"));
  const usuario = await exigirLogin();
  if (!usuario) return;
  preencherCabecalho(usuario);
  document.querySelectorAll(SELETOR_ITENS_MODULO).forEach((botao) => {
    botao.addEventListener("click", () => abrirModulo(botao.dataset.modulo));
  });
  document
    .getElementById("botao-atividades")
    .addEventListener("click", () => abrirModulo("atividades"));
  document.getElementById("quadro-pagina").addEventListener("load", sincronizarSubmenuComPagina);
  new ResizeObserver(moverIndicador).observe(document.getElementById("menu-principal"));
  await abrirModulo(MODULO_INICIAL);
}

iniciar();
