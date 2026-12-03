// Configuração dos cadastros: título, chave, campos do formulário e nomes das funções SQL.
// Para criar um cadastro novo, basta acrescentar uma entrada aqui e o arquivo em src/aluno/<modulo> (e em src/professor/<modulo>).

const SIGLAS_ESTADOS = [
  "AC", "AL", "AP", "AM", "BA", "CE", "DF", "ES", "GO", "MA", "MT", "MS", "MG", "PA",
  "PB", "PR", "PE", "PI", "RJ", "RN", "RS", "RO", "RR", "SC", "SP", "SE", "TO",
];
const PERFIS_USUARIO = ["admin", "vendedor"];

/**
 * Campos do formulário:
 * - nome: coluna da tabela; rotulo: texto da tela; tipo: "text", "number", "email" ou "select"
 * - obrigatorio: a tela exige o preenchimento
 * - automatico: o banco gera o valor (vazio ao inserir, bloqueado ao editar)
 * - opcoes: lista fixa do "select"; passo: passo do input numérico
 * - opcoesDe: "select" ligado a outra tabela: { sql, valor, texto } (o valor gravado é o
 *   código; a tela mostra o texto, inclusive na listagem)
 */
export const CADASTROS = {
  produto: {
    titulo: "Produto",
    chave: "codigo",
    funcoes: {
      inserir: "inserirProduto",
      listar: "listarProduto",
      atualizar: "atualizarProduto",
      excluir: "excluirProduto",
    },
    campos: [
      { nome: "codigo", rotulo: "Código", tipo: "number", automatico: true },
      { nome: "descricao", rotulo: "Descrição", tipo: "text", obrigatorio: true },
      { nome: "preco", rotulo: "Preço", tipo: "number", passo: "0.01", obrigatorio: true },
      {
        nome: "id_categoria", rotulo: "Categoria", tipo: "select",
        opcoesDe: {
          sql: "select codigo, descricao from categoria order by descricao",
          valor: "codigo",
          texto: "descricao",
        },
      },
    ],
  },
  cliente: {
    titulo: "Cliente",
    chave: "codigo",
    funcoes: {
      inserir: "inserirCliente",
      listar: "listarCliente",
      atualizar: "atualizarCliente",
      excluir: "excluirCliente",
    },
    campos: [
      { nome: "codigo", rotulo: "Código", tipo: "number", automatico: true },
      { nome: "nome", rotulo: "Nome", tipo: "text", obrigatorio: true },
      { nome: "idade", rotulo: "Idade", tipo: "number", passo: "1" },
      { nome: "telefone", rotulo: "Telefone", tipo: "text" },
      { nome: "estado", rotulo: "Estado", tipo: "select", opcoes: SIGLAS_ESTADOS },
      { nome: "cidade", rotulo: "Cidade", tipo: "text" },
      { nome: "salario", rotulo: "Salário", tipo: "number", passo: "0.01" },
    ],
  },
  usuario: {
    titulo: "Usuários",
    chave: "codigo",
    funcoes: {
      inserir: "inserirUsuario",
      listar: "listarUsuario",
      atualizar: "atualizarUsuario",
      excluir: "excluirUsuario",
    },
    campos: [
      { nome: "codigo", rotulo: "Código", tipo: "number", automatico: true },
      { nome: "nome", rotulo: "Nome", tipo: "text", obrigatorio: true },
      { nome: "email", rotulo: "E-mail", tipo: "email", obrigatorio: true },
      {
        nome: "perfil", rotulo: "Perfil", tipo: "select",
        opcoes: PERFIS_USUARIO, obrigatorio: true,
      },
    ],
  },
  categoria: {
    titulo: "Categoria",
    chave: "codigo",
    funcoes: {
      inserir: "inserirCategoria",
      listar: "listarCategoria",
      atualizar: "atualizarCategoria",
      excluir: "excluirCategoria",
    },
    campos: [
      { nome: "codigo", rotulo: "Código", tipo: "number", automatico: true },
      { nome: "descricao", rotulo: "Descrição", tipo: "text", obrigatorio: true },
    ],
  },
  fornecedor: {
    titulo: "Fornecedor",
    chave: "codigo",
    funcoes: {
      inserir: "inserirFornecedor",
      listar: "listarFornecedor",
      atualizar: "atualizarFornecedor",
      excluir: "excluirFornecedor",
    },
    campos: [
      { nome: "codigo", rotulo: "Código", tipo: "number", automatico: true },
      { nome: "razao_social", rotulo: "Razão social", tipo: "text", obrigatorio: true },
      { nome: "cnpj", rotulo: "CNPJ (só os 14 números)", tipo: "text", obrigatorio: true },
      { nome: "telefone", rotulo: "Telefone", tipo: "text" },
      { nome: "email", rotulo: "E-mail", tipo: "email" },
      { nome: "cidade", rotulo: "Cidade", tipo: "text", obrigatorio: true },
      {
        nome: "estado", rotulo: "Estado", tipo: "select",
        opcoes: SIGLAS_ESTADOS, obrigatorio: true,
      },
    ],
  },
};
