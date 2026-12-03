// Telas em HTML com itens (Faturamento e as de Compras com itens), abertas dentro do painel.
// A página mostra a consulta dos documentos gravados no banco; o formulário (cabeçalho, itens,
// subtotais e total) abre num modal para incluir ou alterar. Cada tela tem o seu arquivo de SQL
// (src/aluno/<módulo>/<tela>.js ou, no modo professor, src/professor/<módulo>/<tela>.js): ele só
// monta o texto dos comandos; aqui eles são executados, um por vez, na ordem certa.
// Itens e total: documentoItens.js. Ler e preencher o formulário: documentoItensRegistro.js.
import "../tema.js";
import "../estilos/temas.css";
import "../estilos/app.css";
import { caminhoArquivoAluno, carregarTela, telaDaPagina } from "../base.js";
import { criarConsulta } from "../consulta/consulta.js";
import { confirmar, criarModal } from "../modal.js";
import { executarSql } from "../supabase.js";
import { adicionarItem, preencherItens, recalcular } from "./documentoItens.js";
import {
  lerRegistro,
  montarColunas,
  montarFiltrosFixos,
  preencherFormulario,
} from "./documentoItensRegistro.js";
import { carregarComboboxDoBanco } from "./opcoesBanco.js";

const { modulo: MODULO, tela: TELA } = telaDaPagina();
// "pedido-venda" vira "PedidoVenda": o final do nome das funções do arquivo de SQL da tela
// (listarPedidoVenda, inserirPedidoVenda, listarItensPedidoVenda...).
const SUFIXO = TELA.split("-")
  .map((parte) => parte.charAt(0).toUpperCase() + parte.slice(1))
  .join("");
const TEXTO_SEM_ITENS = "Inclua pelo menos um item.";
const TEXTO_SEM_NUMERO = "O banco não devolveu o número do registro incluído.";
const NOME_FUNCAO_EXECUTA_SQL = "executa_sql_autenticado";

/**
 * Acrescenta ao erro do banco uma dica, quando ela ajuda o aluno a resolver.
 * @param {Error} erro Erro devolvido pelo banco.
 * @returns {string} Mensagem para a tela.
 */
function explicarErro(erro) {
  const mensagem = erro.message ?? String(erro);
  if (mensagem.includes(NOME_FUNCAO_EXECUTA_SQL)) {
    return `${mensagem}. Rode db/02-executa-sql-autenticado.sql no SQL Editor do Supabase.`;
  }
  if (!/relation ".*" does not exist|rela..o ".*" n.o existe/i.test(mensagem)) return mensagem;
  return `${mensagem}. Crie a tabela no banco (as colunas estão no comentário do início de `
    + `${caminhoArquivoAluno(MODULO, TELA)}).`;
}

/**
 * Executa no banco o SQL de uma função do arquivo da tela (ex.: acao "inserir" chama
 * inserirPedidoVenda). Se a função devolver texto vazio (ainda é um TODO do aluno), avisa
 * qual função escrever.
 * @param {object} tela Estado da tela.
 * @param {string} acao Início do nome da função: "listar", "inserir", "ultimoNumero"...
 * @param {...*} argumentos Argumentos da função de SQL.
 * @returns {Promise<object>} Resultado do banco ({ dados } nas consultas).
 * @throws {Error} Com o aviso do TODO ou com a mensagem do banco.
 */
async function executar(tela, acao, ...argumentos) {
  const funcao = `${acao}${SUFIXO}`;
  const arquivo = await tela.arquivoSql;
  const sql = arquivo[funcao]?.(...argumentos);
  if (!sql) throw new Error(`Escreva o SQL de ${funcao} em ${caminhoArquivoAluno(MODULO, TELA)}`);
  try {
    return await executarSql(sql);
  } catch (erro) {
    throw new Error(explicarErro(erro));
  }
}

/**
 * Primeiro valor da primeira linha de uma consulta (ex.: o max(id) de ultimoNumero).
 * @param {object} resultado Retorno do banco.
 * @returns {*} O valor, ou null se a consulta não trouxe linhas.
 */
function primeiroValor(resultado) {
  const linha = resultado.dados?.[0];
  return linha ? Object.values(linha)[0] ?? null : null;
}

/**
 * Dados do cabeçalho enviados às funções inserir e atualizar: os campos do formulário, o
 * total já calculado e, na alteração, o id do registro.
 * @param {{ campos: object, total: number }} registro Registro lido do formulário.
 * @param {number} [id] Número do registro (só na alteração).
 * @returns {object} Dados do cabeçalho.
 */
function dadosDoCabecalho(registro, id) {
  return { ...registro.campos, total: registro.total, id };
}

/**
 * Inclui o documento: cabeçalho, depois o número que o banco gerou, depois os itens. Se os
 * itens falharem, apaga o cabeçalho para não deixar um documento sem itens.
 * @param {object} tela Estado da tela.
 * @param {{ campos: object, itens: object[], total: number }} registro Registro do formulário.
 * @returns {Promise<number>} Número do documento incluído.
 */
async function incluirNoBanco(tela, registro) {
  await executar(tela, "inserir", dadosDoCabecalho(registro));
  const numero = primeiroValor(await executar(tela, "ultimoNumero"));
  if (numero === null) throw new Error(TEXTO_SEM_NUMERO);
  try {
    await executar(tela, "inserirItens", numero, registro.itens);
  } catch (erro) {
    await executar(tela, "excluir", numero).catch(() => null);
    throw erro;
  }
  return numero;
}

/**
 * Altera o documento: cabeçalho, depois apaga os itens e grava de novo os da tela. Se os
 * itens novos falharem, tenta devolver os itens que estavam gravados antes.
 * @param {object} tela Estado da tela.
 * @param {{ campos: object, itens: object[], total: number }} registro Registro do formulário.
 * @returns {Promise<number>} Número do documento alterado.
 */
async function alterarNoBanco(tela, registro) {
  const id = tela.idEmEdicao;
  await executar(tela, "atualizar", dadosDoCabecalho(registro, id));
  await executar(tela, "excluirItens", id);
  try {
    await executar(tela, "inserirItens", id, registro.itens);
  } catch (erro) {
    if (tela.itensOriginais.length > 0) {
      await executar(tela, "inserirItens", id, tela.itensOriginais).catch(() => null);
    }
    throw erro;
  }
  return id;
}

/**
 * Mostra o aviso da página (fora do modal): sucesso ou erro.
 * @param {object} tela Estado da tela.
 * @param {string} texto Mensagem.
 * @param {boolean} ehErro true pinta a mensagem de erro.
 * @returns {void}
 */
function mostrarAviso(tela, texto, ehErro) {
  tela.aviso.className = `mensagem mensagem--${ehErro ? "erro" : "sucesso"}`;
  tela.aviso.textContent = texto;
  tela.aviso.hidden = false;
}

/**
 * Mostra (ou esconde, com texto vazio) o erro dentro do modal, onde o usuário está olhando.
 * @param {object} tela Estado da tela.
 * @param {string} texto Mensagem de erro; vazio apenas esconde.
 * @returns {void}
 */
function mostrarErroNoModal(tela, texto) {
  tela.erroModal.textContent = texto;
  tela.erroModal.hidden = texto === "";
}

/**
 * Abre o modal para incluir (registro nulo) ou alterar um registro. Espera os combobox do
 * banco carregarem, para os selects aceitarem os valores e as linhas já nascerem com opções.
 * @param {object} tela Estado da tela.
 * @param {{ id: number, campos: object, itens: object[] }|null} registro Registro a alterar.
 * @returns {Promise<void>}
 */
async function abrirModal(tela, registro) {
  await tela.carregamento;
  tela.formulario.reset();
  if (registro) preencherFormulario(tela.formulario, registro);
  else preencherItens([{}]);
  tela.idEmEdicao = registro?.id ?? null;
  tela.itensOriginais = registro?.itens ?? [];
  tela.modal.titulo.textContent = `${registro ? "Alterar" : "Incluir"} ${tela.nome}`;
  tela.aviso.hidden = true;
  mostrarErroNoModal(tela, "");
  tela.modal.dialogo.showModal();
}

/**
 * Busca os itens do documento da linha selecionada e abre o modal de alteração.
 * @param {object} tela Estado da tela.
 * @param {{ id: number }} linha Linha selecionada (o cabeçalho que veio do banco).
 * @returns {Promise<void>}
 */
async function alterar(tela, linha) {
  try {
    const resultado = await executar(tela, "listarItens", linha.id);
    await abrirModal(tela, { id: linha.id, campos: linha, itens: resultado.dados ?? [] });
  } catch (erro) {
    mostrarAviso(tela, erro.message, true);
  }
}

/**
 * Pede a confirmação de excluir e, confirmado, exclui o documento (os itens saem por cascade)
 * e recarrega a consulta.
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
  try {
    await executar(tela, "excluir", linha.id);
  } catch (erro) {
    mostrarAviso(tela, erro.message, true);
    return;
  }
  await tela.consulta.recarregar();
  mostrarAviso(tela, `Registro nº ${linha.id} excluído.`, false);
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
 * Envio do formulário: valida, pede confirmação e, confirmado, grava no banco, fecha o modal,
 * recarrega a consulta e avisa na página. Se o banco recusar, o erro aparece dentro do modal,
 * que continua aberto com o que foi digitado.
 * @param {object} tela Estado da tela.
 * @param {SubmitEvent} evento Evento de envio.
 * @returns {Promise<void>}
 */
async function enviar(tela, evento) {
  evento.preventDefault();
  if (!tela.formulario.reportValidity()) return;
  const registro = lerRegistro(tela.formulario);
  if (registro.itens.length === 0) {
    mostrarErroNoModal(tela, TEXTO_SEM_ITENS);
    return;
  }
  if (!await confirmar(pedidoDeConfirmacao(tela))) return;
  mostrarErroNoModal(tela, "");
  tela.botaoSalvar.disabled = true;
  try {
    const numero = tela.idEmEdicao === null
      ? await incluirNoBanco(tela, registro)
      : await alterarNoBanco(tela, registro);
    tela.modal.dialogo.close();
    await tela.consulta.recarregar();
    mostrarAviso(tela, `Registro nº ${numero} salvo.`, false);
  } catch (erro) {
    mostrarErroNoModal(tela, erro.message);
  } finally {
    tela.botaoSalvar.disabled = false;
  }
}

/**
 * Leva o formulário para dentro do modal e liga os botões, o recálculo e o envio.
 * O botão "Novo" (reset) vira "Cancelar" e fecha o modal.
 * @param {object} tela Estado da tela.
 * @returns {void}
 */
function ligarFormulario(tela) {
  const { formulario, modal } = tela;
  modal.corpo.append(formulario, tela.erroModal);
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
 * Busca no banco os cabeçalhos dos documentos (listar), depois de os combobox carregarem para
 * a consulta mostrar o nome do cliente, do fornecedor etc. no lugar do código.
 * @param {object} tela Estado da tela.
 * @returns {Promise<object[]>} Linhas do banco.
 */
async function carregarLinhas(tela) {
  await tela.carregamento;
  const resultado = await executar(tela, "listar");
  return resultado.dados ?? [];
}

/**
 * Cria a consulta dos documentos gravados, com os botões Incluir, Alterar e Excluir.
 * @param {object} tela Estado da tela.
 * @returns {{ elemento: HTMLElement, recarregar: Function }} Consulta pronta.
 */
function criarConsultaDaTela(tela) {
  return criarConsulta({
    colunas: montarColunas(tela.formulario),
    filtrosFixos: montarFiltrosFixos(tela.formulario),
    carregar: () => carregarLinhas(tela),
    acoes: {
      incluir: () => abrirModal(tela, null),
      alterar: (linha) => alterar(tela, linha),
      excluir: (linha) => excluir(tela, linha),
    },
  });
}

/**
 * Cria o parágrafo de erro que fica dentro do modal, logo abaixo do formulário.
 * @returns {HTMLParagraphElement} Parágrafo escondido.
 */
function criarErroDoModal() {
  const erro = document.createElement("p");
  erro.className = "mensagem mensagem--erro";
  erro.setAttribute("role", "alert");
  erro.hidden = true;
  return erro;
}

/**
 * Reúne os elementos da página e o modal; já inicia a carga do arquivo de SQL da tela e a dos
 * combobox do banco.
 * @returns {object} Estado da tela.
 */
function criarTela() {
  const nome = document.querySelector("h2").textContent.trim();
  const formulario = document.getElementById("formulario");
  const arquivoSql = carregarTela(MODULO, TELA);
  arquivoSql.catch(() => null); // o erro aparece quando alguém usa o arquivo (executar)
  return {
    nome,
    formulario,
    botaoSalvar: formulario.querySelector("button[type=submit]"),
    principal: document.querySelector("main"),
    aviso: document.getElementById("aviso"),
    erroModal: criarErroDoModal(),
    modal: criarModal(`Incluir ${nome}`, "modal--largo"),
    idEmEdicao: null,
    itensOriginais: [],
    consulta: null,
    arquivoSql,
    carregamento: carregarComboboxDoBanco().catch((erro) => console.error(erro)),
  };
}

/**
 * Monta a página: cabeçalho, aviso e consulta; o formulário fica no modal.
 * @returns {void}
 */
function iniciar() {
  const tela = criarTela();
  tela.aviso.hidden = true;
  ligarFormulario(tela);
  tela.consulta = criarConsultaDaTela(tela);
  tela.principal.append(tela.aviso, tela.consulta.elemento);
}

iniciar();
