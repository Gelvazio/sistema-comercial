// Campo "Status" ao lado de cada atividade (páginas atividades*.html).
// Cada accordion de atividade tem um ID único (data-id-atividade). O aluno cadastra esse ID
// na tabela "atividade" do banco dele; o campo lê e grava o status nessa linha:
//   SELECT idatividade, status FROM atividade
//   UPDATE atividade SET status = '...' WHERE idatividade = '...'
// O botão "Atualizar" só fica habilitado quando o ID ainda não está na tabela; ao clicar,
// insere a atividade (descrição = título do accordion, data de entrega = DDMM do ID):
//   INSERT INTO atividade (idatividade, descricao, dataentrega) SELECT ... WHERE NOT EXISTS (...)
import { executarSql, supabase } from "./supabase.js";
import { textoSql } from "./base.js";
import { iniciarFiltroStatus } from "./filtroStatusAtividade.js";

/** Filtro de status do cabeçalho; reaplicado quando um status muda ou uma atividade entra. */
let filtro = { aplicar: () => {}, ligar: () => {} };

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
  inserindo: "Inserindo…",
  inserida: "Atividade inserida no banco ✓",
};

/** ID no formato SC-DDMM-XX: o DDMM é a data de entrega (dia e mês, no ano atual). */
const DATA_NO_ID = /^[A-Z]+-(\d{2})(\d{2})-/;
const TAMANHO_DESCRICAO = 200;
/** Botão Atualizar de atividade que já está no banco: fundo verde claro e desligado. */
const CLASSE_NO_BANCO = "status-atividade__atualizar--no-banco";

/**
 * Liga o botão Atualizar (amarelo piscando, atividade fora do banco) ou o desliga como
 * "já no banco" (verde claro).
 * @param {{atualizar: HTMLButtonElement}} controle Controle da atividade.
 * @param {boolean} estaNoBanco true quando o ID já está na tabela atividade.
 * @returns {void}
 */
function marcarNoBanco(controle, estaNoBanco) {
  controle.atualizar.disabled = estaNoBanco;
  controle.atualizar.classList.toggle(CLASSE_NO_BANCO, estaNoBanco);
  controle.atualizar.title = estaNoBanco
    ? `A atividade ${controle.id} já está na tabela atividade`
    : `Inserir a atividade ${controle.id} na tabela atividade`;
}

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
 * Data de entrega da atividade (aaaa-mm-dd), tirada do DDMM do ID, no ano atual.
 * ID fora do formato SC-DDMM-XX usa a data de hoje.
 * @param {string} id ID da atividade (ex.: "SC-0212-A0" → 02/12).
 * @returns {string} Data no formato do campo date do banco.
 */
function dataEntregaDoId(id) {
  const hoje = new Date();
  const doisDigitos = (valor) => String(valor).padStart(2, "0");
  const [, dia, mes] = id.match(DATA_NO_ID)
    ?? [null, doisDigitos(hoje.getDate()), doisDigitos(hoje.getMonth() + 1)];
  return `${hoje.getFullYear()}-${mes}-${dia}`;
}

/**
 * Descrição da atividade: o texto do título (h2) do accordion, sem espaços repetidos.
 * @param {HTMLDetailsElement} acordeao Accordion da atividade.
 * @returns {string} Descrição com no máximo o tamanho da coluna.
 */
function descricaoDoAcordeao(acordeao) {
  const titulo = acordeao.querySelector(":scope > summary h2") ?? acordeao.querySelector("summary");
  return titulo.textContent.replace(/\s+/g, " ").trim().slice(0, TAMANHO_DESCRICAO);
}

/**
 * Cria o botão "Atualizar", que insere a atividade na tabela. Começa desligado: só liga
 * depois de confirmar no banco que o ID ainda não existe.
 * @param {object} controle Controle da atividade.
 * @returns {HTMLButtonElement} Botão Atualizar.
 */
function criarBotaoAtualizar(controle) {
  const botao = criar("button", "status-atividade__atualizar", "Atualizar");
  botao.type = "button";
  botao.disabled = true;
  botao.title = `Inserir a atividade ${controle.id} na tabela atividade`;
  botao.addEventListener("click", () => inserirAtividade(controle));
  return botao;
}

/**
 * Monta o botão Atualizar, o ID, o botão de copiar e o campo de status no título (summary)
 * do accordion. Os cliques nele não abrem nem fecham o accordion. Começa vermelho (sem
 * vínculo).
 * @param {HTMLDetailsElement} acordeao Accordion da atividade.
 * @returns {{id: string, acordeao: HTMLDetailsElement, campo: HTMLSelectElement,
 *   atualizar: HTMLButtonElement, aviso: HTMLElement}} Controle criado.
 */
function montarControle(acordeao) {
  const id = acordeao.dataset.idAtividade;
  const caixa = criar("span", "status-atividade");
  const rotuloId = criar("span", "status-atividade__id", id);
  rotuloId.title = "ID da atividade: cadastre-o na coluna idatividade";
  const controle = { id, acordeao, campo: criarCampoStatus(id) };
  controle.atualizar = criarBotaoAtualizar(controle);
  controle.aviso = criar("span", "status-atividade__aviso");
  controle.aviso.setAttribute("role", "status");
  caixa.append(controle.atualizar, rotuloId, criarBotaoCopiar(controle), controle.campo,
    controle.aviso);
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
    filtro.aplicar();
  } catch (erro) {
    campo.value = anterior;
    avisar(controle, erro.message, true);
  }
}

/**
 * Insere a atividade na tabela (só se o ID ainda não existe) com o status padrão do banco
 * (PENDENTE) e passa a mostrá-la como vinculada. Erro do banco religa o botão.
 * @param {{id: string, acordeao: HTMLDetailsElement, campo: HTMLSelectElement,
 *   atualizar: HTMLButtonElement, aviso: HTMLElement}} controle Controle da atividade.
 * @returns {Promise<void>}
 */
async function inserirAtividade(controle) {
  const { id, campo, atualizar } = controle;
  atualizar.disabled = true;
  avisar(controle, AVISOS.inserindo);
  try {
    const sql = `INSERT INTO atividade (idatividade, descricao, dataentrega)
      SELECT ${textoSql(id)}, ${textoSql(descricaoDoAcordeao(controle.acordeao))},
        ${textoSql(dataEntregaDoId(id))}::date
      WHERE NOT EXISTS (SELECT 1 FROM atividade WHERE idatividade = ${textoSql(id)})`;
    await executarSql(sql);
    const linhas = (await executarSql(`SELECT status FROM atividade
      WHERE idatividade = ${textoSql(id)}`)).dados ?? [];
    if (!linhas.length) throw new Error(AVISOS.semId);
    campo.value = linhas[0].status;
    campo.dataset.salvo = campo.value;
    pintarPeloStatus(controle);
    marcarNoBanco(controle, true);
    avisar(controle, AVISOS.inserida);
    filtro.aplicar();
  } catch (erro) {
    atualizar.disabled = false;
    avisar(controle, erro.message, true);
  }
}

/**
 * Lê da tabela atividade o status de cada ID e preenche os campos. O botão Atualizar só
 * liga nas atividades cujo ID não está na tabela.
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
    const estaNoBanco = statusPorId.has(controle.id);
    marcarNoBanco(controle, estaNoBanco);
    if (!estaNoBanco) return avisar(controle, AVISOS.semId, true);
    controle.campo.value = statusPorId.get(controle.id);
    controle.campo.dataset.salvo = controle.campo.value;
    pintarPeloStatus(controle);
  });
  filtro.ligar();
}

/**
 * Coloca o campo de status em cada atividade da página, o filtro de status no cabeçalho e
 * liga o salvamento no banco. Sem usuário logado, os campos e o filtro ficam desligados com
 * o aviso para entrar no sistema.
 * @returns {Promise<void>}
 */
export async function iniciarStatusAtividades() {
  const acordeoes = Array.from(document.querySelectorAll(SELETOR_ATIVIDADES));
  const controles = acordeoes.map(montarControle);
  if (!controles.length) return;
  filtro = iniciarFiltroStatus(controles);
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
