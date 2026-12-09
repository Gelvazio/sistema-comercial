// Painel: mostra o usuário, o menu principal (módulos), o submenu com as telas do módulo
// escolhido e a tela aberta.
import { iniciarSeletorTema } from "./tema.js";
import "./estilos/temas.css";
import "./estilos/app.css";
import { isProfessor } from "./base.js";
import { exigirLogin, sair } from "./sessao.js";
import { telaCadastro } from "./telas/telaCadastro.js";
import { MENU_MODULOS, MODULO_INICIAL } from "./telas/menuModulos.js";
import { abrirModalTarefa } from "./telas/modalTarefaAtividade.js";
import { lerTarefas, salvarTarefa } from "./tarefaAtividade.js";

const CLASSE_ATIVO = "menu__item--ativo";
const CLASSE_MODULO_ATIVO = "menu-principal__item--ativo";
// Só os botões de módulo; o link NORA AI abre outro app numa aba nova.
const SELETOR_ITENS_MODULO = "#menu-principal [data-modulo]";
// Guarda no navegador o módulo e a tela abertos: { modulo, tela } (tela = título da tela).
const CHAVE_MENU_SALVO = "sistemaComercial.menu";
// Atividade usada nas tarefas das telas de cadastro: a primeira da página aberta no quadro; se
// o quadro ainda não carregou, o ID da primeira atividade de atividades.html.
const SELETOR_ATIVIDADE = "details.acordeao[data-id-atividade]";
const ID_ATIVIDADE_PADRAO = "SC-0212-AC";

/**
 * Grava no localStorage o módulo e a tela abertos; ignora erro (armazenamento indisponível).
 * @param {string} modulo Chave do módulo em MENU_MODULOS.
 * @param {string} tituloTela Título da tela aberta.
 * @returns {void}
 */
function gravarMenuSalvo(modulo, tituloTela) {
  try {
    localStorage.setItem(CHAVE_MENU_SALVO, JSON.stringify({ modulo, tela: tituloTela }));
  } catch {
    // Sem localStorage: o painel segue sem lembrar a tela.
  }
}

/**
 * Lê o módulo e a tela salvos e confere se ainda existem em MENU_MODULOS.
 * @returns {{modulo: string, tela: string}|null} Menu salvo válido, ou null para usar o padrão.
 */
function lerMenuSalvo() {
  try {
    const salvo = JSON.parse(localStorage.getItem(CHAVE_MENU_SALVO));
    const telas = Object.hasOwn(MENU_MODULOS, salvo?.modulo) ? MENU_MODULOS[salvo.modulo] : [];
    if (!telas.some((tela) => tela.titulo === salvo.tela)) return null;
    return { modulo: salvo.modulo, tela: salvo.tela };
  } catch {
    return null;
  }
}

/**
 * Coloca um indicador deslizante sobre o botão ativo (posição e tamanho dele).
 * @param {HTMLElement} indicador Elemento do indicador.
 * @param {HTMLElement|null} ativo Botão ativo; sem ele o indicador some.
 * @param {string} classeVisivel Classe que mostra o indicador.
 * @returns {void}
 */
function posicionarIndicador(indicador, ativo, classeVisivel) {
  indicador.classList.toggle(classeVisivel, Boolean(ativo));
  if (!ativo) return;
  indicador.style.width = `${ativo.offsetWidth}px`;
  indicador.style.height = `${ativo.offsetHeight}px`;
  indicador.style.transform = `translate(${ativo.offsetLeft}px, ${ativo.offsetTop}px)`;
}

/**
 * Leva o indicador deslizante até o botão do módulo selecionado.
 * Atividades fica fora do menu (no lugar do nome): sem módulo ativo, o indicador some.
 * @returns {void}
 */
function moverIndicador() {
  const indicador = document.getElementById("indicador-modulo");
  if (!indicador) return;
  const ativo = document.querySelector(`.${CLASSE_MODULO_ATIVO}`);
  posicionarIndicador(indicador, ativo, "menu-principal__indicador--visivel");
}

// Indicador do submenu: um só elemento, reaproveitado ao trocar de módulo (assim ele corre
// de um botão para o outro, como no menu principal).
const indicadorSubmenu = document.createElement("span");
indicadorSubmenu.className = "menu__indicador";
indicadorSubmenu.setAttribute("aria-hidden", "true");

/**
 * Leva o indicador do submenu até o botão da tela selecionada.
 * @returns {void}
 */
function moverIndicadorSubmenu() {
  const ativo = document.querySelector(`#menu-cadastros .${CLASSE_ATIVO}`);
  posicionarIndicador(indicadorSubmenu, ativo, "menu__indicador--visivel");
}

// Segunda fileira de botões (as `subtelas` da tela aberta). Só fica no DOM, logo abaixo do
// submenu, enquanto a tela aberta tiver subtelas; nos outros módulos e telas não aparece.
const submenuSubtelas = document.createElement("nav");
submenuSubtelas.id = "menu-subtelas";
submenuSubtelas.className = "menu";
submenuSubtelas.setAttribute("aria-label", "Telas de cadastro da atividade");

/**
 * Descobre a atividade das tarefas: a primeira atividade da página aberta no quadro.
 * @returns {string} idatividade (ex.: "SC-0212-AC").
 */
function idAtividadeAberta() {
  const quadro = document.getElementById("quadro-pagina");
  const primeira = quadro.contentDocument?.querySelector(SELETOR_ATIVIDADE);
  return primeira?.dataset.idAtividade || ID_ATIVIDADE_PADRAO;
}

/**
 * Abre o modal da tarefa de uma tela de cadastro; ao confirmar, grava a tarefa na atividade.
 * @param {string} nomeTela Nome da tela de cadastro (ex.: "Produto").
 * @returns {Promise<void>}
 */
async function abrirTarefaDaTela(nomeTela) {
  const idatividade = idAtividadeAberta();
  const aoConfirmar = (valores) => salvarTarefa(idatividade, nomeTela, valores);
  try {
    const tarefaAtual = (await lerTarefas(idatividade))?.[nomeTela] || {};
    abrirModalTarefa(nomeTela, tarefaAtual, aoConfirmar);
  } catch (erro) {
    const aviso = `Não foi possível ler a tarefa: ${erro?.message || "erro desconhecido"}`;
    abrirModalTarefa(nomeTela, {}, aoConfirmar, aviso);
  }
}

/**
 * Mostra a segunda fileira com as subtelas da tela aberta, ou a tira quando ela não tem.
 * @param {{titulo: string, subtelas?: Array<{titulo: string}>}} tela Tela do módulo.
 * @returns {void}
 */
function mostrarSubtelas(tela) {
  const subtelas = tela.subtelas ?? [];
  if (!subtelas.length) {
    submenuSubtelas.remove();
    return;
  }
  if (submenuSubtelas.isConnected && submenuSubtelas.dataset.tela === tela.titulo) return;
  submenuSubtelas.dataset.tela = tela.titulo;
  const botoes = subtelas.map((subtela) => {
    return criarBotaoMenu(subtela.titulo, () => abrirTarefaDaTela(subtela.titulo));
  });
  submenuSubtelas.replaceChildren(...botoes);
  document.getElementById("menu-cadastros").after(submenuSubtelas);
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
  ajustarAlturaQuadro();
}

/**
 * Estica o quadro da página (atividades) até o fim da janela: altura = janela - onde o quadro
 * começa - o espaço de baixo da área. Assim não sobra nem falta espaço, qualquer que seja a
 * altura do cabeçalho e do submenu. O CSS segura o mínimo (min-height).
 * @returns {void}
 */
function ajustarAlturaQuadro() {
  const area = document.getElementById("area-pagina");
  if (area.hidden) return;
  const quadro = document.getElementById("quadro-pagina");
  const topo = quadro.getBoundingClientRect().top + window.scrollY;
  const espacoDeBaixo = parseFloat(getComputedStyle(area).paddingBottom) || 0;
  quadro.style.height = `${Math.floor(window.innerHeight - topo - espacoDeBaixo)}px`;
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
  gravarMenuSalvo("atividades", telas[indice].titulo);
  document.querySelectorAll("#menu-cadastros .menu__item").forEach((botao) => {
    botao.classList.toggle(CLASSE_ATIVO, botao.textContent === telas[indice].titulo);
  });
  mostrarSubtelas(telas[indice]);
  moverIndicadorSubmenu();
}

/**
 * Abre uma tela do submenu: o cadastro, a página ou o aviso de tela em construção.
 * @param {HTMLButtonElement} botaoTela Botão da tela clicada.
 * @param {{titulo: string, cadastro?: string, pagina?: string}} tela Tela do módulo.
 * @param {string} modulo Chave do módulo da tela, gravada no localStorage.
 * @returns {Promise<void>}
 */
async function abrirTela(botaoTela, tela, modulo) {
  gravarMenuSalvo(modulo, tela.titulo);
  document.querySelectorAll("#menu-cadastros .menu__item").forEach((botao) => {
    botao.classList.toggle(CLASSE_ATIVO, botao === botaoTela);
  });
  moverIndicadorSubmenu();
  mostrarSubtelas(tela);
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
 * Cria um botão no padrão dos menus (classe menu__item).
 * @param {string} titulo Texto do botão.
 * @param {() => void} aoClicar Ação ao clicar.
 * @returns {HTMLButtonElement} Botão pronto.
 */
function criarBotaoMenu(titulo, aoClicar) {
  const botao = document.createElement("button");
  botao.type = "button";
  botao.className = "menu__item";
  botao.textContent = titulo;
  botao.addEventListener("click", aoClicar);
  return botao;
}

/**
 * Cria o botão de uma tela no submenu.
 * @param {{titulo: string, cadastro?: string}} tela Tela do módulo.
 * @param {string} modulo Chave do módulo da tela.
 * @returns {HTMLButtonElement} Botão pronto.
 */
function criarBotaoTela(tela, modulo) {
  const botao = criarBotaoMenu(tela.titulo, () => abrirTela(botao, tela, modulo));
  return botao;
}

/**
 * Marca o módulo no menu principal, monta o submenu com as telas dele e abre a tela pedida
 * (ou a primeira, se não for informada ou não existir).
 * @param {string} modulo Chave do módulo em MENU_MODULOS.
 * @param {string} [tituloTela] Título da tela a abrir.
 * @returns {Promise<void>}
 */
async function abrirModulo(modulo, tituloTela) {
  document.querySelectorAll(SELETOR_ITENS_MODULO).forEach((botao) => {
    const ativo = botao.dataset.modulo === modulo;
    botao.classList.toggle(CLASSE_MODULO_ATIVO, ativo);
    botao.toggleAttribute("aria-current", ativo);
  });
  const botaoAtividades = document.getElementById("botao-atividades");
  botaoAtividades.classList.toggle("logo__botao--ativo", modulo === "atividades");
  botaoAtividades.toggleAttribute("aria-current", modulo === "atividades");
  moverIndicador();
  const telas = Object.hasOwn(MENU_MODULOS, modulo) ? MENU_MODULOS[modulo] : [];
  const botoes = telas.map((tela) => criarBotaoTela(tela, modulo));
  document.getElementById("menu-cadastros").replaceChildren(indicadorSubmenu, ...botoes);
  if (!botoes.length) {
    mostrarSubtelas({});
    return;
  }
  const indice = Math.max(0, telas.findIndex((tela) => tela.titulo === tituloTela));
  await abrirTela(botoes[indice], telas[indice], modulo);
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
 * Inicia o painel: exige login, monta cabeçalho e menus e reabre o módulo e a tela salvos.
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
  new ResizeObserver(moverIndicadorSubmenu).observe(document.getElementById("menu-cadastros"));
  // Cabeçalho ou submenu mudando de altura (quebra de linha, tema) muda onde o quadro começa
  const observarAltura = new ResizeObserver(ajustarAlturaQuadro);
  observarAltura.observe(document.querySelector(".cabecalho"));
  observarAltura.observe(document.getElementById("menu-cadastros"));
  observarAltura.observe(submenuSubtelas);
  window.addEventListener("resize", ajustarAlturaQuadro);
  const salvo = lerMenuSalvo();
  await abrirModulo(salvo?.modulo ?? MODULO_INICIAL, salvo?.tela);
}

iniciar();
