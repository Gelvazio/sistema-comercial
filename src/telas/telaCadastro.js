// Tela genérica de cadastro (CRUD): consulta (filtros + tabela), formulário em modal e a caixa
// "SQL executado". O SQL vem das funções de src/aluno/<módulo>/<nome>.js (escritas pelos alunos);
// aqui só se executa. O campo do tipo "parametros" (lista editável) fica em campoParametros.js.
import { caminhoArquivoAluno, carregarTela } from "../base.js";
import { criarConsulta } from "../consulta/consulta.js";
import { confirmar, criarModal } from "../modal.js";
import { executarSql } from "../supabase.js";
import {
  TIPO_PARAMETROS, criarCampoParametros, definirParametros, lerParametros, resumoParametros,
} from "./campoParametros.js";
import { criarBotaoCopiarSql } from "./botaoCopiarSql.js";
import { CADASTROS } from "./configCadastros.js";
import { motivoSemOpcoes } from "./opcoesBanco.js";

const ACAO_INSERIR = "inserir";
const ACAO_LISTAR = "listar";
const ACAO_ATUALIZAR = "atualizar";
const ACAO_EXCLUIR = "excluir";
const FILTRO_FK = "fk";
const TEXTO_SALVAR = "Salvar";
const TEXTO_CANCELAR = "Cancelar";
const PREFIXO_ERRO = /^Erro: /;
const ERRO_PADRAO = "Não foi possível executar o comando.";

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
 * Busca no banco as opções dos combobox ligados a outra tabela (campo.opcoesDe) e guarda no
 * contexto: o texto de cada código (rotulos, usado na listagem e no formulário) ou, se a tabela
 * não existir, o aviso a mostrar no combobox (avisos). A tela segue funcionando nos dois casos.
 * @param {object} contexto Estado da tela ({ config, rotulos, avisos }).
 * @returns {Promise<void>}
 */
async function carregarOpcoes(contexto) {
  const campos = contexto.config.campos.filter((campo) => campo.opcoesDe);
  await Promise.all(campos.map(async (campo) => {
    const { sql, valor, texto } = campo.opcoesDe;
    try {
      const linhas = (await executarSql(sql)).dados ?? [];
      const rotulos = new Map(linhas.map((linha) => [String(linha[valor]), linha[texto]]));
      contexto.rotulos[campo.nome] = rotulos;
    } catch (erro) {
      contexto.avisos[campo.nome] = motivoSemOpcoes(erro, sql);
    }
  }));
}

/**
 * Coloca nos combobox do formulário as opções já carregadas por carregarOpcoes (ou o aviso,
 * desabilitado, quando a tabela de origem não está disponível).
 * @param {object} contexto Estado da tela.
 * @param {HTMLFormElement} formulario Formulário recém-montado.
 * @returns {void}
 */
function preencherOpcoes(contexto, formulario) {
  const campos = contexto.config.campos.filter((campo) => campo.opcoesDe);
  campos.forEach((campo) => {
    const selecao = formulario.elements[campo.nome];
    const rotulos = contexto.rotulos[campo.nome];
    if (rotulos) {
      rotulos.forEach((rotulo, codigo) => selecao.append(new Option(rotulo, codigo)));
      return;
    }
    const aviso = new Option(contexto.avisos[campo.nome] ?? "", "");
    aviso.disabled = true;
    selecao.append(aviso);
  });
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
  if (campo.automatico) {
    entrada.readOnly = true;
    entrada.tabIndex = -1;
    entrada.placeholder = "gerado pelo banco";
  }
  return entrada;
}

/**
 * Cria o bloco de um campo do formulário: rótulo e controle (ou o editor de parâmetros).
 * @param {object} campo Campo da configuração.
 * @returns {HTMLElement} Bloco pronto para entrar no formulário.
 */
function criarCampo(campo) {
  if (campo.tipo === TIPO_PARAMETROS) return criarCampoParametros(campo);
  const rotulo = criar("label", "campo");
  rotulo.append(criar("span", "", campo.rotulo), criarControle(campo));
  return rotulo;
}

/**
 * Monta o formulário do cadastro, com os botões Salvar e Cancelar.
 * @param {object} config Configuração do cadastro.
 * @param {Function} aoCancelar Chamada ao clicar em Cancelar (fecha o modal).
 * @returns {HTMLFormElement} Formulário com os campos e os botões.
 */
function montarFormulario(config, aoCancelar) {
  const formulario = criar("form", "formulario formulario--cadastro");
  formulario.noValidate = false;
  config.campos.forEach((campo) => formulario.append(criarCampo(campo)));
  const botoes = criar("div", "formulario__botoes");
  const salvar = criar("button", "botao botao--primario", TEXTO_SALVAR);
  salvar.type = "submit";
  const cancelar = criar("button", "botao", TEXTO_CANCELAR);
  cancelar.type = "button";
  cancelar.addEventListener("click", aoCancelar);
  botoes.append(salvar, cancelar);
  formulario.append(botoes);
  return formulario;
}

/**
 * Lê os valores do formulário.
 * @param {HTMLFormElement} formulario Formulário do cadastro.
 * @param {object} config Configuração do cadastro.
 * @param {boolean} inclusao true na inclusão: campos automáticos (chave) não vão nos dados.
 * @returns {object} Objeto { campo: valor } com os textos digitados (o campo "parametros"
 *   vem como array de { nome, tipo, valor }).
 */
function lerDados(formulario, config, inclusao) {
  const dados = {};
  config.campos.forEach((campo) => {
    if (inclusao && campo.automatico) return;
    const controle = formulario.elements[campo.nome];
    dados[campo.nome] = campo.tipo === TIPO_PARAMETROS ? lerParametros(controle) : controle.value;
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
  const codigo = criar("pre", "caixa-sql__codigo", sql);
  caixa.append(criar("h3", "", "SQL executado"), criarBotaoCopiarSql(codigo), codigo);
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
    const pasta = config.modulo ?? "cadastros";
    const modulo = await carregarTela(pasta, nome);
    sql = modulo[nomeFuncao](argumento);
    if (!sql) {
      const aviso = `Escreva o SQL de ${nomeFuncao} em ${caminhoArquivoAluno(pasta, nome)}`;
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
 * Lê da caixa "SQL executado" a mensagem de erro deixada por executarAcao quando ela devolve
 * null (a função em si só avisa pela caixa).
 * @param {HTMLElement} caixa Caixa "SQL executado".
 * @returns {string} Texto do erro (com "Erro: " no início, quando o banco falhou).
 */
function textoErroDaCaixa(caixa) {
  return caixa.querySelector(".mensagem--erro")?.textContent || ERRO_PADRAO;
}

/**
 * Coloca o registro nos campos do formulário (alteração); campos automáticos ficam bloqueados.
 * @param {object} config Configuração do cadastro.
 * @param {HTMLFormElement} formulario Formulário do modal.
 * @param {object} linha Registro escolhido na consulta.
 * @returns {void}
 */
function preencherFormulario(config, formulario, linha) {
  config.campos.forEach((campo) => {
    const controle = formulario.elements[campo.nome];
    if (campo.tipo === TIPO_PARAMETROS) {
      definirParametros(controle, linha[campo.nome]);
      return;
    }
    controle.value = linha[campo.nome] ?? "";
    if (campo.automatico) controle.readOnly = true;
  });
}

/**
 * Remove a mensagem de erro do modal, se houver, e mostra a nova (quando informada).
 * @param {object} sessao Partes do modal aberto ({ corpo }).
 * @param {string} texto Texto do erro; vazio apenas limpa.
 * @returns {void}
 */
function mostrarErroNoModal(sessao, texto = "") {
  sessao.corpo.querySelector(".mensagem--erro")?.remove();
  if (texto) sessao.corpo.append(criar("p", "mensagem mensagem--erro", texto));
}

/**
 * Monta o texto do modal de confirmação ao salvar.
 * @param {object} config Configuração do cadastro.
 * @param {object|undefined} linha Registro em alteração; vazio na inclusão.
 * @returns {{ titulo: string, mensagem: string }} Título e mensagem curta.
 */
function textoConfirmacao(config, linha) {
  if (!linha) {
    return { titulo: "Confirmar inclusão", mensagem: "Deseja incluir este registro?" };
  }
  const codigo = linha[config.chave];
  return { titulo: "Confirmar alteração", mensagem: `Deseja alterar o registro ${codigo}?` };
}

/**
 * Confirma e salva o formulário do modal (inserir ou atualizar). Deu certo: fecha o modal e
 * recarrega a consulta. Deu erro: o modal continua aberto, com o erro dentro dele.
 * @param {object} contexto Estado da tela.
 * @param {object} sessao Partes do modal aberto ({ dialogo, corpo, formulario, linha }).
 * @returns {Promise<void>}
 */
async function salvarModal(contexto, sessao) {
  const { config, caixa } = contexto;
  const confirmado = await confirmar(textoConfirmacao(config, sessao.linha));
  if (!confirmado) return;
  mostrarErroNoModal(sessao);
  const botaoSalvar = sessao.formulario.querySelector("[type=submit]");
  botaoSalvar.disabled = true;
  const acao = sessao.linha ? ACAO_ATUALIZAR : ACAO_INSERIR;
  const dados = lerDados(sessao.formulario, config, !sessao.linha);
  const resultado = await executarAcao(contexto, acao, dados);
  botaoSalvar.disabled = false;
  if (!resultado) {
    mostrarErroNoModal(sessao, textoErroDaCaixa(caixa));
    return;
  }
  contexto.manterSql = true;
  sessao.dialogo.close();
  await contexto.consulta.recarregar();
}

/**
 * Abre o modal com o formulário: vazio para incluir, preenchido para alterar.
 * @param {object} contexto Estado da tela.
 * @param {object} [linha] Registro a alterar; sem ele, é uma inclusão.
 * @returns {void}
 */
function abrirModal(contexto, linha) {
  const { config } = contexto;
  const titulo = `${linha ? "Alterar" : "Incluir"} ${config.titulo}`;
  const { dialogo, corpo } = criarModal(titulo);
  const formulario = montarFormulario(config, () => dialogo.close());
  preencherOpcoes(contexto, formulario);
  if (linha) preencherFormulario(config, formulario, linha);
  const sessao = { dialogo, corpo, formulario, linha };
  formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();
    salvarModal(contexto, sessao);
  });
  corpo.append(formulario);
  dialogo.addEventListener("close", () => dialogo.remove(), { once: true });
  dialogo.showModal();
  const primeiro = config.campos.find(
    (campo) => !campo.automatico && campo.tipo !== TIPO_PARAMETROS,
  );
  if (primeiro) formulario.elements[primeiro.nome].focus();
}

/**
 * Confirma e exclui o registro, depois recarrega a consulta.
 * @param {object} contexto Estado da tela.
 * @param {object} linha Registro escolhido na consulta.
 * @returns {Promise<void>}
 */
async function excluirRegistro(contexto, linha) {
  const codigo = linha[contexto.config.chave];
  const confirmado = await confirmar({
    titulo: "Confirmar exclusão",
    mensagem: `Excluir o registro de código ${codigo}? Esta ação não pode ser desfeita.`,
    textoOk: "Excluir",
    perigo: true,
  });
  if (!confirmado) return;
  const resultado = await executarAcao(contexto, ACAO_EXCLUIR, codigo);
  if (!resultado) return;
  contexto.manterSql = true;
  await contexto.consulta.recarregar();
}

/**
 * Executa a listagem (mostrando o SQL na caixa) e devolve as linhas para a consulta. Logo
 * depois de incluir, alterar ou excluir, a caixa continua com o SQL dessa ação. O filtro do
 * último Consultar segue como argumento de listarX(filtro); as funções que não o usam (a maioria
 * dos cadastros) simplesmente o ignoram.
 * @param {object} contexto Estado da tela.
 * @param {{ campo: string, operador: string, valor: string, valor2: string }|null} [filtro]
 *   Filtro da consulta, ou null quando não há filtro (ou a tela não tem colunas com filtro).
 * @returns {Promise<object[]>} Linhas devolvidas por listarX().
 */
async function carregarLinhas(contexto, filtro = null) {
  const mostrarSql = !contexto.manterSql;
  contexto.manterSql = false;
  const resultado = await executarAcao(contexto, ACAO_LISTAR, filtro, mostrarSql);
  if (!resultado) {
    throw new Error(textoErroDaCaixa(contexto.caixa).replace(PREFIXO_ERRO, ""));
  }
  return resultado.dados ?? [];
}

/**
 * Opções do filtro "fk" de um campo: cada código e a descrição dele (as carregadas por
 * carregarOpcoes; no "select" de lista fixa, o próprio texto). Sem a tabela de origem, vazio.
 * @param {object} contexto Estado da tela.
 * @param {object} campo Campo da configuração com `filtro: "fk"`.
 * @returns {{ valor: string, texto: string }[]} Opções, com `valor` = código.
 */
function opcoesDoFiltro(contexto, campo) {
  const rotulos = contexto.rotulos[campo.nome];
  if (rotulos) return [...rotulos].map(([valor, texto]) => ({ valor, texto }));
  return (campo.opcoes ?? []).map((opcao) => ({ valor: opcao, texto: opcao }));
}

/**
 * Converte um campo do cadastro em coluna da consulta. Campo com `filtro` vira coluna com
 * `tipoFiltro`; o "fk" ainda leva as `opcoes` (o filtro compara pelo código e a grade mostra a
 * descrição, pelo `formatar`).
 * @param {object} contexto Estado da tela.
 * @param {object} campo Campo da configuração (de `campos` ou de `camposExtras`).
 * @returns {object} Coluna { nome, rotulo, tipo, formatar?, tipoFiltro?, opcoes? }.
 */
function montarColuna(contexto, campo) {
  const tipo = campo.tipo === "number" || campo.tipo === "date" ? campo.tipo : "text";
  const coluna = { nome: campo.nome, rotulo: campo.rotulo, tipo };
  if (campo.opcoesDe) coluna.formatar = (valor) => textoCelula(contexto, campo, valor);
  if (campo.tipo === TIPO_PARAMETROS) coluna.formatar = resumoParametros;
  if (campo.filtro) coluna.tipoFiltro = campo.filtro;
  if (campo.filtro === FILTRO_FK) coluna.opcoes = opcoesDoFiltro(contexto, campo);
  return coluna;
}

/**
 * Converte os campos do cadastro nas colunas da consulta (select vira texto; combobox ligado a
 * outra tabela mostra a descrição do código; "parametros" mostra um resumo da lista).
 * Se o cadastro tem `consulta` (lista de nomes), só essas colunas aparecem, nessa ordem;
 * os nomes podem vir de `campos` ou de `camposExtras` (colunas só de exibição). Precisa rodar
 * depois de carregarOpcoes, para as opções dos filtros "fk" já estarem no contexto.
 * @param {object} contexto Estado da tela.
 * @returns {object[]} Colunas { nome, rotulo, tipo, formatar, tipoFiltro, opcoes }.
 */
function montarColunas(contexto) {
  const { campos, consulta, camposExtras = [] } = contexto.config;
  const todos = [...campos, ...camposExtras];
  const exibidos = consulta
    ? consulta.map((nome) => todos.find((campo) => campo.nome === nome)).filter(Boolean)
    : campos;
  return exibidos.map((campo) => montarColuna(contexto, campo));
}

/**
 * Cria um filtro fixo para cada campo "select" com lista fixa de opções (estado, perfil...).
 * Campo com `filtro: "fk"` fica de fora: ele já é filtrado na linha "Filtro" da consulta.
 * @param {object} config Configuração do cadastro.
 * @returns {object[]} Filtros fixos { nome, rotulo, opcoes: [{ valor, texto }] }.
 */
function montarFiltrosFixos(config) {
  return config.campos
    .filter((campo) => campo.tipo === "select" && campo.opcoes && campo.filtro !== FILTRO_FK)
    .map((campo) => ({
      nome: campo.nome,
      rotulo: campo.rotulo,
      opcoes: campo.opcoes.map((opcao) => ({ valor: opcao, texto: opcao })),
    }));
}

/**
 * Monta a tela do cadastro dentro do container: título, consulta e caixa "SQL executado".
 * @param {HTMLElement} container Área do painel.
 * @param {string} nome Chave do cadastro em CADASTROS (produto, cliente, categoria...).
 * @returns {Promise<void>}
 */
export async function telaCadastro(container, nome) {
  const config = CADASTROS[nome];
  container.replaceChildren();
  const caixa = criar("section", "caixa-sql");
  caixa.hidden = true;
  const contexto = { nome, config, caixa, rotulos: {}, avisos: {}, manterSql: false };
  await carregarOpcoes(contexto);
  contexto.consulta = criarConsulta({
    colunas: montarColunas(contexto),
    filtrosFixos: montarFiltrosFixos(config),
    carregar: (filtro) => carregarLinhas(contexto, filtro),
    acoes: {
      incluir: () => abrirModal(contexto),
      alterar: (linha) => abrirModal(contexto, linha),
      excluir: (linha) => excluirRegistro(contexto, linha),
    },
  });
  container.replaceChildren(contexto.consulta.elemento, caixa);
  // A primeira listagem a própria consulta faz (criarConsulta já chama carregar).
}
