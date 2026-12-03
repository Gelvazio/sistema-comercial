// Telas do Financeiro em HTML (contas a pagar, contas a receber e caixa) e as de Compras sem
// itens (tabela de preço e avaliação de fornecedor), abertas dentro do painel.
// A tela é uma consulta (filtros + tabela); incluir e alterar abrem o formulário num modal e
// incluir, alterar e excluir pedem confirmação. Os registros ficam só neste navegador
// (registrosLocais): ainda não gravam no banco.
// <body data-tipo="contas"> soma em aberto, pago e vencido; data-tipo="caixa" calcula o saldo;
// data-tipo="lista" conta os lançamentos e tira a média dos campos com data-nota.
import "../tema.js";
import "../estilos/temas.css";
import "../estilos/app.css";
import { confirmar, criarModal } from "../modal.js";
import { criarConsulta } from "../consulta/consulta.js";
import {
  excluirRegistro, listarRegistros, salvarRegistro,
} from "../consulta/registrosLocais.js";
import { carregarComboboxDoBanco } from "./opcoesBanco.js";
import {
  montarColunas, montarFiltrosFixos, montarRegistro, preencherFormulario,
} from "./lancamentosCampos.js";
import { atualizarResumo } from "./lancamentosResumo.js";

const CHAVE_REGISTROS = location.pathname;
const TIPO_TELA = document.body.dataset.tipo;
const AVISO_SEM_BANCO = document.body.dataset.aviso
  ?? "Salvo só neste navegador: o salvamento no banco entra numa próxima atividade.";

/**
 * Mostra o aviso da tela (fora do modal).
 * @param {string} texto Texto do aviso.
 * @returns {void}
 */
function avisar(texto) {
  const aviso = document.getElementById("aviso");
  aviso.textContent = texto;
  aviso.hidden = false;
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
 * Valida o formulário, pede a confirmação e, confirmado, salva o registro, fecha o modal,
 * recarrega a consulta e mostra o aviso.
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
  salvarRegistro(CHAVE_REGISTROS, montarRegistro(tela.formulario, tela.editandoId));
  tela.modal.dialogo.close();
  await tela.consulta.recarregar();
  avisar(`Registro ${alterando ? "alterado" : "incluído"}. ${AVISO_SEM_BANCO}`);
}

/**
 * Pede a confirmação e, confirmado, exclui o registro e recarrega a consulta.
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
  excluirRegistro(CHAVE_REGISTROS, registro.id);
  await tela.consulta.recarregar();
  avisar(`Registro excluído. ${AVISO_SEM_BANCO}`);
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
    carregar: async () => listarRegistros(CHAVE_REGISTROS),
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
 * Cria o estado da tela: leva o formulário da página para dentro do modal e começa a
 * carregar os combobox ligados ao banco.
 * @returns {object} Estado da tela.
 */
function criarTela() {
  const formulario = document.getElementById("formulario");
  const titulo = document.querySelector("header h2").textContent.trim();
  const modal = criarModal(titulo, "modal--largo");
  modal.corpo.append(formulario);
  return {
    formulario,
    titulo,
    modal,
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
