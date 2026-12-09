// Configuração dos cadastros: título, chave, campos do formulário e nomes das funções SQL.
// Para criar um cadastro novo, basta acrescentar uma entrada aqui e o arquivo em
// src/aluno/<modulo> (e em src/professor/<modulo>); o nome do arquivo é a chave da entrada.

const SIGLAS_ESTADOS = [
  "AC", "AL", "AP", "AM", "BA", "CE", "DF", "ES", "GO", "MA", "MT", "MS", "MG", "PA",
  "PB", "PR", "PE", "PI", "RJ", "RN", "RS", "RO", "RR", "SC", "SP", "SE", "TO",
];
const CAMPO_SITUACAO = {
  nome: "situacao", rotulo: "Situação", tipo: "select",
  opcoes: ["Ativo", "Inativo"], obrigatorio: true,
};

/**
 * Nomes das quatro funções de SQL de um cadastro (as que ficam em src/aluno/<modulo>/<nome>.js).
 * @param {string} sufixo Nome do cadastro em PascalCase (ex.: "Cargo", "FolhaPagamento").
 * @returns {{inserir: string, listar: string, atualizar: string, excluir: string}} Nomes.
 */
function funcoesDe(sufixo) {
  return {
    inserir: `inserir${sufixo}`,
    listar: `listar${sufixo}`,
    atualizar: `atualizar${sufixo}`,
    excluir: `excluir${sufixo}`,
  };
}

/**
 * Opções de um combobox ligado a uma tabela com chave "id" (as tabelas de RH e Config).
 * @param {string} tabela Nome da tabela de origem.
 * @param {string} [texto] Coluna que a tela mostra no combobox.
 * @returns {{sql: string, valor: string, texto: string}} Valor para o campo `opcoesDe`.
 */
function opcoesDaTabela(tabela, texto = "nome") {
  return { sql: `select id, ${texto} from ${tabela} order by ${texto}`, valor: "id", texto };
}

/**
 * Opções de um combobox ligado a uma tabela com chave "codigo" (categoria, fornecedor,
 * unidade, classe...). A tela sempre recebe o texto na coluna "descricao".
 * @param {string} tabela Nome da tabela de origem.
 * @param {string} [coluna] Coluna da tabela que vira o texto do combobox.
 * @returns {{sql: string, valor: string, texto: string}} Valor para o campo `opcoesDe`.
 */
function opcoesPorCodigo(tabela, coluna = "descricao") {
  const selecionada = coluna === "descricao" ? coluna : `${coluna} as descricao`;
  return {
    sql: `select codigo, ${selecionada} from ${tabela} order by ${coluna}`,
    valor: "codigo",
    texto: "descricao",
  };
}

/**
 * Campos do formulário:
 * - nome: coluna da tabela; rotulo: texto da tela; tipo: "text", "number", "email", "date",
 *   "time", "month", "select" ou "parametros" (lista editável de parâmetros, coluna jsonb)
 * - obrigatorio: a tela exige o preenchimento
 * - automatico: o banco gera o valor (vazio ao inserir, bloqueado ao editar)
 * - opcoes: lista fixa do "select"; passo: passo do input numérico
 * - opcoesDe: "select" ligado a outra tabela: { sql, valor, texto } (o valor gravado é o
 *   código; a tela mostra o texto, inclusive na listagem)
 * - filtro: como o campo é filtrado na consulta: "texto", "numero" ou "fk" (chave estrangeira,
 *   escolhida num combobox). Só o cadastro de produto usa: o listarProduto aceita o filtro.
 *   Cliente, usuário e transportadora têm chave estrangeira (id_estado, id_perfil) como
 *   "select" com opcoesDe e SEM `filtro`, porque o listar deles não recebe filtro.
 * - Os nomes das colunas são os do script SCRIPTS-AULA/database-POSTGRESQL.sql.
 *
 * Opcionais: consulta (nomes das colunas da grade, na ordem; sem ela a grade mostra todos os
 * campos) e camposExtras (colunas só de exibição, vindas do listar, fora do formulário).
 *
 * Cada cadastro também tem: modulo (pasta em src/aluno e src/professor; padrão "cadastros"),
 * chave (coluna da chave primária) e funcoes (nomes das quatro funções de SQL).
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
    consulta: [
      "codigo", "descricao", "estoque", "preco", "id_categoria", "id_fornecedor",
      "id_unidade", "id_classe",
      "peso", "altura", "largura", "comprimento",
    ],
    camposExtras: [{ nome: "estoque", rotulo: "Estoque", tipo: "number", filtro: "numero" }],
    campos: [
      { nome: "codigo", rotulo: "Código", tipo: "number", automatico: true, filtro: "numero" },
      {
        nome: "descricao", rotulo: "Descrição", tipo: "text",
        obrigatorio: true, filtro: "texto",
      },
      {
        nome: "preco", rotulo: "Preço", tipo: "number", passo: "0.01",
        obrigatorio: true, filtro: "numero",
      },
      {
        nome: "id_categoria", rotulo: "Categoria", tipo: "select", filtro: "fk",
        opcoesDe: opcoesPorCodigo("categoria"),
      },
      {
        nome: "id_fornecedor", rotulo: "Fornecedor", tipo: "select", filtro: "fk",
        opcoesDe: opcoesPorCodigo("fornecedor", "nome"),
      },
      { nome: "estoqueminimo", rotulo: "Estoque mínimo", tipo: "number", filtro: "numero" },
      { nome: "estoquemaximo", rotulo: "Estoque máximo", tipo: "number", filtro: "numero" },
      { nome: "pontopedido", rotulo: "Ponto de pedido", tipo: "number", filtro: "numero" },
      {
        nome: "id_unidade", rotulo: "Unidade", tipo: "select", filtro: "fk",
        opcoesDe: opcoesPorCodigo("unidade"),
      },
      {
        nome: "id_classe", rotulo: "Classe", tipo: "select", filtro: "fk",
        opcoesDe: opcoesPorCodigo("classe"),
      },
      { nome: "peso", rotulo: "Peso (kg)", tipo: "number", passo: "0.01", filtro: "numero" },
      { nome: "altura", rotulo: "Altura (cm)", tipo: "number", passo: "0.01", filtro: "numero" },
      { nome: "largura", rotulo: "Largura (cm)", tipo: "number", passo: "0.01", filtro: "numero" },
      {
        nome: "comprimento", rotulo: "Comprimento (cm)", tipo: "number",
        passo: "0.01", filtro: "numero",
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
      {
        nome: "id_estado", rotulo: "Estado", tipo: "select",
        opcoesDe: opcoesPorCodigo("estado", "sigla"),
      },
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
      { nome: "id_perfil", rotulo: "Perfil", tipo: "select", opcoesDe: opcoesPorCodigo("perfil") },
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
      { nome: "nome", rotulo: "Nome", tipo: "text", obrigatorio: true },
      { nome: "cnpj", rotulo: "CNPJ", tipo: "text" },
      { nome: "telefone", rotulo: "Telefone", tipo: "text" },
      { nome: "email", rotulo: "E-mail", tipo: "email" },
    ],
  },
  // ---------- Compras (módulo compras) ----------
  comprador: {
    titulo: "Comprador",
    modulo: "compras",
    chave: "id",
    funcoes: funcoesDe("Comprador"),
    campos: [
      { nome: "id", rotulo: "Código", tipo: "number", automatico: true },
      { nome: "nome", rotulo: "Nome", tipo: "text", obrigatorio: true },
      { nome: "email", rotulo: "E-mail", tipo: "email" },
      { nome: "telefone", rotulo: "Telefone", tipo: "text" },
      {
        nome: "situacao", rotulo: "Situação", tipo: "select",
        opcoes: ["Ativo", "Inativo"], obrigatorio: true,
      },
    ],
  },
  conferente: {
    titulo: "Conferente",
    modulo: "compras",
    chave: "id",
    funcoes: funcoesDe("Conferente"),
    campos: [
      { nome: "id", rotulo: "Código", tipo: "number", automatico: true },
      { nome: "nome", rotulo: "Nome", tipo: "text", obrigatorio: true },
      { nome: "email", rotulo: "E-mail", tipo: "email" },
      { nome: "telefone", rotulo: "Telefone", tipo: "text" },
      {
        nome: "situacao", rotulo: "Situação", tipo: "select",
        opcoes: ["Ativo", "Inativo"], obrigatorio: true,
      },
    ],
  },
  // ---------- RH (módulo rh) ----------
  setor: {
    titulo: "Setor da Empresa",
    modulo: "rh",
    chave: "id",
    funcoes: funcoesDe("Setor"),
    campos: [
      { nome: "id", rotulo: "Código", tipo: "number", automatico: true },
      { nome: "nome", rotulo: "Nome do setor", tipo: "text", obrigatorio: true },
      { nome: "localizacao", rotulo: "Localização", tipo: "text" },
      { nome: "descricao", rotulo: "Descrição", tipo: "text" },
    ],
  },
  departamento: {
    titulo: "Departamento",
    modulo: "rh",
    chave: "id",
    funcoes: funcoesDe("Departamento"),
    campos: [
      { nome: "id", rotulo: "Código", tipo: "number", automatico: true },
      { nome: "nome", rotulo: "Nome do departamento", tipo: "text", obrigatorio: true },
      { nome: "centro_custo", rotulo: "Centro de custo", tipo: "text" },
      { nome: "descricao", rotulo: "Descrição", tipo: "text" },
    ],
  },
  cargo: {
    titulo: "Cargo",
    modulo: "rh",
    chave: "id",
    funcoes: funcoesDe("Cargo"),
    campos: [
      { nome: "id", rotulo: "Código", tipo: "number", automatico: true },
      { nome: "nome", rotulo: "Nome do cargo", tipo: "text", obrigatorio: true },
      { nome: "descricao", rotulo: "Descrição", tipo: "text" },
      {
        nome: "salario_base", rotulo: "Salário base", tipo: "number",
        passo: "0.01", obrigatorio: true,
      },
    ],
  },
  funcionario: {
    titulo: "Funcionário",
    modulo: "rh",
    chave: "id",
    funcoes: funcoesDe("Funcionario"),
    campos: [
      { nome: "id", rotulo: "Código", tipo: "number", automatico: true },
      { nome: "nome", rotulo: "Nome", tipo: "text", obrigatorio: true },
      { nome: "cpf", rotulo: "CPF (só os 11 números)", tipo: "text", obrigatorio: true },
      { nome: "data_nascimento", rotulo: "Data de nascimento", tipo: "date" },
      { nome: "telefone", rotulo: "Telefone", tipo: "text" },
      { nome: "email", rotulo: "E-mail", tipo: "email" },
      { nome: "data_admissao", rotulo: "Data de admissão", tipo: "date", obrigatorio: true },
      { nome: "salario", rotulo: "Salário", tipo: "number", passo: "0.01", obrigatorio: true },
      {
        nome: "situacao", rotulo: "Situação", tipo: "select",
        opcoes: ["ativo", "afastado", "desligado"], obrigatorio: true,
      },
      {
        nome: "id_cargo", rotulo: "Cargo", tipo: "select",
        opcoesDe: opcoesDaTabela("cargo"), obrigatorio: true,
      },
      { nome: "id_setor", rotulo: "Setor", tipo: "select", opcoesDe: opcoesDaTabela("setor") },
      {
        nome: "id_departamento", rotulo: "Departamento", tipo: "select",
        opcoesDe: opcoesDaTabela("departamento"),
      },
    ],
  },
  folha_pagamento: {
    titulo: "Folha de Pagamento",
    modulo: "rh",
    chave: "id",
    funcoes: funcoesDe("FolhaPagamento"),
    campos: [
      { nome: "id", rotulo: "Código", tipo: "number", automatico: true },
      {
        nome: "id_funcionario", rotulo: "Funcionário", tipo: "select",
        opcoesDe: opcoesDaTabela("funcionario"), obrigatorio: true,
      },
      { nome: "competencia", rotulo: "Competência (mês/ano)", tipo: "month", obrigatorio: true },
      {
        nome: "salario_bruto", rotulo: "Salário bruto", tipo: "number",
        passo: "0.01", obrigatorio: true,
      },
      {
        nome: "proventos", rotulo: "Proventos (horas extras, bônus)", tipo: "number",
        passo: "0.01", obrigatorio: true,
      },
      {
        nome: "descontos", rotulo: "Descontos (INSS, IR...)", tipo: "number",
        passo: "0.01", obrigatorio: true,
      },
      {
        nome: "salario_liquido", rotulo: "Salário líquido", tipo: "number",
        passo: "0.01", automatico: true,
      },
      { nome: "data_pagamento", rotulo: "Data do pagamento", tipo: "date" },
    ],
  },
  dependente: {
    titulo: "Dependente",
    modulo: "rh",
    chave: "id",
    funcoes: funcoesDe("Dependente"),
    campos: [
      { nome: "id", rotulo: "Código", tipo: "number", automatico: true },
      {
        nome: "id_funcionario", rotulo: "Funcionário", tipo: "select",
        opcoesDe: opcoesDaTabela("funcionario"), obrigatorio: true,
      },
      { nome: "nome", rotulo: "Nome do dependente", tipo: "text", obrigatorio: true },
      {
        nome: "parentesco", rotulo: "Parentesco", tipo: "select",
        opcoes: ["filho", "conjuge", "pai", "mae", "outro"], obrigatorio: true,
      },
      { nome: "data_nascimento", rotulo: "Data de nascimento", tipo: "date" },
      { nome: "cpf", rotulo: "CPF (só os 11 números)", tipo: "text" },
    ],
  },
  ponto_frequencia: {
    titulo: "Ponto / Frequência",
    modulo: "rh",
    chave: "id",
    funcoes: funcoesDe("PontoFrequencia"),
    campos: [
      { nome: "id", rotulo: "Código", tipo: "number", automatico: true },
      {
        nome: "id_funcionario", rotulo: "Funcionário", tipo: "select",
        opcoesDe: opcoesDaTabela("funcionario"), obrigatorio: true,
      },
      { nome: "data_ponto", rotulo: "Data", tipo: "date", obrigatorio: true },
      { nome: "hora_entrada", rotulo: "Entrada", tipo: "time" },
      { nome: "hora_saida", rotulo: "Saída", tipo: "time" },
      {
        nome: "situacao", rotulo: "Situação", tipo: "select",
        opcoes: ["presente", "falta", "atestado", "folga"], obrigatorio: true,
      },
      { nome: "observacao", rotulo: "Observação", tipo: "text" },
    ],
  },
  ferias: {
    titulo: "Férias",
    modulo: "rh",
    chave: "id",
    funcoes: funcoesDe("Ferias"),
    campos: [
      { nome: "id", rotulo: "Código", tipo: "number", automatico: true },
      {
        nome: "id_funcionario", rotulo: "Funcionário", tipo: "select",
        opcoesDe: opcoesDaTabela("funcionario"), obrigatorio: true,
      },
      { nome: "data_inicio", rotulo: "Início", tipo: "date", obrigatorio: true },
      { nome: "data_fim", rotulo: "Fim", tipo: "date", obrigatorio: true },
      { nome: "dias", rotulo: "Dias", tipo: "number", passo: "1", automatico: true },
      {
        nome: "situacao", rotulo: "Situação", tipo: "select",
        opcoes: ["programada", "em gozo", "concluida", "cancelada"], obrigatorio: true,
      },
    ],
  },
  beneficio: {
    titulo: "Benefícios",
    modulo: "rh",
    chave: "id",
    funcoes: funcoesDe("Beneficio"),
    campos: [
      { nome: "id", rotulo: "Código", tipo: "number", automatico: true },
      {
        nome: "id_funcionario", rotulo: "Funcionário", tipo: "select",
        opcoesDe: opcoesDaTabela("funcionario"), obrigatorio: true,
      },
      {
        nome: "tipo", rotulo: "Tipo", tipo: "select",
        opcoes: ["transporte", "alimentacao", "saude", "odontologico", "outro"], obrigatorio: true,
      },
      { nome: "descricao", rotulo: "Descrição", tipo: "text" },
      {
        nome: "valor_mensal", rotulo: "Valor mensal", tipo: "number",
        passo: "0.01", obrigatorio: true,
      },
      { nome: "data_inicio", rotulo: "Início", tipo: "date", obrigatorio: true },
      { nome: "data_fim", rotulo: "Fim", tipo: "date" },
    ],
  },
  admissao_demissao: {
    titulo: "Admissão / Demissão",
    modulo: "rh",
    chave: "id",
    funcoes: funcoesDe("AdmissaoDemissao"),
    campos: [
      { nome: "id", rotulo: "Código", tipo: "number", automatico: true },
      {
        nome: "id_funcionario", rotulo: "Funcionário", tipo: "select",
        opcoesDe: opcoesDaTabela("funcionario"), obrigatorio: true,
      },
      {
        nome: "tipo", rotulo: "Tipo", tipo: "select",
        opcoes: ["admissao", "demissao"], obrigatorio: true,
      },
      { nome: "data_movimento", rotulo: "Data", tipo: "date", obrigatorio: true },
      { nome: "motivo", rotulo: "Motivo", tipo: "text" },
    ],
  },
  treinamento: {
    titulo: "Treinamento",
    modulo: "rh",
    chave: "id",
    funcoes: funcoesDe("Treinamento"),
    campos: [
      { nome: "id", rotulo: "Código", tipo: "number", automatico: true },
      {
        nome: "id_funcionario", rotulo: "Funcionário", tipo: "select",
        opcoesDe: opcoesDaTabela("funcionario"), obrigatorio: true,
      },
      { nome: "curso", rotulo: "Curso / treinamento", tipo: "text", obrigatorio: true },
      { nome: "instituicao", rotulo: "Instituição", tipo: "text" },
      { nome: "carga_horaria", rotulo: "Carga horária (horas)", tipo: "number", passo: "1" },
      { nome: "data_inicio", rotulo: "Início", tipo: "date", obrigatorio: true },
      { nome: "data_conclusao", rotulo: "Conclusão", tipo: "date" },
      {
        nome: "situacao", rotulo: "Situação", tipo: "select",
        opcoes: ["inscrito", "em andamento", "concluido", "cancelado"], obrigatorio: true,
      },
    ],
  },
  comissao_venda: {
    titulo: "Comissão de Vendas",
    modulo: "rh",
    chave: "id",
    funcoes: funcoesDe("ComissaoVenda"),
    campos: [
      { nome: "id", rotulo: "Código", tipo: "number", automatico: true },
      {
        nome: "id_usuario", rotulo: "Vendedor", tipo: "select",
        obrigatorio: true,
        opcoesDe: {
          sql: `select u.codigo, u.nome from usuario u
            join perfil p on p.codigo = u.id_perfil
            where p.descricao = 'VENDEDOR' order by u.nome`,
          valor: "codigo",
          texto: "nome",
        },
      },
      { nome: "competencia", rotulo: "Competência (mês/ano)", tipo: "month", obrigatorio: true },
      {
        nome: "valor_vendas", rotulo: "Valor das vendas", tipo: "number",
        passo: "0.01", obrigatorio: true,
      },
      {
        nome: "percentual", rotulo: "Percentual (%)", tipo: "number",
        passo: "0.01", obrigatorio: true,
      },
      {
        nome: "valor_comissao", rotulo: "Valor da comissão", tipo: "number",
        passo: "0.01", automatico: true,
      },
      {
        nome: "situacao", rotulo: "Situação", tipo: "select",
        opcoes: ["pendente", "paga"], obrigatorio: true,
      },
      { nome: "data_pagamento", rotulo: "Data do pagamento", tipo: "date" },
    ],
  },
  // ---------- Logística (módulo logistica) ----------
  deposito: {
    titulo: "Depósito",
    modulo: "logistica",
    chave: "id",
    funcoes: funcoesDe("Deposito"),
    campos: [
      { nome: "id", rotulo: "Código", tipo: "number", automatico: true },
      { nome: "nome", rotulo: "Nome", tipo: "text", obrigatorio: true },
      {
        nome: "tipo", rotulo: "Tipo", tipo: "select", obrigatorio: true,
        opcoes: ["Almoxarifado", "Depósito", "Centro de distribuição"],
      },
      { nome: "endereco", rotulo: "Endereço", tipo: "text" },
      { ...CAMPO_SITUACAO },
    ],
  },
  endereco_estoque: {
    titulo: "Endereço de Estoque",
    modulo: "logistica",
    chave: "id",
    funcoes: funcoesDe("EnderecoEstoque"),
    campos: [
      { nome: "id", rotulo: "Código", tipo: "number", automatico: true },
      {
        nome: "id_deposito", rotulo: "Depósito", tipo: "select", obrigatorio: true,
        opcoesDe: opcoesDaTabela("deposito"),
      },
      { nome: "rua", rotulo: "Rua", tipo: "text", obrigatorio: true },
      { nome: "modulo", rotulo: "Módulo", tipo: "text" },
      { nome: "nivel", rotulo: "Nível", tipo: "text" },
      { nome: "vao", rotulo: "Vão", tipo: "text" },
      { nome: "codigo_barras", rotulo: "Código de barras", tipo: "text" },
      { nome: "capacidade_kg", rotulo: "Capacidade (kg)", tipo: "number", passo: "0.01" },
      { ...CAMPO_SITUACAO },
    ],
  },
  unidade_medida: {
    titulo: "Unidade de Medida",
    modulo: "logistica",
    chave: "id",
    funcoes: funcoesDe("UnidadeMedida"),
    campos: [
      { nome: "id", rotulo: "Código", tipo: "number", automatico: true },
      { nome: "sigla", rotulo: "Sigla", tipo: "text", obrigatorio: true },
      { nome: "descricao", rotulo: "Descrição", tipo: "text", obrigatorio: true },
    ],
  },
  unidade_conversao: {
    titulo: "Conversão de Unidades",
    modulo: "logistica",
    chave: "id",
    funcoes: funcoesDe("UnidadeConversao"),
    campos: [
      { nome: "id", rotulo: "Código", tipo: "number", automatico: true },
      {
        nome: "id_unidade_origem", rotulo: "De", tipo: "select", obrigatorio: true,
        opcoesDe: opcoesDaTabela("unidade_medida", "sigla"),
      },
      {
        nome: "id_unidade_destino", rotulo: "Para", tipo: "select", obrigatorio: true,
        opcoesDe: opcoesDaTabela("unidade_medida", "sigla"),
      },
      {
        nome: "fator", rotulo: "Fator (1 De = fator Para)", tipo: "number",
        passo: "0.0001", obrigatorio: true,
      },
    ],
  },
  transportadora: {
    titulo: "Transportadora",
    modulo: "logistica",
    chave: "codigo",
    funcoes: funcoesDe("Transportadora"),
    campos: [
      { nome: "codigo", rotulo: "Código", tipo: "number", automatico: true },
      { nome: "nome", rotulo: "Nome", tipo: "text", obrigatorio: true },
      { nome: "cnpj", rotulo: "CNPJ", tipo: "text" },
      { nome: "telefone", rotulo: "Telefone", tipo: "text" },
      { nome: "email", rotulo: "E-mail", tipo: "email" },
      { nome: "cidade", rotulo: "Cidade", tipo: "text" },
      {
        nome: "id_estado", rotulo: "Estado", tipo: "select",
        opcoesDe: opcoesPorCodigo("estado", "sigla"),
      },
    ],
  },
  veiculo: {
    titulo: "Veículo",
    modulo: "logistica",
    chave: "id",
    funcoes: funcoesDe("Veiculo"),
    campos: [
      { nome: "id", rotulo: "Código", tipo: "number", automatico: true },
      { nome: "placa", rotulo: "Placa", tipo: "text", obrigatorio: true },
      {
        nome: "tipo", rotulo: "Tipo", tipo: "select", obrigatorio: true,
        opcoes: ["Moto", "Utilitário", "VUC", "Toco", "Truck", "Carreta"],
      },
      {
        nome: "capacidade_kg", rotulo: "Capacidade (kg)", tipo: "number",
        passo: "0.01", obrigatorio: true,
      },
      {
        nome: "capacidade_m3", rotulo: "Capacidade (m³)", tipo: "number",
        passo: "0.01", obrigatorio: true,
      },
      {
        nome: "id_transportadora", rotulo: "Transportadora (vazio = frota própria)",
        tipo: "select", opcoesDe: opcoesPorCodigo("transportadora", "nome"),
      },
      { ...CAMPO_SITUACAO },
    ],
  },
  // ---------- Config (módulo config) ----------
  empresa: {
    titulo: "Empresa",
    modulo: "config",
    chave: "id",
    funcoes: funcoesDe("Empresa"),
    campos: [
      { nome: "id", rotulo: "Código", tipo: "number", automatico: true },
      { nome: "razao_social", rotulo: "Razão social", tipo: "text", obrigatorio: true },
      { nome: "nome_fantasia", rotulo: "Nome fantasia", tipo: "text" },
      { nome: "cnpj", rotulo: "CNPJ (só os 14 números)", tipo: "text", obrigatorio: true },
      { nome: "inscricao_estadual", rotulo: "Inscrição estadual", tipo: "text" },
      { nome: "telefone", rotulo: "Telefone", tipo: "text" },
      { nome: "email", rotulo: "E-mail", tipo: "email" },
      { nome: "endereco", rotulo: "Endereço", tipo: "text" },
      { nome: "cidade", rotulo: "Cidade", tipo: "text", obrigatorio: true },
      {
        nome: "estado", rotulo: "Estado", tipo: "select",
        opcoes: SIGLAS_ESTADOS, obrigatorio: true,
      },
    ],
  },
  parametros: {
    titulo: "Parâmetros",
    modulo: "config",
    chave: "id",
    funcoes: funcoesDe("Parametros"),
    campos: [
      { nome: "id", rotulo: "Código", tipo: "number", automatico: true },
      { nome: "dados", rotulo: "Parâmetros", tipo: "parametros" },
    ],
  },
};
