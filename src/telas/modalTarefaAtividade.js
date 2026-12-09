// Modal "Tarefa" de uma tela de cadastro: edita os 4 SQLs da tarefa (insert, update, consulta
// e delete) com uma visualização formatada (realce de sintaxe em CSS) ao lado de cada campo.
// O texto do SQL nunca entra por innerHTML: os trechos viram nós de texto dentro de <span>.
import "../estilos/tarefa-atividade.css";
import { criarModal } from "../modal.js";

const CAMPOS_SQL = [
  { chave: "insert", rotulo: "SQL DE INSERT" },
  { chave: "update", rotulo: "SQL DE UPDATE" },
  { chave: "consulta", rotulo: "SQL DE CONSULTA" },
  { chave: "delete", rotulo: "SQL DE DELETE" },
];

const PALAVRAS_CHAVE = new Set([
  "SELECT", "DISTINCT", "FROM", "WHERE", "AND", "OR", "NOT", "IN", "IS", "NULL", "LIKE",
  "ILIKE", "BETWEEN", "EXISTS", "AS", "ON", "INSERT", "INTO", "VALUES", "UPDATE", "SET",
  "DELETE", "JOIN", "INNER", "LEFT", "RIGHT", "FULL", "OUTER", "CROSS", "ORDER", "GROUP",
  "BY", "HAVING", "LIMIT", "OFFSET", "ASC", "DESC", "UNION", "ALL", "RETURNING", "CASE",
  "WHEN", "THEN", "ELSE", "END", "COUNT", "SUM", "AVG", "MIN", "MAX", "COALESCE", "TRUE",
  "FALSE", "DEFAULT", "WITH", "USING",
]);

// Ordem dos grupos: comentário, texto entre aspas, número, palavra, parâmetro (:nome, $1, ?)
const PADRAO_TRECHO = new RegExp(
  "(--[^\\n]*|/\\*[\\s\\S]*?(?:\\*/|$))" +
  "|('(?:[^']|'')*'?)" +
  "|(\\b\\d+(?:\\.\\d+)?\\b)" +
  "|([A-Za-z_][A-Za-z0-9_]*)" +
  "|(:[A-Za-z_]\\w*|\\$\\d+|\\?)",
  "g",
);

/**
 * Descobre a classe CSS de um trecho achado pelo padrão do realce.
 * @param {RegExpMatchArray} achado Resultado do padrão, com os grupos preenchidos.
 * @returns {string} Classe CSS do trecho, ou "" quando o trecho é texto comum.
 */
function classeDoTrecho(achado) {
  const [, comentario, texto, numero, palavra, parametro] = achado;
  if (comentario) return "sql-comentario";
  if (texto) return "sql-texto";
  if (numero) return "sql-numero";
  if (parametro) return "sql-parametro";
  if (palavra && PALAVRAS_CHAVE.has(palavra.toUpperCase())) return "sql-palavra-chave";
  return "";
}

/**
 * Cria o nó de um trecho: <span> com a classe quando há realce, senão só texto.
 * O conteúdo entra por textContent, então o navegador escapa qualquer HTML.
 * @param {string} trecho Texto do trecho.
 * @param {string} classe Classe CSS do realce ("" = texto comum).
 * @returns {Node} Nó pronto para entrar no <code>.
 */
function criarNoDoTrecho(trecho, classe) {
  if (!classe) return document.createTextNode(trecho);
  const marca = document.createElement("span");
  marca.className = classe;
  marca.textContent = trecho;
  return marca;
}

/**
 * Monta os nós (texto e <span>) do SQL com as palavras-chave, textos e números realçados.
 * @param {string} sql Texto do SQL como o usuário digitou.
 * @returns {Node[]} Nós na mesma ordem do texto original.
 */
export function montarNosSqlFormatado(sql) {
  const nos = [];
  let posicao = 0;
  for (const achado of sql.matchAll(PADRAO_TRECHO)) {
    const classe = classeDoTrecho(achado);
    if (!classe) continue;
    if (achado.index > posicao) nos.push(document.createTextNode(sql.slice(posicao, achado.index)));
    nos.push(criarNoDoTrecho(achado[0], classe));
    posicao = achado.index + achado[0].length;
  }
  if (posicao < sql.length) nos.push(document.createTextNode(sql.slice(posicao)));
  return nos;
}

/**
 * Atualiza o painel formatado com o SQL atual do campo.
 * @param {HTMLElement} codigo Elemento <code> do painel formatado.
 * @param {string} sql Texto do SQL.
 * @returns {void}
 */
function atualizarVisualizacao(codigo, sql) {
  codigo.replaceChildren(...montarNosSqlFormatado(sql));
}

/**
 * Cria o bloco de um SQL: rótulo, textarea editável e painel formatado.
 * @param {{ chave: string, rotulo: string }} campo Qual SQL é o bloco.
 * @param {string} valorInicial SQL já gravado na tarefa (pode ser vazio).
 * @returns {{ bloco: HTMLElement, entrada: HTMLTextAreaElement }} Bloco e o textarea dele.
 */
function criarBlocoSql(campo, valorInicial) {
  const bloco = document.createElement("section");
  bloco.className = "tarefa-sql";
  const rotulo = document.createElement("label");
  rotulo.className = "tarefa-sql__rotulo";
  rotulo.textContent = campo.rotulo;
  const entrada = document.createElement("textarea");
  entrada.className = "tarefa-sql__entrada";
  entrada.id = `tarefa-sql-${campo.chave}`;
  entrada.name = campo.chave;
  rotulo.htmlFor = entrada.id;
  entrada.rows = 7;
  entrada.spellcheck = false;
  entrada.value = valorInicial;
  const painel = document.createElement("pre");
  painel.className = "sql-formatado";
  painel.setAttribute("aria-label", `Visualização formatada: ${campo.rotulo}`);
  const codigo = document.createElement("code");
  painel.append(codigo);
  atualizarVisualizacao(codigo, valorInicial);
  entrada.addEventListener("input", () => atualizarVisualizacao(codigo, entrada.value));
  bloco.append(rotulo, entrada, painel);
  return { bloco, entrada };
}

/**
 * Cria um botão do rodapé do modal.
 * @param {string} texto Texto do botão.
 * @param {string} classe Classes CSS.
 * @returns {HTMLButtonElement} Botão do tipo "button".
 */
function criarBotao(texto, classe) {
  const botao = document.createElement("button");
  botao.type = "button";
  botao.className = classe;
  botao.textContent = texto;
  return botao;
}

/**
 * Lê os 4 SQLs digitados, na forma que o contrato do modal devolve.
 * @param {Record<string, HTMLTextAreaElement>} entradas Textareas por chave do campo.
 * @returns {{ insert: string, update: string, consulta: string, delete: string }} Valores.
 */
function lerValores(entradas) {
  const valores = {};
  for (const campo of CAMPOS_SQL) valores[campo.chave] = entradas[campo.chave].value.trim();
  return valores;
}

/**
 * Confirma: chama aoConfirmar e fecha; se der erro, mostra a mensagem e mantém o modal aberto.
 * @param {{ dialogo: HTMLDialogElement, mensagem: HTMLElement, botao: HTMLButtonElement }} partes
 *   Partes do modal que mudam durante a confirmação.
 * @param {Function} aoConfirmar Função do chamador, pode ser async.
 * @param {object} valores Os 4 SQLs digitados.
 * @returns {Promise<void>} Termina quando fechou ou mostrou o erro.
 */
async function confirmarTarefa({ dialogo, mensagem, botao }, aoConfirmar, valores) {
  mensagem.hidden = true;
  botao.disabled = true;
  try {
    await aoConfirmar(valores);
    dialogo.close();
  } catch (erro) {
    mensagem.textContent = erro?.message || "Não foi possível salvar a tarefa.";
    mensagem.hidden = false;
  } finally {
    botao.disabled = false;
  }
}

/**
 * Abre o modal "Tarefa — <nomeTela>" com os 4 SQLs editáveis e a visualização formatada.
 * @param {string} nomeTela Nome da tela de cadastro (ex.: "Produto").
 * @param {{ insert?: string, update?: string, consulta?: string, delete?: string }} tarefaAtual
 *   SQLs já gravados (pode vir vazio).
 * @param {(valores: { insert: string, update: string, consulta: string, delete: string })
 *   => (void | Promise<void>)} aoConfirmar Chamada ao Confirmar; se lançar erro, o modal fica.
 * @param {string} [erroCarga] Falha ao ler a tarefa: mostra o aviso e desabilita Confirmar,
 *   para não gravar vazio sobre o que já estava salvo.
 * @returns {Promise<void>} Resolve quando o modal fecha (Cancelar, Esc, ✕ ou Confirmar).
 */
export function abrirModalTarefa(nomeTela, tarefaAtual, aoConfirmar, erroCarga = "") {
  const { dialogo, corpo } = criarModal(`Tarefa — ${nomeTela}`, "modal--largo modal--tarefa");
  const entradas = {};
  const lista = document.createElement("div");
  lista.className = "tarefa-sql-lista";
  for (const campo of CAMPOS_SQL) {
    const { bloco, entrada } = criarBlocoSql(campo, tarefaAtual?.[campo.chave] ?? "");
    entradas[campo.chave] = entrada;
    lista.append(bloco);
  }
  const mensagem = document.createElement("p");
  mensagem.className = "mensagem mensagem--erro tarefa-sql__erro";
  mensagem.setAttribute("role", "alert");
  mensagem.hidden = !erroCarga;
  mensagem.textContent = erroCarga;
  const cancelar = criarBotao("Cancelar", "botao");
  const confirmar = criarBotao("Confirmar", "botao botao--primario");
  confirmar.disabled = Boolean(erroCarga);
  const rodape = document.createElement("div");
  rodape.className = "tarefa-sql__botoes";
  rodape.append(cancelar, confirmar);
  cancelar.addEventListener("click", () => dialogo.close());
  confirmar.addEventListener("click", () => confirmarTarefa(
    { dialogo, mensagem, botao: confirmar }, aoConfirmar, lerValores(entradas),
  ));
  corpo.append(lista, mensagem, rodape);
  return new Promise((resolver) => {
    dialogo.addEventListener("close", () => {
      dialogo.remove();
      resolver();
    }, { once: true });
    dialogo.showModal();
  });
}
