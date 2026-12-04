// Acesso ao banco das notas dos alunos nas atividades (tabelas aluno, notas e atividade).
// Script das tabelas: db/13-alunos-notas-GABARITO.sql (só o professor tem).
//   SELECT id, nome FROM aluno ORDER BY nome
//   SELECT n.nota, n.criterios, a.idatividade FROM notas n JOIN atividade a ... WHERE ...
//   INSERT INTO notas ... SELECT ... FROM atividade a WHERE a.idatividade = '...'
//     ON CONFLICT (id_aluno, id_atividade) DO UPDATE ...
// Todo valor entra no SQL por textoSql/numeroSql (src/base.js).
import { executarSql } from "./supabase.js";
import { numeroSql, textoSql } from "./base.js";

/**
 * Lista os alunos cadastrados, em ordem alfabética.
 * @returns {Promise<Array<{id: number, nome: string}>>} Alunos (vazio se não houver nenhum).
 * @throws {Error} Com a mensagem do banco (ex.: tabela aluno inexistente).
 */
export async function listarAlunos() {
  const resultado = await executarSql("SELECT id, nome FROM aluno ORDER BY nome");
  return resultado.dados ?? [];
}

/**
 * Carrega as notas já gravadas de um aluno, uma por atividade.
 * @param {number} idAluno Id do aluno na tabela aluno.
 * @returns {Promise<Map<string, {nota: number, criterios: Array<number|null>}>>} Nota e
 *   pontos de cada critério, pelo idatividade (ex.: "SC-0212-AC").
 * @throws {Error} Com a mensagem do banco (ex.: tabela notas inexistente).
 */
export async function carregarNotasDoAluno(idAluno) {
  const resultado = await executarSql(`SELECT n.nota, n.criterios, a.idatividade
    FROM notas n JOIN atividade a ON a.id = n.id_atividade
    WHERE n.id_aluno = ${numeroSql(idAluno)}`);
  const linhas = resultado.dados ?? [];
  return new Map(linhas.map((linha) => [linha.idatividade, linha]));
}

/**
 * Grava (insere ou atualiza) a nota de um aluno em uma atividade.
 * @param {number} idAluno Id do aluno na tabela aluno.
 * @param {string} idAtividade Coluna idatividade da tabela atividade (ex.: "SC-0212-AC").
 * @param {{nota: number, criterios: Array<number|null>}} dados Nota (soma dos pontos) e o
 *   ponto de cada critério, na ordem da tabela de critérios.
 * @returns {Promise<boolean>} false quando a atividade não está na tabela atividade.
 * @throws {Error} Com a mensagem do banco quando o SQL falha.
 */
export async function gravarNota(idAluno, idAtividade, dados) {
  const criterios = textoSql(JSON.stringify(dados.criterios));
  const resultado = await executarSql(`INSERT INTO notas (id_aluno, id_atividade, nota, criterios)
    SELECT ${numeroSql(idAluno)}, a.id, ${numeroSql(dados.nota)}, ${criterios}::jsonb
    FROM atividade a WHERE a.idatividade = ${textoSql(idAtividade)}
    ON CONFLICT (id_aluno, id_atividade)
    DO UPDATE SET nota = EXCLUDED.nota, criterios = EXCLUDED.criterios`);
  return Boolean(resultado?.linhas_afetadas);
}
