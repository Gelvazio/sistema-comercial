// Funções de apoio usadas por todos os cadastros (material didático).
// Aqui ficam: modo professor, montagem segura de valores SQL e carga dos cadastros.

const VALOR_MODO_PROFESSOR = "true";
const PASTA_CADASTROS = "./cadastros/";
const PASTA_PROFESSOR = "./professor/";

// Lista (sem carregar) os arquivos de src/cadastros. Os do aluno entram sempre.
const arquivosAluno = import.meta.glob("./cadastros/*.js");

// Os do professor (com as respostas) ficam em src/professor/, com o mesmo nome do arquivo do
// aluno, e essa pasta não vai para o Git. Só entram no "npm run dev": no "npm run build"
// import.meta.env.DEV vira false e o Vite não coloca as respostas no dist.
// Sem a pasta (máquina do aluno), nada aparece aqui e nada quebra.
const arquivosProfessor = import.meta.env.DEV ? import.meta.glob("./professor/*.js") : {};

const arquivosCadastro = { ...arquivosAluno, ...arquivosProfessor };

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
 * Carrega o módulo de um cadastro: o do professor (src/professor/<nome>.js) se estiver no
 * modo professor e o arquivo existir; senão, o do aluno (src/cadastros/<nome>.js).
 * @param {string} nome "produto", "cliente" ou "usuario".
 * @returns {Promise<object>} Módulo com as 4 funções do cadastro.
 * @throws {Error} Se o arquivo do cadastro não existir.
 */
export async function carregarCadastro(nome) {
  const caminhoProfessor = `${PASTA_PROFESSOR}${nome}.js`;
  const caminhoAluno = `${PASTA_CADASTROS}${nome}.js`;
  const usaProfessor = isProfessor() && caminhoProfessor in arquivosCadastro;
  const carregar = arquivosCadastro[usaProfessor ? caminhoProfessor : caminhoAluno];
  if (!carregar) throw new Error(`Arquivo ${caminhoAluno} não encontrado.`);
  return carregar();
}
