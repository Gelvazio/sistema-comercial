// Tarefa de cada atividade: lê e grava a coluna atividade.tarefa (jsonb, ver db/06).
// Uma chave por tela de cadastro, cada tela com os 4 textos SQL:
//   {"Produto": {"insert": "...", "update": "...", "consulta": "...", "delete": "..."}}
import { executarSql } from "./supabase.js";
import { textoSql } from "./base.js";

const CHAVES_SQL = ["insert", "update", "consulta", "delete"];
const AVISOS = {
  semId: "Informe o ID da atividade.",
  semTela: "Informe o nome da tela.",
  semAtividade: "Atividade não encontrada na tabela atividade.",
};

/**
 * Monta o objeto da tela com os 4 textos SQL; o que faltar vira texto vazio.
 * @param {{insert?: string, update?: string, consulta?: string, delete?: string}} sqls
 *   Textos SQL digitados para a tela.
 * @returns {{insert: string, update: string, consulta: string, delete: string}} Objeto da tela.
 */
function montarTela(sqls) {
  const tela = {};
  for (const chave of CHAVES_SQL) tela[chave] = String(sqls?.[chave] ?? "");
  return tela;
}

/**
 * Diz se o valor é um objeto simples (não nulo e não lista).
 * @param {*} valor Valor a conferir.
 * @returns {boolean} true quando é um objeto simples.
 */
function ehObjeto(valor) {
  return valor !== null && typeof valor === "object" && !Array.isArray(valor);
}

/**
 * Devolve o JSON já como objeto: aceita o objeto pronto ou o texto JSON.
 * @param {*} valor Valor da coluna tarefa como veio do banco.
 * @returns {*} O objeto, ou null quando o texto não é um JSON válido.
 */
function lerJson(valor) {
  if (typeof valor !== "string") return valor;
  try {
    return JSON.parse(valor);
  } catch {
    return null;
  }
}

/**
 * Lê as tarefas (telas e seus 4 SQL) de uma atividade. Devolve {} só quando a atividade
 * não tem tarefa (sem ID, sem linha, coluna nula ou vazia); erro do banco é propagado,
 * para quem chama não confundir falha de leitura com "nada gravado".
 * @param {string} idatividade ID da atividade (ex.: "SC-0212-A0").
 * @returns {Promise<Object<string, {insert: string, update: string, consulta: string,
 *   delete: string}>>} Objeto com uma chave por tela, ou {}.
 * @throws {Error} Erro do banco ao ler a coluna tarefa.
 */
export async function lerTarefas(idatividade) {
  const idSql = textoSql(idatividade);
  if (!idSql) return {};
  const resultado = await executarSql(
    `SELECT tarefa FROM atividade WHERE idatividade = ${idSql}`);
  const tarefa = lerJson(resultado?.dados?.[0]?.tarefa);
  return ehObjeto(tarefa) ? tarefa : {};
}

/**
 * Grava os 4 SQL de uma tela na atividade, trocando só a chave da tela dentro de tarefa
 * (as outras telas ficam como estão). O JSON e o nome da tela vão como literais SQL
 * seguros (textoSql dobra as aspas simples), pois executarSql recebe um único texto.
 * @param {string} idatividade ID da atividade (ex.: "SC-0212-A0").
 * @param {string} nomeTela Nome da tela, usado como chave (ex.: "Produto").
 * @param {{insert?: string, update?: string, consulta?: string, delete?: string}} sqls
 *   Os 4 textos SQL da tela; o que faltar é gravado como texto vazio.
 * @returns {Promise<{insert: string, update: string, consulta: string, delete: string}>}
 *   O objeto da tela como foi gravado.
 * @throws {Error} Sem ID ou nome da tela, atividade inexistente ou erro do banco.
 */
export async function salvarTarefa(idatividade, nomeTela, sqls) {
  const idSql = textoSql(idatividade);
  const nomeSql = textoSql(nomeTela);
  if (!idSql) throw new Error(AVISOS.semId);
  if (!nomeSql) throw new Error(AVISOS.semTela);
  const tela = montarTela(sqls);
  const telaSql = textoSql(JSON.stringify(tela));
  const resultado = await executarSql(`UPDATE atividade
    SET tarefa = coalesce(tarefa, '{}'::jsonb)
      || jsonb_build_object(${nomeSql}::text, ${telaSql}::jsonb)
    WHERE idatividade = ${idSql}`);
  if (!resultado?.linhas_afetadas) throw new Error(AVISOS.semAtividade);
  return tela;
}
