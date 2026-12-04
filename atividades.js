/**
 * Página de atividades do sistema-comercial: botão que exporta a atividade em PDF, campo
 * Status ao lado de cada atividade (salvo na tabela atividade do aluno) e combobox de aluno
 * com a nota de cada atividade (src/notasAtividade.js).
 * Usa a impressão do navegador ("Salvar como PDF"); o CSS de impressão esconde o botão.
 */
import { iniciarStatusAtividades } from "./src/statusAtividade.js";
import { iniciarNotasAtividade } from "./src/notasAtividade.js";
import { iniciarPdfSenai } from "./src/pdfSenai.js";


/**
 * Monta o INSERT da tabela atividade com as linhas da tabela "IDs das atividades"
 * (colunas: idatividade, descrição e data dd-mm-aaaa, que vira aaaa-mm-dd).
 * @param {HTMLTableElement} tabela Tabela dos IDs.
 * @returns {string} Comando INSERT completo.
 */
function montarInsertAtividades(tabela) {
  const aspas = (texto) => `'${texto.trim().replaceAll("'", "''")}'`;
  const valores = Array.from(tabela.tBodies[0].rows).map((linha) => {
    const [id, descricao, data] = Array.from(linha.cells, (celula) => celula.textContent);
    const dataIso = data.trim().split("-").reverse().join("-");
    return `  (${aspas(id)}, ${aspas(descricao)}, ${aspas(dataIso)})`;
  });
  const cabecalho = "INSERT INTO atividade (idatividade, descricao, dataentrega) VALUES";
  return `${cabecalho}\n${valores.join(",\n")};`;
}

/**
 * Liga o botão "⧉ INSERT", que copia o INSERT das atividades para a área de transferência.
 * @returns {void}
 */
function iniciarBotaoCopiarInsert() {
  const botao = document.getElementById("botao-copiar-insert");
  const tabela = document.getElementById("tabela-ids-atividades");
  const aviso = document.getElementById("aviso-copiar-insert");
  if (!botao || !tabela) return;
  botao.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(montarInsertAtividades(tabela));
      aviso.textContent = "INSERT copiado ✓ — cole no SQL Editor do Supabase.";
    } catch {
      aviso.textContent = "Não foi possível copiar; selecione o texto da tabela.";
    }
  });
}

/**
 * Inicia os recursos da página: cabeçalho SENAI, botão de PDF, status das atividades e notas.
 * @returns {void}
 */
function iniciarPagina() {
  iniciarPdfSenai();
  iniciarStatusAtividades();
  iniciarNotasAtividade();
  iniciarBotaoCopiarInsert();
}

document.addEventListener("DOMContentLoaded", iniciarPagina);
