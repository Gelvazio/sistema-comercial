// Modais do sistema, feitos com <dialog> (fundo escurecido, Esc fecha, foco preso no modal).
// confirmar(): pergunta Sim/Não antes de incluir, alterar ou excluir.
// criarModal(): caixa vazia para colocar um formulário de cadastro.
import "./estilos/modal.css";

/**
 * Cria o <dialog> com título e botão de fechar (✕), já ligado ao documento.
 * @param {string} titulo Título mostrado no topo do modal.
 * @param {string} classeExtra Classe a mais (ex.: "modal--confirmacao").
 * @returns {{ dialogo: HTMLDialogElement, corpo: HTMLElement, titulo: HTMLElement }} Partes.
 */
export function criarModal(titulo, classeExtra = "") {
  const dialogo = document.createElement("dialog");
  dialogo.className = `modal ${classeExtra}`.trim();
  const topo = document.createElement("header");
  topo.className = "modal__topo";
  const elementoTitulo = document.createElement("h3");
  elementoTitulo.textContent = titulo;
  const fechar = document.createElement("button");
  fechar.type = "button";
  fechar.className = "modal__fechar";
  fechar.textContent = "✕";
  fechar.setAttribute("aria-label", "Fechar");
  fechar.addEventListener("click", () => dialogo.close());
  topo.append(elementoTitulo, fechar);
  const corpo = document.createElement("div");
  corpo.className = "modal__corpo";
  dialogo.append(topo, corpo);
  document.body.append(dialogo);
  return { dialogo, corpo, titulo: elementoTitulo };
}

/**
 * Cria um botão do modal de confirmação.
 * @param {string} texto Texto do botão.
 * @param {string} classe Classes CSS.
 * @param {string} valor Valor devolvido ao fechar (returnValue do dialog).
 * @returns {HTMLButtonElement} Botão.
 */
function botaoConfirmacao(texto, classe, valor) {
  const botao = document.createElement("button");
  botao.className = classe;
  botao.textContent = texto;
  botao.value = valor;
  return botao;
}

/**
 * Abre o modal de confirmação e espera a resposta.
 * @param {{ titulo: string, mensagem: string, textoOk?: string, perigo?: boolean }} opcoes
 *   Texto do modal; perigo pinta o botão de confirmar de vermelho (excluir).
 * @returns {Promise<boolean>} true se o usuário confirmou.
 */
export function confirmar({ titulo, mensagem, textoOk = "Confirmar", perigo = false }) {
  const { dialogo, corpo } = criarModal(titulo, "modal--confirmacao");
  const texto = document.createElement("p");
  texto.textContent = mensagem;
  const formulario = document.createElement("form");
  formulario.method = "dialog";
  formulario.className = "modal__botoes";
  const classeOk = perigo ? "botao botao--perigo-cheio" : "botao botao--primario";
  formulario.append(
    botaoConfirmacao("Cancelar", "botao", "nao"),
    botaoConfirmacao(textoOk, classeOk, "sim"),
  );
  corpo.append(texto, formulario);
  return new Promise((resolver) => {
    dialogo.addEventListener("close", () => {
      resolver(dialogo.returnValue === "sim");
      dialogo.remove();
    }, { once: true });
    dialogo.showModal();
    formulario.lastElementChild.focus();
  });
}
