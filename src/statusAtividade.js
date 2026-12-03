// Campo "Status" ao lado de cada atividade (páginas atividades*.html).
// Cada accordion de atividade tem um ID único (data-id-atividade). O aluno cadastra esse ID
// na tabela "atividade" do banco dele; o campo lê e grava o status nessa linha:
//   SELECT idatividade, status FROM atividade
//   UPDATE atividade SET status = '...' WHERE idatividade = '...'
import { executarSql, supabase } from "./supabase.js";
import { textoSql } from "./base.js";

const SELETOR_ATIVIDADES = "details.acordeao[data-id-atividade]";

/** Valores aceitos pela coluna status (CHECK da tabela) e o texto mostrado. */
const OPCOES_STATUS = [
  { valor: "PENDENTE", texto: "Pendente" },
  { valor: "EM ANDAMENTO", texto: "Em andamento" },
  { valor: "CONCLUIDA", texto: "Concluída" },
];

/** Cor de fundo do accordion: sem linha na tabela, com linha, com linha e concluída. */
const CLASSES_SITUACAO = {
  semVinculo: "acordeao--sem-vinculo",
  vinculada: "acordeao--vinculada",
  feita: "acordeao--feita",
};
const STATUS_FEITA = "CONCLUIDA";

const AVISOS = {
  copiado: "ID copiado ✓",
  semLogin: "Entre no sistema para salvar o status.",
  semTabela: "Crie a tabela atividade (Atividade de controle).",
  semId: "ID não cadastrado na tabela atividade.",
  salvando: "Salvando…",
  salvo: "Salvo ✓",
};

/**
 * Cria um elemento com classe e texto opcionais.
 * @param {string} tag Nome da tag.
 * @param {string} classe Classe CSS.
 * @param {string} [texto] Texto do elemento.
 * @returns {HTMLElement} Elemento criado.
 */
function criar(tag, classe, texto = "") {
  const elemento = document.createElement(tag);
  elemento.className = classe;
  elemento.textContent = texto;
  return elemento;
}

/**
 * Cria a lista de status com as opções da tabela.
 * @param {string} idAtividade ID da atividade (vai no nome acessível).
 * @returns {HTMLSelectElement} Campo de status.
 */
function criarCampoStatus(idAtividade) {
  const campo = criar("select", "status-atividade__campo");
  campo.setAttribute("aria-label", `Status da atividade ${idAtividade}`);
  OPCOES_STATUS.forEach(({ valor, texto }) => campo.add(new Option(texto, valor)));
  return campo;
}

/**
 * Pinta o fundo do accordion conforme a situação da atividade na tabela.
 * @param {{acordeao: HTMLDetailsElement}} controle Controle da atividade.
 * @param {"semVinculo"|"vinculada"|"feita"} situacao Situação da atividade.
 * @returns {void}
 */
function pintar(controle, situacao) {
  Object.entries(CLASSES_SITUACAO).forEach(([chave, classe]) => {
    controle.acordeao.classList.toggle(classe, chave === situacao);
  });
}

/**
 * Pinta pelo status gravado: concluída fica verde; as outras, azul.
 * @param {{acordeao: HTMLDetailsElement, campo: HTMLSelectElement}} controle Controle.
 * @returns {void}
 */
function pintarPeloStatus(controle) {
  pintar(controle, controle.campo.value === STATUS_FEITA ? "feita" : "vinculada");
}

/**
 * Cria o botão que copia o ID da atividade para a área de transferência.
 * @param {{id: string, aviso: HTMLElement}} controle Controle da atividade.
 * @returns {HTMLButtonElement} Botão de copiar.
 */
function criarBotaoCopiar(controle) {
  const botao = criar("button", "status-atividade__copiar", "⧉");
  botao.type = "button";
  botao.title = `Copiar o ID ${controle.id}`;
  botao.setAttribute("aria-label", botao.title);
  botao.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(controle.id);
      avisar(controle, AVISOS.copiado);
    } catch {
      avisar(controle, `Copie à mão: ${controle.id}`, true);
    }
  });
  return botao;
}

/**
 * Monta o ID, o botão de copiar e o campo de status no título (summary) do accordion.
 * Os cliques nele não abrem nem fecham o accordion. Começa vermelho (sem vínculo).
 * @param {HTMLDetailsElement} acordeao Accordion da atividade.
 * @returns {{id: string, acordeao: HTMLDetailsElement, campo: HTMLSelectElement,
 *   aviso: HTMLElement}} Controle criado.
 */
function montarControle(acordeao) {
  const id = acordeao.dataset.idAtividade;
  const caixa = criar("span", "status-atividade");
  const rotuloId = criar("span", "status-atividade__id", id);
  rotuloId.title = "ID da atividade: cadastre-o na coluna idatividade";
  const controle = { id, acordeao, campo: criarCampoStatus(id) };
  controle.aviso = criar("span", "status-atividade__aviso");
  controle.aviso.setAttribute("role", "status");
  caixa.append(rotuloId, criarBotaoCopiar(controle), controle.campo, controle.aviso);
  caixa.addEventListener("click", (evento) => evento.preventDefault());
  acordeao.querySelector(":scope > summary").append(caixa);
  pintar(controle, "semVinculo");
  return controle;
}

/**
 * Mostra um aviso ao lado do campo (vazio apaga o aviso).
 * @param {{aviso: HTMLElement}} controle Controle da atividade.
 * @param {string} texto Texto do aviso.
 * @param {boolean} [ehErro] true pinta o aviso como erro.
 * @returns {void}
 */
function avisar(controle, texto, ehErro = false) {
  controle.aviso.textContent = texto;
  controle.aviso.classList.toggle("status-atividade__aviso--erro", ehErro);
}

/**
 * Grava o status escolhido na linha da atividade; sem a linha, volta o valor anterior.
 * @param {{id: string, campo: HTMLSelectElement, aviso: HTMLElement}} controle Controle.
 * @returns {Promise<void>}
 */
async function salvarStatus(controle) {
  const { id, campo } = controle;
  const anterior = campo.dataset.salvo ?? OPCOES_STATUS[0].valor;
  avisar(controle, AVISOS.salvando);
  try {
    const sql = `UPDATE atividade SET status = ${textoSql(campo.value)}
      WHERE idatividade = ${textoSql(id)}`;
    const resultado = await executarSql(sql);
    if (!resultado?.linhas_afetadas) throw new Error(AVISOS.semId);
    campo.dataset.salvo = campo.value;
    pintarPeloStatus(controle);
    avisar(controle, AVISOS.salvo);
  } catch (erro) {
    campo.value = anterior;
    avisar(controle, erro.message, true);
  }
}

/**
 * Lê da tabela atividade o status de cada ID e preenche os campos.
 * @param {Array<{id: string, campo: HTMLSelectElement, aviso: HTMLElement}>} controles
 * @returns {Promise<void>}
 */
async function carregarStatus(controles) {
  let linhas;
  try {
    linhas = (await executarSql("SELECT idatividade, status FROM atividade")).dados ?? [];
  } catch {
    controles.forEach((controle) => avisar(controle, AVISOS.semTabela, true));
    return;
  }
  const statusPorId = new Map(linhas.map((linha) => [linha.idatividade, linha.status]));
  controles.forEach((controle) => {
    if (!statusPorId.has(controle.id)) return avisar(controle, AVISOS.semId, true);
    controle.campo.value = statusPorId.get(controle.id);
    controle.campo.dataset.salvo = controle.campo.value;
    pintarPeloStatus(controle);
  });
}

/**
 * Coloca o campo de status em cada atividade da página e liga o salvamento no banco.
 * Sem usuário logado, os campos ficam desligados com o aviso para entrar no sistema.
 * @returns {Promise<void>}
 */
export async function iniciarStatusAtividades() {
  const acordeoes = Array.from(document.querySelectorAll(SELETOR_ATIVIDADES));
  const controles = acordeoes.map(montarControle);
  if (!controles.length) return;
  const { data } = await supabase.auth.getSession();
  if (!data?.session) {
    controles.forEach((controle) => {
      controle.campo.disabled = true;
      avisar(controle, AVISOS.semLogin, true);
    });
    return;
  }
  controles.forEach((controle) => {
    controle.campo.addEventListener("change", () => salvarStatus(controle));
  });
  await carregarStatus(controles);
}
