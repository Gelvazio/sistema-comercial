// Funções de apoio usadas por todos os cadastros (material didático).
// Aqui ficam: modo professor, montagem segura de valores SQL e carga dos cadastros.

const VALOR_MODO_PROFESSOR = "true";
// Cada módulo do menu tem uma pasta (cadastros, faturamento, compras, rh, financeiro,
// relatorios, config) com um arquivo por tela, que só monta o texto dos comandos SQL:
// - src/aluno/<módulo>/<tela>.js: versão do aluno, com as funções a fazer (TODO). Vai para o Git.
// - src/professor/<módulo>/<tela>.js: mesmo nome e funções, já feitas. Fora do Git.
const PASTA_ALUNO = "./aluno/";
const PASTA_PROFESSOR = "./professor/";

// Lista (sem carregar) os arquivos do aluno. Entram sempre.
const arquivosAluno = import.meta.glob("./aluno/*/*.js");

// Os do professor (com as respostas) só entram no "npm run dev": no "npm run build"
// import.meta.env.DEV vira false e o Vite não coloca as respostas no dist.
// Sem a pasta (máquina do aluno), nada aparece aqui e nada quebra.
const arquivosProfessor = import.meta.env.DEV ? import.meta.glob("./professor/*/*.js") : {};

/**
 * Diz se o sistema está no modo professor (variável VITE_PROFESSOR do .env).
 * @param {string|undefined} valor Valor da variável; por padrão lê do .env.
 * @returns {boolean} true somente se o valor for o texto "true".
 */
export function isProfessor(valor = import.meta.env.VITE_PROFESSOR) {
  return String(valor ?? "").trim().toLowerCase() === VALOR_MODO_PROFESSOR;
}

/**
 * Transforma um texto em literal SQL seguro: entre aspas simples, com cada aspa
 * simples do texto duplicada. Evita SQL injection e aspas quebradas.
 * Exemplo: o nome D'Avila vira 'D''Avila'.
 * @param {*} valor Valor digitado na tela.
 * @returns {string|null} Literal SQL entre aspas simples, ou null se estiver vazio.
 */
export function textoSql(valor) {
  if (valor === null || valor === undefined) return null;
  const texto = String(valor).trim();
  if (texto === "") return null;
  return `'${texto.replaceAll("'", "''")}'`;
}

/**
 * Transforma um valor em número para colocar no SQL (aceita vírgula decimal).
 * @param {*} valor Valor digitado na tela.
 * @returns {number|null} O número, ou null se estiver vazio.
 * @throws {Error} "Número inválido" quando o valor não é um número.
 */
export function numeroSql(valor) {
  if (valor === null || valor === undefined) return null;
  const texto = String(valor).trim().replace(",", ".");
  if (texto === "") return null;
  const numero = Number(texto);
  if (!Number.isFinite(numero)) throw new Error("Número inválido");
  return numero;
}

/**
 * Caminho, a partir de src, do arquivo do aluno de uma tela (usado nos avisos da tela).
 * @param {string} modulo Pasta do módulo (cadastros, faturamento, compras...).
 * @param {string} tela Nome do arquivo da tela, sem ".js".
 * @returns {string} Ex.: "src/aluno/cadastros/produto.js".
 */
export function caminhoArquivoAluno(modulo, tela) {
  return `src/aluno/${modulo}/${tela}.js`;
}

/**
 * Carrega o arquivo de SQL de uma tela: o do professor (src/professor/<módulo>/<tela>.js) se
 * estiver no modo professor e o arquivo existir; senão, o do aluno (src/aluno/<módulo>/<tela>.js).
 * @param {string} modulo Pasta do módulo (cadastros, faturamento, compras...).
 * @param {string} tela Nome do arquivo da tela, sem ".js".
 * @returns {Promise<object>} Módulo com as funções que montam o SQL da tela.
 * @throws {Error} Se o arquivo do aluno da tela não existir.
 */
export async function carregarTela(modulo, tela) {
  const caminhoProfessor = `${PASTA_PROFESSOR}${modulo}/${tela}.js`;
  const caminhoAluno = `${PASTA_ALUNO}${modulo}/${tela}.js`;
  const usaProfessor = isProfessor() && caminhoProfessor in arquivosProfessor;
  const carregar = usaProfessor ? arquivosProfessor[caminhoProfessor] : arquivosAluno[caminhoAluno];
  if (!carregar) throw new Error(`Arquivo ${caminhoArquivoAluno(modulo, tela)} não encontrado.`);
  return carregar();
}

/**
 * Pasta do módulo e nome da tela de uma página HTML aberta no painel, pelo endereço dela.
 * Ex.: "/faturamento/orcamento.html" → { modulo: "faturamento", tela: "orcamento" }.
 * @param {string} [caminho] Endereço da página; por padrão, o da página atual.
 * @returns {{modulo: string, tela: string}} Módulo e tela.
 */
export function telaDaPagina(caminho = location.pathname) {
  const partes = caminho.split("/").filter(Boolean);
  const tela = (partes.pop() ?? "").replace(/\.html$/, "");
  return { modulo: partes.pop() ?? "", tela };
}
