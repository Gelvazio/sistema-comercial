// Telas do Financeiro em HTML (contas a pagar, contas a receber e caixa) e as de Compras sem
// itens (tabela de preço e avaliação de fornecedor), abertas dentro do painel.
// A tela é uma consulta (filtros + tabela); incluir e alterar abrem o formulário num modal e
// incluir, alterar e excluir pedem confirmação. Os registros ficam no banco: o texto do SQL de
// cada ação vem de src/aluno/<módulo>/<tela>.js (ou de src/professor/..., no modo professor) e
// é executado por executarSql, igual aos cadastros.
// <body data-tipo="contas"> soma em aberto, pago e vencido; data-tipo="caixa" calcula o saldo;
// data-tipo="lista" conta os lançamentos e tira a média dos campos com data-nota.
import "../tema.js";
import "../estilos/temas.css";
import "../estilos/app.css";
import { caminhoArquivoAluno, carregarTela, telaDaPagina } from "../base.js";
import { confirmar, criarModal } from "../modal.js";
import { criarConsulta } from "../consulta/consulta.js";
import { executarSql } from "../supabase.js";
import { carregarComboboxDoBanco } from "./opcoesBanco.js";
import {
  completarLinhas, lerDados, montarColunas, montarFiltrosFixos, preencherFormulario,
} from "./lancamentosCampos.js";
import { atualizarResumo } from "./lancamentosResumo.js";

const TIPO_TELA = document.body.dataset.tipo;
// Ações que mudam linhas já existentes: 0 linhas afetadas quase sempre é um WHERE errado.
const ACOES_COM_WHERE = ["atualizar", "excluir"];

/**
 * Nomes das quatro funções de SQL que o arquivo da tela precisa exportar.
 * @param {string} singular Final do nome de inserir, atualizar e excluir (ex.: "ContaPagar").
 * @param {string} plural Final do nome de listar (ex.: "ContasPagar").
 * @returns {{ inserir: string, listar: string, atualizar: string, excluir: string }} Nomes.
 */
function nomesDasFuncoes(singular, plural) {
  return {
    inserir: `inserir${singular}`,
    listar: `listar${plural}`,
    atualizar: `atualizar${singular}`,
    excluir: `excluir${singular}`,
  };
}

/** Funções de SQL de cada tela, pelo nome do arquivo da página (sem ".html"). */
const FUNCOES_DAS_TELAS = {
  "contas-pagar": nomesDasFuncoes("ContaPagar", "ContasPagar"),
  "contas-receber": nomesDasFuncoes("ContaReceber", "ContasReceber"),
  caixa: nomesDasFuncoes("LancamentoCaixa", "LancamentosCaixa"),
  "avaliacao-fornecedor": nomesDasFuncoes("AvaliacaoFornecedor", "AvaliacoesFornecedor"),
  "tabela-preco-fornecedor": nomesDasFuncoes("PrecoFornecedor", "PrecosFornecedor"),
};

/**
 * Mostra o aviso da tela (fora do modal).
 * @param {string} texto Texto do aviso.
 * @param {boolean} [ehErro] true pinta o aviso como erro; o padrão é sucesso.
 * @returns {void}
 */
function avisar(texto, ehErro = false) {
  const aviso = document.getElementById("aviso");
  aviso.className = `mensagem ${ehErro ? "mensagem--erro" : "mensagem--sucesso"}`;
  aviso.textContent = texto;
  aviso.hidden = false;
}

/**
 * Mostra (ou, sem texto, apenas remove) a mensagem de erro dentro do modal do formulário.
 * @param {object} tela Estado da tela.
 * @param {string} [texto] Texto do erro; vazio apenas limpa.
 * @returns {void}
 */
function mostrarErroNoModal(tela, texto = "") {
  const { corpo } = tela.modal;
  corpo.querySelector(".mensagem--erro")?.remove();
  if (!texto) return;
  const erro = document.createElement("p");
  erro.className = "mensagem mensagem--erro";
  erro.textContent = texto;
  corpo.append(erro);
}

/**
 * Pede ao arquivo da tela (aluno ou professor) o texto do SQL da ação e o executa no banco.
 * @param {object} tela Estado da tela (módulo, nome e funções de SQL da página).
 * @param {"inserir"|"listar"|"atualizar"|"excluir"} acao Ação a executar.
 * @param {*} [argumento] Dados do formulário (inserir, atualizar) ou o id (excluir).
 * @returns {Promise<object>} Resposta do banco: { dados } na consulta; { linhas_afetadas }.
 * @throws {Error} Se a função do aluno ainda devolve "" ou se o banco recusa o comando.
 */
async function executarAcao(tela, acao, argumento) {
  const nomeFuncao = tela.funcoes[acao];
  const caminho = caminhoArquivoAluno(tela.modulo, tela.nome);
  if (!nomeFuncao) throw new Error(`A tela ${tela.nome} não tem funções de SQL configuradas.`);
  const arquivo = await carregarTela(tela.modulo, tela.nome);
  if (typeof arquivo[nomeFuncao] !== "function") {
    throw new Error(`Falta a função ${nomeFuncao} em ${caminho}`);
  }
  const sql = arquivo[nomeFuncao](argumento);
  if (!sql) throw new Error(`Escreva o SQL de ${nomeFuncao} em ${caminho}`);
  const resultado = await executarSql(sql);
  if (ACOES_COM_WHERE.includes(acao) && resultado.linhas_afetadas === 0) {
    throw new Error("O comando rodou, mas nenhuma linha foi afetada. Confira o WHERE pelo id.");
  }
  return resultado;
}

/**
 * Lista os lançamentos no banco (espera os combobox carregarem, para a consulta mostrar o
 * texto das opções e não o código) e completa cada linha com valor final e média.
 * @param {object} tela Estado da tela.
 * @returns {Promise<object[]>} Linhas para a consulta.
 */
async function carregarLinhas(tela) {
  await tela.comboboxProntos;
  const resultado = await executarAcao(tela, "listar");
  return completarLinhas(tela.formulario, resultado.dados ?? []);
}

/**
 * Abre o formulário no modal: vazio para incluir ou preenchido com o registro para alterar.
 * Na alteração espera o combobox do banco carregar antes de escolher as opções.
 * @param {object} tela Estado da tela (formulário, modal, combobox).
 * @param {object|null} registro Registro a alterar, ou nulo para incluir.
 * @returns {Promise<void>}
 */
async function abrirFormulario(tela, registro) {
  document.getElementById("aviso").hidden = true;
  mostrarErroNoModal(tela);
  tela.modal.titulo.textContent = `${registro ? "Alterar" : "Incluir"} ${tela.titulo}`;
  tela.editandoId = registro ? registro.id : null;
  tela.formulario.reset();
  if (registro) {
    await tela.comboboxProntos;
    preencherFormulario(tela.formulario, registro);
  }
  if (!tela.modal.dialogo.open) tela.modal.dialogo.showModal();
}

/**
 * Executa o INSERT ou o UPDATE do formulário. Com erro (SQL por escrever, banco recusando),
 * mostra a mensagem dentro do modal, que continua aberto.
 * @param {object} tela Estado da tela.
 * @param {boolean} alterando true para atualizar, false para inserir.
 * @returns {Promise<boolean>} true se o banco aceitou o comando.
 */
async function gravarFormulario(tela, alterando) {
  const botaoSalvar = tela.formulario.querySelector("[type=submit]");
  botaoSalvar.disabled = true;
  try {
    const dados = lerDados(tela.formulario, tela.editandoId);
    await executarAcao(tela, alterando ? "atualizar" : "inserir", dados);
    return true;
  } catch (erro) {
    mostrarErroNoModal(tela, erro.message);
    return false;
  } finally {
    botaoSalvar.disabled = false;
  }
}

/**
 * Valida o formulário, pede a confirmação e, confirmado, grava o registro no banco, fecha o
 * modal, recarrega a consulta e mostra o aviso.
 * @param {object} tela Estado da tela.
 * @returns {Promise<void>}
 */
async function salvarLancamento(tela) {
  if (!tela.formulario.reportValidity()) return;
  const alterando = tela.editandoId !== null;
  const confirmado = await confirmar({
    titulo: alterando ? "Confirmar alteração" : "Confirmar inclusão",
    mensagem: alterando
      ? `Salvar as alterações deste registro de ${tela.titulo}?`
      : `Incluir este registro em ${tela.titulo}?`,
    textoOk: alterando ? "Alterar" : "Incluir",
  });
  if (!confirmado) return;
  mostrarErroNoModal(tela);
  if (!(await gravarFormulario(tela, alterando))) return;
  tela.modal.dialogo.close();
  await tela.consulta.recarregar();
  avisar(`Registro ${alterando ? "alterado" : "incluído"}.`);
}

/**
 * Pede a confirmação e, confirmado, exclui o registro no banco e recarrega a consulta. Se o
 * banco recusar (ex.: SQL por escrever), mostra a mensagem no aviso da tela.
 * @param {object} tela Estado da tela.
 * @param {{ id: number }} registro Registro selecionado na consulta.
 * @returns {Promise<void>}
 */
async function excluirLancamento(tela, registro) {
  const confirmado = await confirmar({
    titulo: "Confirmar exclusão",
    mensagem: `Excluir o registro selecionado de ${tela.titulo}? Não dá para desfazer.`,
    textoOk: "Excluir",
    perigo: true,
  });
  if (!confirmado) return;
  try {
    await executarAcao(tela, "excluir", registro.id);
  } catch (erro) {
    avisar(erro.message, true);
    return;
  }
  await tela.consulta.recarregar();
  avisar("Registro excluído.");
}

/**
 * Monta a consulta no lugar do #area-consulta da página. As colunas e os filtros fixos vêm
 * dos campos do formulário e os totais usam só as linhas visíveis (as que passaram no filtro).
 * @param {object} tela Estado da tela.
 * @returns {{ elemento: HTMLElement, recarregar: Function }} Consulta criada.
 */
function montarConsulta(tela) {
  const consulta = criarConsulta({
    colunas: montarColunas(tela.formulario),
    filtrosFixos: montarFiltrosFixos(tela.formulario),
    carregar: () => carregarLinhas(tela),
    acoes: {
      incluir: () => abrirFormulario(tela, null),
      alterar: (registro) => abrirFormulario(tela, registro),
      excluir: (registro) => excluirLancamento(tela, registro),
    },
    aoMostrar: (visiveis) => {
      tela.visiveis = visiveis;
      atualizarResumo(TIPO_TELA, visiveis);
    },
  });
  document.getElementById("area-consulta").replaceWith(consulta.elemento);
  return consulta;
}

/**
 * Cria o estado da tela: leva o formulário da página para dentro do modal, descobre o módulo
 * e o nome da tela pelo endereço da página e começa a carregar os combobox ligados ao banco.
 * @returns {object} Estado da tela.
 */
function criarTela() {
  const formulario = document.getElementById("formulario");
  const titulo = document.querySelector("header h2").textContent.trim();
  const modal = criarModal(titulo, "modal--largo");
  const { modulo, tela: nome } = telaDaPagina();
  modal.corpo.append(formulario);
  return {
    formulario,
    titulo,
    modal,
    modulo,
    nome,
    funcoes: FUNCOES_DAS_TELAS[nome] ?? {},
    editandoId: null,
    visiveis: [],
    consulta: null,
    comboboxProntos: carregarComboboxDoBanco(),
  };
}

/**
 * Liga o formulário (salvar e cancelar), o saldo inicial do caixa e a consulta.
 * @returns {void}
 */
function iniciar() {
  const tela = criarTela();
  tela.formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();
    salvarLancamento(tela);
  });
  document.getElementById("cancelar").addEventListener("click", () => {
    tela.modal.dialogo.close();
  });
  document.getElementById("saldo-inicial")?.addEventListener("input", () => {
    atualizarResumo(TIPO_TELA, tela.visiveis);
  });
  tela.consulta = montarConsulta(tela);
}

iniciar();
