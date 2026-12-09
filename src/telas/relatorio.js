// Relatórios em HTML (módulos Relatórios e Compras), abertos dentro do painel.
// "Gerar relatório" pede o texto do SELECT ao arquivo da tela (src/aluno/<módulo>/<tela>.js ou,
// no modo professor, src/professor/<módulo>/<tela>.js), executa no banco com executarSql e
// preenche a tabela e o resumo da página com as linhas devolvidas.
//
// Como a página diz o que mostrar (atributos do HTML):
// - <th data-coluna="total" data-tipo="dinheiro">: a coluna é preenchida com o campo `total` de
//   cada linha do SELECT (alias com AS). Tipos: texto (padrão), data, dinheiro, inteiro e
//   percentual.
// - <strong data-resumo="soma" data-coluna="total">: valor do resumo do rodapé. Operações:
//   contar, soma e media. data-coluna aceita a multiplicação de duas colunas ("a*b") e
//   data-onde="coluna=valor" considera só as linhas com aquele valor.
import "../tema.js";
import "../estilos/temas.css";
import "../estilos/app.css";
import { caminhoArquivoAluno, carregarTela, telaDaPagina } from "../base.js";
import { executarSql } from "../supabase.js";
import { dataBr, numero, reais } from "./lancamentosFormato.js";
import { carregarComboboxDoBanco } from "./opcoesBanco.js";

const TRACO = "—";
const TEXTO_GERANDO = "Gerando o relatório…";
const TEXTO_SEM_REGISTROS = "Nenhum registro encontrado para os filtros escolhidos.";
const TIPOS_NUMERICOS = ["dinheiro", "inteiro", "percentual"];
const APENAS_CONSULTA = /^(select|with) /i;
const UMA_CASA = { minimumFractionDigits: 1, maximumFractionDigits: 1 };

/** Script do banco que cria cada tabela dos relatórios (para a dica de tabela inexistente). */
const SCRIPT_DA_TABELA = Object.fromEntries([
  ["db/01-produto.sql", ["produto"]],
  ["db/03-cliente-GABARITO.sql", ["cliente"]],
  ["db/07-documentos-GABARITO.sql", [
    "pedido_venda", "item_pedido_venda", "pedido_compra", "item_pedido_compra",
    "entrada_mercadoria", "item_entrada_mercadoria", "devolucao_fornecedor",
    "item_devolucao_fornecedor",
  ]],
  ["db/08-lancamentos-GABARITO.sql", ["conta_pagar", "conta_receber", "caixa"]],
].flatMap(([script, tabelas]) => tabelas.map((tabela) => [tabela, script])));

/** Formatação de cada tipo de coluna (o valor chega do banco: texto, número ou data). */
const FORMATOS = {
  texto: (valor) => String(valor),
  data: (valor) => dataBr(String(valor).slice(0, 10)),
  dinheiro: (valor) => reais(numero(valor)),
  inteiro: (valor) => numero(valor).toLocaleString("pt-BR", { maximumFractionDigits: 0 }),
  percentual: (valor) => `${numero(valor).toLocaleString("pt-BR", UMA_CASA)}%`,
};

/**
 * Formata o valor de uma célula; valor vazio vira um traço.
 * @param {*} valor Valor devolvido pelo SELECT.
 * @param {string} tipo Tipo da coluna (chave de FORMATOS).
 * @returns {string} Texto da célula.
 */
function formatarValor(valor, tipo) {
  if (valor === null || valor === undefined || valor === "") return TRACO;
  return (FORMATOS[tipo] ?? FORMATOS.texto)(valor);
}

/**
 * Valor de uma linha para o resumo: o da coluna ou, em "a*b", o produto das duas colunas.
 * @param {Record<string, *>} linha Linha do SELECT.
 * @param {string} expressao Nome da coluna ou "colunaA*colunaB".
 * @returns {number} Valor numérico (coluna vazia conta como 0).
 */
function valorDaLinha(linha, expressao) {
  return expressao.split("*").reduce((produto, nome) => produto * numero(linha[nome.trim()]), 1);
}

/** Operações do resumo do rodapé: como calcular e como mostrar o resultado. */
const OPERACOES = {
  contar: { calcular: (linhas) => linhas.length, formatar: FORMATOS.inteiro },
  soma: {
    calcular: (linhas, coluna) => linhas.reduce((total, l) => total + valorDaLinha(l, coluna), 0),
    formatar: FORMATOS.dinheiro,
  },
  media: {
    calcular: (linhas, coluna) => {
      const soma = linhas.reduce((total, l) => total + valorDaLinha(l, coluna), 0);
      return linhas.length ? soma / linhas.length : 0;
    },
    formatar: FORMATOS.dinheiro,
  },
};

/**
 * Nome da função de SQL de uma tela: "relatorio" + o nome da página em maiúsculas iniciais.
 * Ex.: "vendas-vendedor" → "relatorioVendasVendedor".
 * @param {string} tela Nome da página, sem ".html".
 * @returns {string} Nome da função exportada pelo arquivo da tela.
 */
function nomeDaFuncao(tela) {
  const partes = tela.split("-").map((parte) => parte.charAt(0).toUpperCase() + parte.slice(1));
  return `relatorio${partes.join("")}`;
}

/**
 * Explica o erro do banco em uma frase que ajude o aluno a resolver.
 * @param {Error} erro Erro devolvido pelo banco (ou pela montagem do SQL).
 * @returns {string} Texto do aviso.
 */
function explicarErro(erro) {
  const mensagem = erro.message ?? String(erro);
  const inexistente = /does not exist|não existe/i.test(mensagem);
  const tabela = mensagem.match(/(?:relation|relação) "(\w+)"/i)?.[1];
  if (mensagem.includes("executa_sql_autenticado")) {
    return "Rode db/02-executa-sql-autenticado.sql no SQL Editor do Supabase.";
  }
  if (inexistente && mensagem.includes("estoqueminimo")) {
    return "A coluna estoqueminimo não existe: rode SCRIPTS-AULA/database-POSTGRESQL.sql "
      + "no SQL Editor.";
  }
  if (inexistente && tabela) {
    const script = SCRIPT_DA_TABELA[tabela] ?? "o script db/*GABARITO*.sql da tabela";
    return `A tabela ${tabela} não existe: rode ${script} no SQL Editor do Supabase.`;
  }
  if (/autenticad|sess|jwt|auth/i.test(mensagem)) {
    return "Entre no sistema para gerar o relatório.";
  }
  return mensagem;
}

/**
 * Pede ao arquivo da tela (aluno ou professor) o texto do SELECT do relatório. Tira os espaços
 * das pontas e deixa um só espaço depois de "select"/"with": o banco reconhece a consulta pela
 * primeira palavra, e uma quebra de linha logo depois dela o faria tratar como comando.
 * @param {{modulo: string, nome: string}} tela Módulo e nome da página.
 * @param {Record<string, string>} filtros Valores dos campos de filtro do formulário.
 * @returns {Promise<string>} Texto do SELECT.
 * @throws {Error} Se falta a função, se ela devolve "" (aluno) ou se não é um SELECT.
 */
async function montarSql(tela, filtros) {
  const nomeFuncao = nomeDaFuncao(tela.nome);
  const caminho = caminhoArquivoAluno(tela.modulo, tela.nome);
  const arquivo = await carregarTela(tela.modulo, tela.nome);
  if (typeof arquivo[nomeFuncao] !== "function") {
    throw new Error(`Falta a função ${nomeFuncao} em ${caminho}`);
  }
  const sql = arquivo[nomeFuncao](filtros);
  if (!sql) throw new Error(`Escreva o SQL de ${nomeFuncao} em ${caminho}`);
  const consulta = sql.trim().replace(/^(\w+)\s+/, "$1 ");
  if (!APENAS_CONSULTA.test(consulta)) {
    throw new Error(`O relatório só executa SELECT (ou WITH ... SELECT): confira ${nomeFuncao}.`);
  }
  return consulta;
}

/**
 * Mostra o aviso da tela (erro ou sucesso).
 * @param {object} tela Estado da tela.
 * @param {string} texto Texto do aviso.
 * @param {boolean} [ehErro] true pinta o aviso como erro.
 * @returns {void}
 */
function avisar(tela, texto, ehErro = false) {
  tela.aviso.className = `mensagem ${ehErro ? "mensagem--erro" : "mensagem--sucesso"}`;
  tela.aviso.textContent = texto;
  tela.aviso.hidden = false;
}

/**
 * Cria a linha da tabela de resultado: uma célula por coluna do cabeçalho.
 * @param {Record<string, *>} linha Linha do SELECT.
 * @param {Array<{nome: string, tipo: string}>} colunas Colunas da tabela da página.
 * @returns {HTMLTableRowElement} Linha pronta para o tbody.
 */
function criarLinha(linha, colunas) {
  const linhaTabela = document.createElement("tr");
  colunas.forEach(({ nome, tipo }) => {
    const celula = linhaTabela.insertCell();
    celula.textContent = formatarValor(linha[nome], tipo);
    if (TIPOS_NUMERICOS.includes(tipo)) celula.style.textAlign = "right";
  });
  return linhaTabela;
}

/**
 * Calcula e escreve um item do resumo do rodapé.
 * @param {HTMLElement} elemento Elemento com data-resumo (contar, soma ou media).
 * @param {Array<Record<string, *>>} linhas Linhas do SELECT.
 * @returns {void}
 */
function escreverResumo(elemento, linhas) {
  const { resumo, coluna, onde } = elemento.dataset;
  const operacao = OPERACOES[resumo];
  if (!operacao) return;
  const [nomeFiltro, valorFiltro] = onde ? onde.split("=") : [];
  const consideradas = onde ? linhas.filter((l) => String(l[nomeFiltro]) === valorFiltro) : linhas;
  elemento.textContent = operacao.formatar(operacao.calcular(consideradas, coluna));
}

/**
 * Volta a tabela e o resumo ao estado de antes de gerar (sem linhas e com traços).
 * @param {object} tela Estado da tela.
 * @param {string} textoApoio Texto de apoio abaixo da tabela.
 * @returns {void}
 */
function limparResultado(tela, textoApoio) {
  tela.corpo.replaceChildren();
  tela.resumos.forEach((elemento) => { elemento.textContent = TRACO; });
  tela.apoio.textContent = textoApoio;
  tela.apoio.hidden = false;
}

/**
 * Preenche a tabela e o resumo com as linhas do SELECT (sem linhas, avisa e zera o resumo).
 * @param {object} tela Estado da tela.
 * @param {Array<Record<string, *>>} linhas Linhas devolvidas pelo banco.
 * @returns {void}
 */
function mostrarResultado(tela, linhas) {
  tela.corpo.replaceChildren(...linhas.map((linha) => criarLinha(linha, tela.colunas)));
  tela.resumos.forEach((elemento) => escreverResumo(elemento, linhas));
  tela.apoio.textContent = TEXTO_SEM_REGISTROS;
  tela.apoio.hidden = linhas.length > 0;
}

/**
 * Gera o relatório: monta o SELECT com os filtros, executa no banco e mostra o resultado.
 * Erros (SQL por escrever, tabela inexistente, banco recusando) vão para o aviso da tela.
 * @param {object} tela Estado da tela.
 * @returns {Promise<void>}
 */
async function gerarRelatorio(tela) {
  const botao = tela.formulario.querySelector("[type=submit]");
  tela.aviso.hidden = true;
  limparResultado(tela, TEXTO_GERANDO);
  botao.disabled = true;
  try {
    const sql = await montarSql(tela, Object.fromEntries(new FormData(tela.formulario)));
    const resultado = await executarSql(sql);
    if (!Array.isArray(resultado.dados)) {
      throw new Error("O banco não devolveu linhas: confira se o comando é um SELECT.");
    }
    mostrarResultado(tela, resultado.dados);
  } catch (erro) {
    limparResultado(tela, tela.textoInicial);
    avisar(tela, explicarErro(erro), true);
  } finally {
    botao.disabled = false;
  }
}

/**
 * Preenche as datas vazias do período com o mês atual (do dia 1 até hoje).
 * @returns {void}
 */
function preencherPeriodo() {
  const hoje = new Date();
  const inicio = new Date(hoje.getFullYear(), hoje.getMonth(), 1);
  // Data local (toISOString seria UTC: depois das 21h no Brasil daria o dia seguinte).
  const doisDigitos = (valor) => String(valor).padStart(2, "0");
  const paraCampo = (data) =>
    `${data.getFullYear()}-${doisDigitos(data.getMonth() + 1)}-${doisDigitos(data.getDate())}`;
  const de = document.querySelector("[name=data_inicio]");
  const ate = document.querySelector("[name=data_fim]");
  if (de && !de.value) de.value = paraCampo(inicio);
  if (ate && !ate.value) ate.value = paraCampo(hoje);
}

/**
 * Lê as colunas da tabela da página (data-coluna e data-tipo de cada <th>) e alinha à direita
 * o cabeçalho das colunas numéricas.
 * @returns {Array<{nome: string, tipo: string}>} Colunas, na ordem da tabela.
 */
function lerColunas() {
  return Array.from(document.querySelectorAll(".tabela thead th"), (cabecalho) => {
    const tipo = cabecalho.dataset.tipo ?? "texto";
    if (TIPOS_NUMERICOS.includes(tipo)) cabecalho.style.textAlign = "right";
    return { nome: cabecalho.dataset.coluna, tipo };
  });
}

/**
 * Cria o estado da tela: módulo e nome da página (pelo endereço), elementos e colunas.
 * @returns {object} Estado da tela.
 */
function criarTela() {
  const { modulo, tela: nome } = telaDaPagina();
  const apoio = document.querySelector(".area-tabela .texto-apoio");
  return {
    modulo,
    nome,
    formulario: document.getElementById("formulario"),
    aviso: document.getElementById("aviso"),
    corpo: document.querySelector(".tabela tbody"),
    apoio,
    textoInicial: apoio.textContent,
    colunas: lerColunas(),
    resumos: Array.from(document.querySelectorAll("[data-resumo]")),
  };
}

/**
 * Liga o botão Gerar relatório, o Limpar filtros e o Imprimir.
 * @returns {void}
 */
function iniciar() {
  const tela = criarTela();
  tela.formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();
    if (!tela.formulario.reportValidity()) return;
    gerarRelatorio(tela);
  });
  tela.formulario.addEventListener("reset", () => {
    tela.aviso.hidden = true;
    limparResultado(tela, tela.textoInicial);
    requestAnimationFrame(preencherPeriodo);
  });
  document.getElementById("botao-imprimir").addEventListener("click", () => window.print());
  preencherPeriodo();
}

iniciar();
carregarComboboxDoBanco();
