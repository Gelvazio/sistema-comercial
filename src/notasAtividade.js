// Notas dos alunos nas atividades (páginas atividades.html e atividades-vendas.html).
// No topo, ao lado do botão "Exportar em PDF", fica o combobox "Aluno:". Cada tabela de
// critérios da página é achada por  table.criterios[data-atividade="<idatividade>"]  (o
// data-atividade é o ID da atividade, ex.: SC-0212-AC; tabela sem ele é ignorada).
// A segunda coluna de cada critério recebe o status e, depois da tabela, a linha de nota:
//   Atende = 1 ponto · Atende parcialmente = 0,5 · Não atende = 0 (cada critério vale 1).
// Modo professor (VITE_PROFESSOR=true): lista de status editável; cada mudança grava a nota
//   do aluno na tabela notas. Modo aluno: só leitura; ao escolher o nome, mostra os status
//   (como texto) e a nota. Sem aluno escolhido, os status ficam vazios e a nota não aparece.
// Tabelas e SQL: src/notasAtividadeBanco.js e db/13-alunos-notas-GABARITO.sql.
import { supabase } from "./supabase.js";
import { isProfessor } from "./base.js";
import { carregarNotasDoAluno, gravarNota, listarAlunos } from "./notasAtividadeBanco.js";

const SELETOR_TABELAS = "table.criterios[data-atividade]";
const SELETOR_CABECALHO = ".pagina > header";
const ID_BOTAO_PDF = "botao-exportar-pdf";
const CHAVE_ALUNO = "sistema-comercial:aluno-das-notas";
const CLASSE_AVISO_ERRO = "nota-aviso--erro";

/** Status de cada critério e os pontos que ele vale. */
const STATUS_CRITERIO = [
  { pontos: 1, texto: "Atende" },
  { pontos: 0.5, texto: "Atende parcialmente" },
  { pontos: 0, texto: "Não atende" },
];

const AVISOS = {
  semLogin: "Entre no sistema para ver as notas.",
  semTabelaProfessor: "Rode db/13-alunos-notas-GABARITO.sql",
  semTabelaAluno: "Notas ainda não disponíveis.",
  semAlunos: "Nenhum aluno cadastrado.",
  carregando: "Carregando…",
  salvando: "Salvando…",
  salvo: "Salvo ✓",
  semAtividade: "Atividade não cadastrada na tabela atividade.",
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
 * Mostra um aviso (texto vazio apaga o aviso).
 * @param {HTMLElement} elemento Elemento do aviso.
 * @param {string} texto Texto do aviso.
 * @param {boolean} [ehErro] true pinta o aviso como erro.
 * @returns {void}
 */
function avisar(elemento, texto, ehErro = false) {
  elemento.textContent = texto;
  elemento.classList.toggle(CLASSE_AVISO_ERRO, ehErro);
}

/**
 * Formata pontos no padrão brasileiro (vírgula decimal): 4.5 vira "4,5".
 * @param {number} valor Pontos.
 * @returns {string} Texto formatado.
 */
function formatarPontos(valor) {
  return valor.toLocaleString("pt-BR", { maximumFractionDigits: 2 });
}

/**
 * Soma os pontos dos critérios; critério sem status não soma.
 * @param {Array<number|null>} pontos Pontos de cada critério.
 * @returns {number} Nota da atividade.
 */
function somarPontos(pontos) {
  return pontos.reduce((total, valor) => total + (valor ?? 0), 0);
}

/**
 * Devolve o ponto se for um dos valores aceitos (1, 0,5 ou 0); senão, null (sem status).
 * @param {*} valor Valor lido do banco.
 * @returns {number|null} Ponto válido ou null.
 */
function pontoValido(valor) {
  return STATUS_CRITERIO.some(({ pontos }) => pontos === valor) ? valor : null;
}

/**
 * Texto do status de um ponto ("Atende"...); vazio para critério sem status.
 * @param {number|null} ponto Ponto do critério.
 * @returns {string} Texto do status.
 */
function textoDoStatus(ponto) {
  return STATUS_CRITERIO.find(({ pontos }) => pontos === ponto)?.texto ?? "";
}

/**
 * Mensagem curta para o erro do banco; tabela inexistente vira o aviso do script.
 * @param {Error} erro Erro lançado pelo banco.
 * @param {boolean} professor true no modo professor.
 * @returns {string} Mensagem para a tela.
 */
function mensagemDoErro(erro, professor) {
  if (!/does not exist/i.test(erro.message)) return erro.message;
  return professor ? AVISOS.semTabelaProfessor : AVISOS.semTabelaAluno;
}

/**
 * Lê o id do último aluno escolhido (localStorage); sem localStorage, devolve vazio.
 * @returns {string} Id salvo ou "".
 */
function lerAlunoSalvo() {
  try {
    return window.localStorage.getItem(CHAVE_ALUNO) ?? "";
  } catch {
    return "";
  }
}

/**
 * Guarda o id do aluno escolhido para a próxima página (sem localStorage, só não lembra).
 * @param {string} valor Id do aluno ("" quando nenhum).
 * @returns {void}
 */
function guardarAluno(valor) {
  try {
    window.localStorage.setItem(CHAVE_ALUNO, valor);
  } catch {
    // Navegador sem localStorage (modo privado restrito): a escolha vale só nesta visita.
  }
}

/**
 * Cria a lista de status de um critério (professor): vazio mais as 3 opções.
 * @param {number} indice Posição do critério na tabela (começa em 0).
 * @returns {HTMLSelectElement} Campo de status.
 */
function criarCampoStatus(indice) {
  const campo = criar("select", "criterio-status__campo");
  campo.setAttribute("aria-label", `Status do critério ${indice + 1}`);
  campo.add(new Option("—", ""));
  STATUS_CRITERIO.forEach(({ pontos, texto }) => campo.add(new Option(texto, String(pontos))));
  return campo;
}

/**
 * Monta a segunda célula de um critério: o texto do status (sempre) e, no modo professor,
 * a lista de status (o texto só aparece na impressão).
 * @param {HTMLTableCellElement} celula Segunda célula da linha do critério.
 * @param {number} indice Posição do critério na tabela.
 * @param {boolean} professor true no modo professor.
 * @returns {{campo: HTMLSelectElement|null, texto: HTMLElement}} Elementos da célula.
 */
function montarCelulaStatus(celula, indice, professor) {
  celula.textContent = "";
  const texto = criar("span", "criterio-status__texto");
  const campo = professor ? criarCampoStatus(indice) : null;
  if (campo) celula.append(campo);
  celula.append(texto);
  return { campo, texto };
}

/**
 * Cria, depois da tabela, a linha "Nota: X de Y" (começa escondida) com o aviso de gravação.
 * @param {HTMLTableElement} tabela Tabela de critérios.
 * @returns {{linha: HTMLTableRowElement, nota: HTMLElement, aviso: HTMLElement}} Elementos.
 */
function montarLinhaNota(tabela) {
  const linha = tabela.createTBody().insertRow();
  linha.className = "criterios__nota";
  linha.hidden = true;
  const celula = linha.insertCell();
  celula.colSpan = 2;
  const nota = criar("strong", "criterios__nota-texto");
  const aviso = criar("span", "nota-aviso");
  aviso.setAttribute("role", "status");
  celula.append(nota, aviso);
  return { linha, nota, aviso };
}

/**
 * Monta os controles de uma tabela de critérios.
 * @param {HTMLTableElement} tabela Tabela com data-atividade.
 * @param {boolean} professor true no modo professor.
 * @returns {object} Bloco: idAtividade, pontos (um por critério), nota (null = sem nota),
 *   celulas, linhaNota e fila (gravações em ordem).
 */
function montarBloco(tabela, professor) {
  const linhas = Array.from(tabela.tBodies[0]?.rows ?? []).filter((l) => l.cells.length >= 2);
  tabela.classList.toggle("criterios--editavel", professor);
  const celulas = linhas.map((linha, indice) => {
    return montarCelulaStatus(linha.cells[1], indice, professor);
  });
  return {
    idAtividade: tabela.dataset.atividade,
    pontos: celulas.map(() => null),
    nota: null,
    celulas,
    linhaNota: montarLinhaNota(tabela),
    fila: Promise.resolve(),
  };
}

/**
 * Mostra, em cada critério, o status do bloco (lista no professor e texto no PDF/aluno).
 * @param {{pontos: Array<number|null>, celulas: Array<object>}} bloco Bloco da tabela.
 * @returns {void}
 */
function exibirStatus(bloco) {
  bloco.celulas.forEach(({ campo, texto }, indice) => {
    const ponto = bloco.pontos[indice];
    if (campo) campo.value = ponto === null ? "" : String(ponto);
    texto.textContent = textoDoStatus(ponto);
    texto.dataset.pontos = ponto === null ? "" : String(ponto);
  });
}

/**
 * Mostra a linha de nota: "Nota: 4,5 de 6", ou "ainda não avaliada" se não há nota gravada.
 * A linha só aparece com a nota do aluno já carregada.
 * @param {object} bloco Bloco da tabela.
 * @param {boolean} visivel true quando o aluno está escolhido e as notas foram carregadas.
 * @returns {void}
 */
function exibirNota(bloco, visivel) {
  const { linha, nota } = bloco.linhaNota;
  linha.hidden = !visivel;
  nota.textContent = bloco.nota === null
    ? "Nota: ainda não avaliada"
    : `Nota: ${formatarPontos(bloco.nota)} de ${formatarPontos(bloco.pontos.length)}`;
}

/**
 * Atualiza a tela de todas as tabelas: status, nota e lista de status (no modo professor só
 * liga com o aluno escolhido e as notas dele carregadas).
 * @param {{blocos: Array<object>, pronto: boolean}} estado Estado da página.
 * @returns {void}
 */
function renderizar(estado) {
  estado.blocos.forEach((bloco) => {
    exibirStatus(bloco);
    exibirNota(bloco, estado.pronto);
    bloco.celulas.forEach(({ campo }) => {
      if (campo) campo.disabled = !estado.pronto;
    });
  });
}

/**
 * Aplica ao bloco a nota gravada (ou limpa o bloco se o aluno não tem nota nessa atividade).
 * @param {object} bloco Bloco da tabela.
 * @param {{nota: number, criterios: Array}|undefined} gravada Linha da tabela notas.
 * @returns {void}
 */
function aplicarNotaGravada(bloco, gravada) {
  const salvos = Array.isArray(gravada?.criterios) ? gravada.criterios : [];
  bloco.pontos = bloco.pontos.map((_, indice) => pontoValido(salvos[indice]));
  bloco.nota = gravada ? Number(gravada.nota) : null;
}

/**
 * Tira do bloco a nota, os status e o aviso do aluno anterior.
 * @param {object} bloco Bloco da tabela.
 * @returns {void}
 */
function limparBloco(bloco) {
  aplicarNotaGravada(bloco, undefined);
  avisar(bloco.linhaNota.aviso, "");
}

/**
 * Grava a nota de um bloco (chamada em fila, uma por vez) e mostra o resultado.
 * @param {object} bloco Bloco da tabela.
 * @param {{idAluno: number, professor: boolean}} contexto Aluno da mudança e o modo.
 * @param {{nota: number, criterios: Array<number|null>}} dados Nota e pontos a gravar.
 * @returns {Promise<void>}
 */
async function salvarBloco(bloco, contexto, dados) {
  const { aviso } = bloco.linhaNota;
  avisar(aviso, AVISOS.salvando);
  try {
    const gravou = await gravarNota(contexto.idAluno, bloco.idAtividade, dados);
    avisar(aviso, gravou ? AVISOS.salvo : AVISOS.semAtividade, !gravou);
  } catch (erro) {
    avisar(aviso, mensagemDoErro(erro, contexto.professor), true);
  }
}

/**
 * Trata a troca do status de um critério: recalcula a nota, atualiza a tela e enfileira a
 * gravação (guarda uma cópia dos valores, para a ordem das gravações não se perder).
 * @param {{pronto: boolean, alunoId: number|null, professor: boolean}} estado Estado.
 * @param {object} bloco Bloco da tabela.
 * @param {number} indice Posição do critério que mudou.
 * @returns {void}
 */
function aoMudarStatus(estado, bloco, indice) {
  if (!estado.pronto) return;
  const valor = bloco.celulas[indice].campo.value;
  bloco.pontos[indice] = valor === "" ? null : Number(valor);
  bloco.nota = somarPontos(bloco.pontos);
  exibirStatus(bloco);
  exibirNota(bloco, true);
  const contexto = { idAluno: estado.alunoId, professor: estado.professor };
  const dados = { nota: bloco.nota, criterios: [...bloco.pontos] };
  bloco.fila = bloco.fila.then(() => salvarBloco(bloco, contexto, dados));
}

/**
 * Liga o evento de troca da lista de status de um critério.
 * @param {object} estado Estado da página.
 * @param {object} bloco Bloco da tabela.
 * @param {number} indice Posição do critério.
 * @returns {void}
 */
function ligarCampo(estado, bloco, indice) {
  bloco.celulas[indice].campo?.addEventListener("change", () => {
    aoMudarStatus(estado, bloco, indice);
  });
}

/**
 * Liga o evento de troca da lista de status de todos os critérios de todas as tabelas.
 * @param {object} estado Estado da página.
 * @returns {void}
 */
function ligarCampos(estado) {
  estado.blocos.forEach((bloco) => {
    bloco.celulas.forEach((_, indice) => ligarCampo(estado, bloco, indice));
  });
}

/**
 * Trata a escolha do aluno no combobox: limpa a tela, carrega as notas dele e mostra.
 * Uma escolha nova cancela o resultado de uma carga que ainda estava em andamento.
 * @param {object} estado Estado da página.
 * @returns {Promise<void>}
 */
async function aoEscolherAluno(estado) {
  const valor = estado.campoAluno.value;
  estado.alunoId = valor === "" ? null : Number(valor);
  estado.pronto = false;
  guardarAluno(valor);
  const versao = ++estado.versao;
  estado.blocos.forEach(limparBloco);
  avisar(estado.avisoAluno, "");
  renderizar(estado);
  if (estado.alunoId === null) return;
  avisar(estado.avisoAluno, AVISOS.carregando);
  try {
    const gravadas = await carregarNotasDoAluno(estado.alunoId);
    if (versao !== estado.versao) return;
    estado.blocos.forEach((bloco) => aplicarNotaGravada(bloco, gravadas.get(bloco.idAtividade)));
    estado.pronto = true;
    avisar(estado.avisoAluno, "");
    renderizar(estado);
  } catch (erro) {
    if (versao !== estado.versao) return;
    avisar(estado.avisoAluno, mensagemDoErro(erro, estado.professor), true);
  }
}

/**
 * Cria o combobox "Aluno:" e o coloca no cabeçalho, à direita do botão "Exportar em PDF".
 * @returns {{campo: HTMLSelectElement, aviso: HTMLElement}|null} Elementos (null se a página
 *   não tem cabeçalho nem botão do PDF).
 */
function montarComboboxAluno() {
  const botao = document.getElementById(ID_BOTAO_PDF);
  const cabecalho = document.querySelector(SELETOR_CABECALHO);
  if (!botao && !cabecalho) return null;
  const rotulo = criar("label", "aluno-nota");
  const campo = criar("select", "aluno-nota__campo");
  campo.add(new Option("Selecione…", ""));
  const aviso = criar("span", "nota-aviso");
  aviso.setAttribute("role", "status");
  rotulo.append(criar("span", "aluno-nota__rotulo", "Aluno:"), campo, aviso);
  if (botao) botao.after(rotulo);
  else cabecalho.append(rotulo);
  return { campo, aviso };
}

/**
 * Preenche o combobox com os alunos do banco e volta ao último aluno escolhido, se ele ainda
 * existe.
 * @param {object} estado Estado da página.
 * @returns {Promise<void>}
 */
async function carregarAlunos(estado) {
  const { campoAluno, avisoAluno } = estado;
  try {
    const alunos = await listarAlunos();
    alunos.forEach(({ id, nome }) => campoAluno.add(new Option(nome, String(id))));
    campoAluno.disabled = !alunos.length;
    if (!alunos.length) avisar(avisoAluno, AVISOS.semAlunos, true);
  } catch (erro) {
    avisar(avisoAluno, mensagemDoErro(erro, estado.professor), true);
    return;
  }
  campoAluno.value = lerAlunoSalvo();
  if (campoAluno.selectedIndex < 0) campoAluno.selectedIndex = 0;
  if (campoAluno.value !== "") await aoEscolherAluno(estado);
}

/**
 * Coloca o combobox de aluno no topo da página e a nota em cada tabela de critérios
 * (table.criterios[data-atividade]). Sem tabela de critérios, não faz nada. Sem usuário
 * logado, o combobox fica desligado com o aviso para entrar no sistema.
 * @returns {Promise<void>}
 */
export async function iniciarNotasAtividade() {
  const tabelas = Array.from(document.querySelectorAll(SELETOR_TABELAS));
  const combobox = tabelas.length ? montarComboboxAluno() : null;
  if (!combobox) return;
  const professor = isProfessor();
  const estado = {
    professor,
    alunoId: null,
    pronto: false,
    versao: 0,
    campoAluno: combobox.campo,
    avisoAluno: combobox.aviso,
    blocos: tabelas.map((tabela) => montarBloco(tabela, professor)),
  };
  renderizar(estado);
  combobox.campo.disabled = true;
  const { data } = await supabase.auth.getSession();
  if (!data?.session) {
    avisar(combobox.aviso, AVISOS.semLogin, true);
    return;
  }
  ligarCampos(estado);
  combobox.campo.addEventListener("change", () => aoEscolherAluno(estado));
  await carregarAlunos(estado);
}
