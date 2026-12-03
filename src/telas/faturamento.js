// Telas em HTML com itens (Faturamento e as de Compras com itens), abertas dentro do painel.
// A página mostra a consulta dos registros salvos; o formulário (cabeçalho, itens, subtotais e
// total) abre num modal para incluir ou alterar. Os registros ficam no navegador
// (registrosLocais.js): ainda não gravam no banco. Itens e total: documentoItens.js.
import "../tema.js";
import "../estilos/temas.css";
import "../estilos/app.css";
import { criarConsulta } from "../consulta/consulta.js";
import { excluirRegistro, listarRegistros, salvarRegistro } from "../consulta/registrosLocais.js";
import { confirmar, criarModal } from "../modal.js";
import { adicionarItem, preencherItens, recalcular } from "./documentoItens.js";
import {
  lerRegistro,
  linhaDaConsulta,
  montarColunas,
  montarFiltrosFixos,
  preencherFormulario,
} from "./documentoItensRegistro.js";
import { carregarComboboxDoBanco } from "./opcoesBanco.js";

const CHAVE_REGISTROS = location.pathname;
// O aviso pode vir da página (<body data-aviso="...">); senão, o padrão do faturamento.
const AVISO_SEM_BANCO = document.body.dataset.aviso
  ?? "Tela em HTML: o salvamento no banco entra numa próxima atividade "
    + "(tabelas venda e item_venda).";

/**
 * Procura um registro salvo pelo id.
 * @param {number} id Número do registro.
 * @returns {object|undefined} Registro, ou undefined se não existir mais.
 */
function buscarRegistro(id) {
  return listarRegistros(CHAVE_REGISTROS).find((registro) => registro.id === id);
}

/**
 * Mostra o aviso da página (fora do modal), depois de salvar.
 * @param {object} tela Estado da tela.
 * @returns {void}
 */
function mostrarAviso(tela) {
  tela.aviso.textContent = AVISO_SEM_BANCO;
  tela.aviso.hidden = false;
}

/**
 * Abre o modal para incluir (registro nulo) ou alterar um registro. Espera os combobox do
 * banco carregarem, para os selects aceitarem os valores e as linhas já nascerem com opções.
 * @param {object} tela Estado da tela.
 * @param {object|null} registro Registro a alterar; nulo para incluir.
 * @returns {Promise<void>}
 */
async function abrirModal(tela, registro) {
  await tela.carregamento;
  tela.formulario.reset();
  if (registro) preencherFormulario(tela.formulario, registro);
  else preencherItens([{}]);
  tela.idEmEdicao = registro?.id ?? null;
  tela.modal.titulo.textContent = `${registro ? "Alterar" : "Incluir"} ${tela.nome}`;
  tela.aviso.hidden = true;
  tela.modal.dialogo.showModal();
}

/**
 * Abre o modal de alteração com o registro da linha selecionada na consulta.
 * @param {object} tela Estado da tela.
 * @param {{ id: number }} linha Linha selecionada.
 * @returns {Promise<void>}
 */
async function alterar(tela, linha) {
  const registro = buscarRegistro(linha.id);
  if (!registro) {
    await tela.consulta.recarregar();
    return;
  }
  await abrirModal(tela, registro);
}

/**
 * Pede a confirmação de excluir e, confirmado, exclui o registro e recarrega a consulta.
 * @param {object} tela Estado da tela.
 * @param {{ id: number }} linha Linha selecionada.
 * @returns {Promise<void>}
 */
async function excluir(tela, linha) {
  const confirmado = await confirmar({
    titulo: "Confirmar exclusão",
    mensagem: `Excluir o registro nº ${linha.id}? Esta ação não pode ser desfeita.`,
    textoOk: "Excluir",
    perigo: true,
  });
  if (!confirmado) return;
  excluirRegistro(CHAVE_REGISTROS, linha.id);
  await tela.consulta.recarregar();
}

/**
 * Texto do modal de confirmação de incluir ou alterar.
 * @param {object} tela Estado da tela.
 * @returns {{ titulo: string, mensagem: string, textoOk: string }} Opções do confirmar.
 */
function pedidoDeConfirmacao(tela) {
  if (tela.idEmEdicao !== null) {
    return {
      titulo: "Confirmar alteração",
      mensagem: `Confirma a alteração do registro nº ${tela.idEmEdicao}?`,
      textoOk: "Alterar",
    };
  }
  return {
    titulo: "Confirmar inclusão",
    mensagem: `Confirma a inclusão de um novo registro em ${tela.nome}?`,
    textoOk: "Incluir",
  };
}

/**
 * Envio do formulário: valida, pede confirmação e, confirmado, salva, fecha o modal,
 * recarrega a consulta e mostra o aviso da página.
 * @param {object} tela Estado da tela.
 * @param {SubmitEvent} evento Evento de envio.
 * @returns {Promise<void>}
 */
async function enviar(tela, evento) {
  evento.preventDefault();
  if (!tela.formulario.reportValidity()) return;
  if (!await confirmar(pedidoDeConfirmacao(tela))) return;
  const registro = lerRegistro(tela.formulario);
  if (tela.idEmEdicao !== null) registro.id = tela.idEmEdicao;
  salvarRegistro(CHAVE_REGISTROS, registro);
  tela.modal.dialogo.close();
  await tela.consulta.recarregar();
  mostrarAviso(tela);
}

/**
 * Leva o formulário para dentro do modal e liga os botões, o recálculo e o envio.
 * O botão "Novo" (reset) vira "Cancelar" e fecha o modal.
 * @param {object} tela Estado da tela.
 * @returns {void}
 */
function ligarFormulario(tela) {
  const { formulario, modal } = tela;
  modal.corpo.append(formulario);
  document.getElementById("botao-adicionar").addEventListener("click", adicionarItem);
  formulario.addEventListener("input", () => recalcular());
  formulario.addEventListener("submit", (evento) => enviar(tela, evento));
  const cancelar = formulario.querySelector("button[type=reset]");
  if (!cancelar) return;
  cancelar.type = "button";
  cancelar.textContent = "Cancelar";
  cancelar.addEventListener("click", () => modal.dialogo.close());
}

/**
 * Cria a consulta dos registros salvos, com os botões Incluir, Alterar e Excluir.
 * @param {object} tela Estado da tela.
 * @returns {{ elemento: HTMLElement, recarregar: Function }} Consulta pronta.
 */
function criarConsultaDaTela(tela) {
  return criarConsulta({
    colunas: montarColunas(tela.formulario),
    filtrosFixos: montarFiltrosFixos(tela.formulario),
    carregar: async () => listarRegistros(CHAVE_REGISTROS).map(linhaDaConsulta),
    acoes: {
      incluir: () => abrirModal(tela, null),
      alterar: (linha) => alterar(tela, linha),
      excluir: (linha) => excluir(tela, linha),
    },
  });
}

/**
 * Reúne os elementos da página e o modal; já inicia a carga dos combobox do banco.
 * @returns {object} Estado da tela.
 */
function criarTela() {
  const nome = document.querySelector("h2").textContent.trim();
  return {
    nome,
    formulario: document.getElementById("formulario"),
    principal: document.querySelector("main"),
    aviso: document.getElementById("aviso"),
    modal: criarModal(`Incluir ${nome}`, "modal--largo"),
    idEmEdicao: null,
    consulta: null,
    carregamento: carregarComboboxDoBanco().catch((erro) => console.error(erro)),
  };
}

/**
 * Monta a página: cabeçalho, aviso e consulta; o formulário fica no modal.
 * @returns {void}
 */
function iniciar() {
  const tela = criarTela();
  tela.aviso.className = "mensagem mensagem--sucesso";
  tela.aviso.hidden = true;
  ligarFormulario(tela);
  tela.consulta = criarConsultaDaTela(tela);
  tela.principal.append(tela.aviso, tela.consulta.elemento);
}

iniciar();
