// Tema de cores (igual ao projeto Aulas SENAI): salvo em localStorage["tema"] e
// aplicado em <html data-tema="...">. Importar este arquivo já aplica o tema salvo.

const CHAVE_TEMA = "tema";
const TEMA_PADRAO = "senai";
const TEMAS = [
  "escuro", "roxo", "tech", "youtube", "futurista", "profissional",
  "rosa", "lilas", "violeta", "laranja", "senai",
];
const TEXTO_BOTAO = "🎨 Tema";

/**
 * Lê o tema salvo; se não houver ou for inválido, devolve o padrão.
 * @returns {string} Nome do tema.
 */
function temaSalvo() {
  const salvo = localStorage.getItem(CHAVE_TEMA);
  return TEMAS.includes(salvo) ? salvo : TEMA_PADRAO;
}

/**
 * Aplica o tema na página e grava a escolha.
 * @param {string} nome Nome do tema.
 * @returns {void}
 */
function aplicarTema(nome) {
  document.documentElement.setAttribute("data-tema", nome);
  localStorage.setItem(CHAVE_TEMA, nome);
}

/**
 * Cria um item da lista suspensa de temas.
 * @param {string} nome Nome do tema.
 * @param {HTMLElement} lista Lista que será fechada ao escolher.
 * @returns {HTMLLIElement} Item pronto.
 */
function criarOpcaoTema(nome, lista) {
  const item = document.createElement("li");
  const opcao = document.createElement("button");
  opcao.type = "button";
  opcao.className = "seletor-tema__opcao";
  opcao.textContent = nome;
  opcao.addEventListener("click", () => {
    aplicarTema(nome);
    lista.hidden = true;
  });
  item.append(opcao);
  return item;
}

/**
 * Monta o botão "🎨 Tema" com a lista suspensa dentro do elemento informado.
 * @param {HTMLElement} elementoContainer Onde o seletor será colocado.
 * @returns {void}
 */
export function iniciarSeletorTema(elementoContainer) {
  const botao = document.createElement("button");
  botao.type = "button";
  botao.className = "botao seletor-tema__botao";
  botao.textContent = TEXTO_BOTAO;
  const lista = document.createElement("ul");
  lista.className = "seletor-tema__lista";
  lista.hidden = true;
  TEMAS.forEach((nome) => lista.append(criarOpcaoTema(nome, lista)));
  botao.addEventListener("click", () => {
    lista.hidden = !lista.hidden;
  });
  elementoContainer.append(botao, lista);
}

aplicarTema(temaSalvo());
