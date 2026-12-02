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
const SELETOR_ITENS_MODULO = "#menu-principal .menu-principal__item";

/**
 * Mostra a área da tela de cadastro ou a área de tela em construção.
 * @param {boolean} ehCadastro true para a tela de cadastro.
 * @returns {void}
 */
function mostrarArea(ehCadastro) {
  document.getElementById("area-cadastro").hidden = !ehCadastro;
  document.getElementById("area-modulo").hidden = ehCadastro;
}

/**
 * Abre uma tela do submenu: o cadastro, ou o aviso de tela em construção.
 * @param {HTMLButtonElement} botaoTela Botão da tela clicada.
 * @param {{titulo: string, cadastro?: string}} tela Tela do módulo.
 * @returns {Promise<void>}
 */
async function abrirTela(botaoTela, tela) {
  document.querySelectorAll("#menu-cadastros .menu__item").forEach((botao) => {
    botao.classList.toggle(CLASSE_ATIVO, botao === botaoTela);
  });
  mostrarArea(Boolean(tela.cadastro));
  if (!tela.cadastro) {
    document.getElementById("titulo-modulo").textContent = tela.titulo;
    return;
  }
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
    botao.classList.toggle(CLASSE_MODULO_ATIVO, botao.dataset.modulo === modulo);
  });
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
  await abrirModulo(MODULO_INICIAL);
}

iniciar();
