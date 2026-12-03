// Tela genérica de cadastro (CRUD): formulário, tabela de listagem e caixa "SQL executado".
// O SQL vem das funções de src/cadastros/<nome>.js (escritas pelos alunos); aqui só se executa.
import { carregarCadastro } from "../base.js";
import { executarSql } from "../supabase.js";
import { CADASTROS } from "./configCadastros.js";

const ACAO_INSERIR = "inserir";
const ACAO_LISTAR = "listar";
const ACAO_ATUALIZAR = "atualizar";
const ACAO_EXCLUIR = "excluir";
const TEXTO_SALVAR = "Salvar";
const TEXTO_ATUALIZAR = "Atualizar";
const TEXTO_CONFIRMAR_EXCLUIR = "Excluir este registro?";

/**
 * Cria um elemento com classe e texto.
 * @param {string} etiqueta Nome da tag HTML.
 * @param {string} classe Classe CSS.
 * @param {string} texto Texto (usa textContent, nunca innerHTML).
 * @returns {HTMLElement} Elemento criado.
 */
function criar(etiqueta, classe, texto = "") {
  const elemento = document.createElement(etiqueta);
  if (classe) elemento.className = classe;
  if (texto) elemento.textContent = texto;
  return elemento;
}

/**
 * Explica, em uma frase curta, por que o combobox não carregou.
 * @param {Error} erro Erro devolvido pelo banco.
 * @param {string} sql Consulta das opções (para dizer qual tabela falta).
 * @returns {string} Texto para a opção de aviso.
 */
function motivoSemOpcoes(erro, sql) {
  const mensagem = erro.message ?? "";
  if (mensagem.includes("executa_sql_autenticado")) {
    return "Rode db/02-executa-sql-autenticado.sql no SQL Editor do Supabase";
  }
  const tabela = sql.match(/from\s+(\w+)/i)?.[1] ?? "";
  if (/does not exist|não existe/i.test(mensagem)) return `Crie a tabela ${tabela} primeiro`;
  return `Não carregou: ${mensagem}`;
}

/**
 * Preenche os combobox ligados a outra tabela (campo.opcoesDe): busca código e descrição no
 * banco e guarda, para a listagem, o texto de cada código. Sem a tabela, avisa no próprio
 * combobox e a tela segue funcionando.
 * @param {object} contexto Estado da tela ({ config, formulario, rotulos }).
 * @returns {Promise<void>}
 */
async function carregarOpcoes(contexto) {
  const campos = contexto.config.campos.filter((campo) => campo.opcoesDe);
  await Promise.all(campos.map(async (campo) => {
    const { sql, valor, texto } = campo.opcoesDe;
    const selecao = contexto.formulario.elements[campo.nome];
    try {
      const linhas = (await executarSql(sql)).dados ?? [];
      const rotulos = new Map(linhas.map((linha) => [String(linha[valor]), linha[texto]]));
      rotulos.forEach((rotulo, codigo) => selecao.append(new Option(rotulo, codigo)));
      contexto.rotulos[campo.nome] = rotulos;
    } catch (erro) {
      const aviso = new Option(motivoSemOpcoes(erro, sql), "");
      aviso.disabled = true;
      selecao.append(aviso);
    }
  }));
}

/**
 * Texto da célula na listagem: para combobox ligado a outra tabela, a descrição do código.
 * @param {object} contexto Estado da tela.
 * @param {object} campo Campo da configuração.
 * @param {*} valor Valor vindo do banco.
 * @returns {string} Texto para a célula.
 */
function textoCelula(contexto, campo, valor) {
  const texto = String(valor ?? "");
  return contexto.rotulos[campo.nome]?.get(texto) ?? texto;
}

/**
 * Cria o controle (input ou select) de um campo.
 * @param {object} campo Campo da configuração.
 * @returns {HTMLElement} Controle pronto.
 */
function criarControle(campo) {
  if (campo.tipo === "select") {
    const selecao = criar("select", "");
    selecao.append(new Option("", ""));
    (campo.opcoes ?? []).forEach((opcao) => selecao.append(new Option(opcao, opcao)));
    selecao.name = campo.nome;
    selecao.required = Boolean(campo.obrigatorio);
    return selecao;
  }
  const entrada = criar("input", "");
  entrada.type = campo.tipo;
  entrada.name = campo.nome;
  entrada.required = Boolean(campo.obrigatorio);
  if (campo.passo) entrada.step = campo.passo;
  if (campo.tipo === "number" && !campo.passo) entrada.step = "any";
  return entrada;
}

/**
 * Monta o formulário do cadastro.
 * @param {object} config Configuração do cadastro.
 * @returns {HTMLFormElement} Formulário com os campos e os botões.
 */
function montarFormulario(config) {
  const formulario = criar("form", "formulario formulario--cadastro");
  formulario.noValidate = false;
  config.campos.forEach((campo) => {
    const rotulo = criar("label", "campo");
    rotulo.append(criar("span", "", campo.rotulo));
    const controle = criarControle(campo);
    rotulo.append(controle);
    formulario.append(rotulo);
  });
  const botoes = criar("div", "formulario__botoes");
  const salvar = criar("button", "botao botao--primario", TEXTO_SALVAR);
  salvar.type = "submit";
  const novo = criar("button", "botao", "Novo");
  novo.type = "reset";
  botoes.append(salvar, novo);
  formulario.append(botoes);
  return formulario;
}

/**
 * Lê os valores do formulário.
 * @param {HTMLFormElement} formulario Formulário do cadastro.
 * @param {object} config Configuração do cadastro.
 * @returns {object} Objeto { campo: valor } com os textos digitados.
 */
function lerDados(formulario, config) {
  const dados = {};
  config.campos.forEach((campo) => {
    dados[campo.nome] = formulario.elements[campo.nome].value;
  });
  return dados;
}

/**
 * Mostra na caixa "SQL executado" o comando e o resultado.
 * @param {HTMLElement} caixa Elemento da caixa.
 * @param {string} sql Comando executado.
 * @param {string} resultado Texto do resultado (linhas afetadas ou erro).
 * @param {boolean} ehErro true quando o banco devolveu erro.
 * @returns {void}
 */
function mostrarCaixaSql(caixa, sql, resultado, ehErro) {
  caixa.replaceChildren();
  caixa.hidden = false;
  caixa.append(criar("h3", "", "SQL executado"));
  caixa.append(criar("pre", "caixa-sql__codigo", sql));
  const classe = ehErro ? "mensagem mensagem--erro" : "mensagem mensagem--sucesso";
  caixa.append(criar("p", classe, resultado));
}

/**
 * Descreve o resultado do banco em uma frase.
 * @param {object} resultado Retorno da função executa_sql_autenticado.
 * @returns {string} Texto para a tela.
 */
function descreverResultado(resultado) {
  if (resultado?.tipo === "consulta") return `${resultado.linhas} linha(s) retornada(s).`;
  return `${resultado?.linhas_afetadas ?? 0} linha(s) afetada(s).`;
}

/**
 * Gera o SQL da ação (função do arquivo do aluno/professor) e o executa no banco.
 * @param {object} contexto Estado da tela ({ nome, config, caixa }).
 * @param {string} acao "inserir", "listar", "atualizar" ou "excluir".
 * @param {*} argumento Dados ou chave enviados para a função de SQL.
 * @param {boolean} mostrarSucesso false deixa a caixa como está quando dá certo
 *   (usado ao recarregar a lista, para não apagar o SQL da ação anterior).
 * @returns {Promise<object|null>} Resultado do banco, ou null se não executou.
 */
async function executarAcao(contexto, acao, argumento, mostrarSucesso = true) {
  const { nome, config, caixa } = contexto;
  const nomeFuncao = config.funcoes[acao];
  let sql = "";
  try {
    const modulo = await carregarCadastro(nome);
    sql = modulo[nomeFuncao](argumento);
    if (!sql) {
      const aviso = `Escreva o SQL de ${nomeFuncao} em src/cadastros/${nome}.js`;
      mostrarCaixaSql(caixa, "", aviso, true);
      return null;
    }
    const resultado = await executarSql(sql);
    if (mostrarSucesso) mostrarCaixaSql(caixa, sql, descreverResultado(resultado), false);
    return resultado;
  } catch (erro) {
    mostrarCaixaSql(caixa, sql, `Erro: ${erro.message}`, true);
    return null;
  }
}

/**
 * Monta a tabela de listagem com os botões Editar e Excluir por linha.
 * @param {object} contexto Estado da tela.
 * @param {object[]} linhas Linhas devolvidas por listarX().
 * @returns {HTMLTableElement} Tabela pronta.
 */
function montarTabela(contexto, linhas) {
  const { config } = contexto;
  const tabela = criar("table", "tabela");
  const cabecalho = criar("tr", "");
  config.campos.forEach((campo) => cabecalho.append(criar("th", "", campo.rotulo)));
  cabecalho.append(criar("th", "", "Ações"));
  const topo = criar("thead", "");
  topo.append(cabecalho);
  tabela.append(topo);
  const corpo = criar("tbody", "");
  linhas.forEach((linha) => corpo.append(montarLinha(contexto, linha)));
  tabela.append(corpo);
  return tabela;
}

/**
 * Monta uma linha da tabela.
 * @param {object} contexto Estado da tela.
 * @param {object} linha Registro vindo do banco.
 * @returns {HTMLTableRowElement} Linha com células e botões.
 */
function montarLinha(contexto, linha) {
  const tr = criar("tr", "");
  contexto.config.campos.forEach((campo) => {
    tr.append(criar("td", "", textoCelula(contexto, campo, linha[campo.nome])));
  });
  const acoes = criar("td", "tabela__acoes");
  const editar = criar("button", "botao", "Editar");
  editar.type = "button";
  editar.addEventListener("click", () => iniciarEdicao(contexto, linha));
  const excluir = criar("button", "botao botao--perigo", "Excluir");
  excluir.type = "button";
  excluir.addEventListener("click", () => excluirRegistro(contexto, linha));
  acoes.append(editar, excluir);
  tr.append(acoes);
  return tr;
}

/**
 * Coloca o registro no formulário para edição.
 * @param {object} contexto Estado da tela.
 * @param {object} linha Registro escolhido.
 * @returns {void}
 */
function iniciarEdicao(contexto, linha) {
  const { formulario, config } = contexto;
  config.campos.forEach((campo) => {
    const controle = formulario.elements[campo.nome];
    controle.value = linha[campo.nome] ?? "";
    if (campo.automatico) controle.readOnly = true;
  });
  contexto.editando = true;
  formulario.querySelector("[type=submit]").textContent = TEXTO_ATUALIZAR;
}

/**
 * Volta o formulário para o modo "novo registro".
 * @param {object} contexto Estado da tela.
 * @returns {void}
 */
function reiniciarFormulario(contexto) {
  const { formulario, config } = contexto;
  config.campos.forEach((campo) => {
    if (campo.automatico) formulario.elements[campo.nome].readOnly = false;
  });
  contexto.editando = false;
  formulario.querySelector("[type=submit]").textContent = TEXTO_SALVAR;
}

/**
 * Lista os registros do banco e redesenha a tabela.
 * @param {object} contexto Estado da tela.
 * @param {boolean} mostrarSql true mostra o SQL da listagem na caixa (carga inicial).
 * @returns {Promise<void>}
 */
async function atualizarLista(contexto, mostrarSql = false) {
  const resultado = await executarAcao(contexto, ACAO_LISTAR, undefined, mostrarSql);
  contexto.areaTabela.replaceChildren();
  if (!resultado) return;
  contexto.areaTabela.append(montarTabela(contexto, resultado.dados ?? []));
}

/**
 * Salva o formulário: insere ou atualiza (se estiver editando) e recarrega a lista.
 * @param {object} contexto Estado da tela.
 * @returns {Promise<void>}
 */
async function salvar(contexto) {
  const acao = contexto.editando ? ACAO_ATUALIZAR : ACAO_INSERIR;
  const dados = lerDados(contexto.formulario, contexto.config);
  const resultado = await executarAcao(contexto, acao, dados);
  if (!resultado) return;
  contexto.formulario.reset();
  reiniciarFormulario(contexto);
  await atualizarLista(contexto);
}

/**
 * Exclui o registro (depois de confirmar) e recarrega a lista.
 * @param {object} contexto Estado da tela.
 * @param {object} linha Registro escolhido.
 * @returns {Promise<void>}
 */
async function excluirRegistro(contexto, linha) {
  if (!window.confirm(TEXTO_CONFIRMAR_EXCLUIR)) return;
  const resultado = await executarAcao(contexto, ACAO_EXCLUIR, linha[contexto.config.chave]);
  if (resultado) await atualizarLista(contexto);
}

/**
 * Monta a tela do cadastro dentro do container e carrega a lista.
 * @param {HTMLElement} container Área do painel.
 * @param {string} nome Chave do cadastro em CADASTROS (produto, cliente, categoria...).
 * @returns {Promise<void>}
 */
export async function telaCadastro(container, nome) {
  const config = CADASTROS[nome];
  const formulario = montarFormulario(config);
  const caixa = criar("section", "caixa-sql");
  caixa.hidden = true;
  const areaTabela = criar("div", "area-tabela");
  const contexto = { nome, config, formulario, caixa, areaTabela, editando: false, rotulos: {} };
  formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();
    salvar(contexto);
  });
  formulario.addEventListener("reset", () => {
    reiniciarFormulario(contexto);
  });
  container.replaceChildren(criar("h2", "", config.titulo), formulario, caixa, areaTabela);
  await carregarOpcoes(contexto);
  await atualizarLista(contexto, true);
}
