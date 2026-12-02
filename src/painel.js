// Painel: mostra o usuário, o menu principal (módulos), o menu de cadastros e a tela do cadastro escolhido.
import { iniciarSeletorTema } from "./tema.js";
import "./estilos/temas.css";
import "./estilos/app.css";
import { isProfessor } from "./base.js";
import { exigirLogin, sair } from "./sessao.js";
import { telaCadastro } from "./telas/telaCadastro.js";

const CADASTRO_INICIAL = "produto";
const CLASSE_ATIVO = "menu__item--ativo";
const SELETOR_ITENS_MENU = "#menu-cadastros .menu__item";
const MODULO_CADASTROS = "cadastros";
const CLASSE_MODULO_ATIVO = "menu-principal__item--ativo";
const SELETOR_ITENS_MODULO = "#menu-principal .menu-principal__item";

/**
 * Marca no menu principal o módulo escolhido. "cadastros" mostra o menu e a tela de cadastro;
 * os demais módulos mostram o aviso de módulo em construção.
 * @param {HTMLButtonElement} botaoModulo Botão do módulo clicado.
 * @returns {void}
 */
function abrirModulo(botaoModulo) {
  document.querySelectorAll(SELETOR_ITENS_MODULO).forEach((botao) => {
    botao.classList.toggle(CLASSE_MODULO_ATIVO, botao === botaoModulo);
  });
  const ehCadastros = botaoModulo.dataset.modulo === MODULO_CADASTROS;
  document.getElementById("menu-cadastros").hidden = !ehCadastros;
  document.getElementById("area-cadastro").hidden = !ehCadastros;
  document.getElementById("area-modulo").hidden = ehCadastros;
  document.getElementById("titulo-modulo").textContent = botaoModulo.textContent;
}

/**
 * Marca no menu o cadastro aberto e abre a tela dele.
 * @param {string} nome "produto", "cliente" ou "usuario".
 * @returns {Promise<void>}
 */
async function abrirCadastro(nome) {
  document.querySelectorAll(SELETOR_ITENS_MENU).forEach((botao) => {
    botao.classList.toggle(CLASSE_ATIVO, botao.dataset.cadastro === nome);
  });
  await telaCadastro(document.getElementById("area-cadastro"), nome);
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
 * Inicia o painel: exige login, monta cabeçalho e menu.
 * @returns {Promise<void>}
 */
async function iniciar() {
  iniciarSeletorTema(document.getElementById("seletor-tema"));
  const usuario = await exigirLogin();
  if (!usuario) return;
  preencherCabecalho(usuario);
  document.querySelectorAll(SELETOR_ITENS_MODULO).forEach((botao) => {
    botao.addEventListener("click", () => abrirModulo(botao));
  });
  document.querySelectorAll(SELETOR_ITENS_MENU).forEach((botao) => {
    botao.addEventListener("click", () => abrirCadastro(botao.dataset.cadastro));
  });
  await abrirCadastro(CADASTRO_INICIAL);
}

iniciar();
