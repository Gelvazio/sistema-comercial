// Conexão com o Supabase e execução de SQL pela função executa_sql_autenticado.
import { createClient } from "@supabase/supabase-js";

const URL_SUPABASE = import.meta.env.VITE_SUPABASE_URL;
const CHAVE_ANON = import.meta.env.VITE_SUPABASE_ANON_KEY;
const FUNCAO_SQL = "executa_sql_autenticado";

export const supabase = createClient(URL_SUPABASE, CHAVE_ANON);

/**
 * Executa um comando SQL no banco (só funciona com usuário logado).
 * @param {string} sql Um único comando SQL.
 * @returns {Promise<object>} Consulta: {tipo, linhas, dados}; comando: {tipo, comando,
 *   linhas_afetadas}.
 * @throws {Error} Com a mensagem do banco quando o SQL falha.
 */
export async function executarSql(sql) {
  const { data, error } = await supabase.rpc(FUNCAO_SQL, { p_sql: sql });
  if (error) throw new Error(error.message);
  return data;
}
