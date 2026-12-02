// Sessão do usuário: quem está logado, exigir login e sair.
import { supabase } from "./supabase.js";

const PAGINA_LOGIN = "/index.html";

/**
 * Busca o usuário logado.
 * @returns {Promise<object|null>} Usuário do Supabase Auth, ou null sem sessão.
 */
export async function usuarioLogado() {
  const { data } = await supabase.auth.getSession();
  return data?.session?.user ?? null;
}

/**
 * Garante que há usuário logado; sem sessão, volta para a tela de login.
 * @returns {Promise<object|null>} O usuário logado, ou null (e redireciona).
 */
export async function exigirLogin() {
  const usuario = await usuarioLogado();
  if (!usuario) {
    window.location.href = PAGINA_LOGIN;
    return null;
  }
  return usuario;
}

/**
 * Encerra a sessão e volta para o login.
 * @returns {Promise<void>}
 */
export async function sair() {
  await supabase.auth.signOut();
  window.location.href = PAGINA_LOGIN;
}
