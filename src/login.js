// Tela de login: entra com e-mail e senha do Supabase Auth.
import { iniciarSeletorTema } from "./tema.js";
import "./estilos/temas.css";
import "./estilos/app.css";
import { supabase } from "./supabase.js";
import { usuarioLogado } from "./sessao.js";

const PAGINA_PAINEL = "/painel.html";
const TEXTO_ENTRANDO = "Entrando...";
const TEXTO_ENTRAR = "Entrar";
const MENSAGEM_CAMPOS = "Informe o e-mail e a senha.";

/**
 * Mostra ou esconde a mensagem de erro do formulário.
 * @param {string} texto Mensagem; vazio esconde.
 * @returns {void}
 */
function mostrarErro(texto) {
  const caixa = document.getElementById("mensagem-erro");
  caixa.textContent = texto;
  caixa.hidden = texto === "";
}

/**
 * Trata o envio do formulário: faz o login e abre o painel.
 * @param {SubmitEvent} evento Evento de envio.
 * @returns {Promise<void>}
 */
async function entrar(evento) {
  evento.preventDefault();
  const email = document.getElementById("email").value.trim();
  const senha = document.getElementById("senha").value;
  if (!email || !senha) return mostrarErro(MENSAGEM_CAMPOS);
  const botao = document.getElementById("botao-entrar");
  botao.disabled = true;
  botao.textContent = TEXTO_ENTRANDO;
  mostrarErro("");
  const { error } = await supabase.auth.signInWithPassword({ email, password: senha });
  botao.disabled = false;
  botao.textContent = TEXTO_ENTRAR;
  if (error) return mostrarErro(error.message);
  window.location.href = PAGINA_PAINEL;
}

/**
 * Alterna a senha entre oculta e visível e atualiza botão e ícone.
 * @param {HTMLButtonElement} botao Botão do olho.
 * @returns {void}
 */
function alternarSenha(botao) {
  const campo = document.getElementById("senha");
  const visivel = campo.type === "password";
  campo.type = visivel ? "text" : "password";
  botao.setAttribute("aria-pressed", String(visivel));
  botao.setAttribute("aria-label", visivel ? "Ocultar senha" : "Mostrar senha");
  botao.querySelector(".olho-aberto").hidden = visivel;
  botao.querySelector(".olho-riscado").hidden = !visivel;
}

/**
 * Inicia a página: tema, formulário e redirecionamento se já estiver logado.
 * @returns {Promise<void>}
 */
async function iniciar() {
  iniciarSeletorTema(document.getElementById("seletor-tema"));
  document.getElementById("form-login").addEventListener("submit", entrar);
  const botaoOlho = document.getElementById("botao-olho");
  botaoOlho.addEventListener("click", () => alternarSenha(botaoOlho));
  if (await usuarioLogado()) window.location.href = PAGINA_PAINEL;
}

iniciar();
