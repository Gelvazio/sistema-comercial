// Combobox ligados a outra tabela do banco nas telas em HTML (Compras e outras).
// Na página: <select name="id_fornecedor" data-tabela="fornecedor"> — o valor é o código e o
// texto é a descrição. Os combobox de dentro do <template> das linhas de item também são
// preenchidos, então cada item novo já nasce com a lista pronta.
import { executarSql } from "../supabase.js";

/** Consulta de cada tabela: o código vira o valor e a descrição, o texto da opção. */
const CONSULTAS = {
  fornecedor: "select codigo, nome as texto from fornecedor order by nome",
  produto: "select codigo, descricao as texto from produto order by descricao",
  categoria: "select codigo, descricao as texto from categoria order by descricao",
  cliente: "select codigo, nome as texto from cliente order by nome",
  setor: "select id as codigo, nome as texto from setor order by nome",
  funcionario: `select id as codigo, nome as texto from funcionario
    where situacao = 'ativo' order by nome`,
  comprador: `select id as codigo, nome as texto from comprador
    where situacao = 'Ativo' order by nome`,
  conferente: `select id as codigo, nome as texto from conferente
    where situacao = 'Ativo' order by nome`,
  vendedor: `select u.codigo, u.nome as texto from usuario u
    join perfil p on p.codigo = u.id_perfil
    where p.descricao = 'VENDEDOR' order by u.nome`,
  solicitacao_compra: `select id as codigo,
    'Nº ' || id || ' — ' || to_char(data, 'DD/MM/YYYY') as texto
    from solicitacao_compra order by id desc`,
  pedido_compra: `select p.id as codigo,
    'Nº ' || p.id || ' — ' || to_char(p.data_compra, 'DD/MM/YYYY') || ' — ' || f.nome
      as texto
    from pedido_compra p join fornecedor f on f.codigo = p.id_fornecedor order by p.id desc`,
  entrada_mercadoria: `select id as codigo,
    'Nº ' || id || ' — NF ' || nota || ' — ' || to_char(data, 'DD/MM/YYYY') as texto
    from entrada_mercadoria order by id desc`,
  pedido_venda: `select p.id as codigo,
    'Nº ' || p.id || ' — ' || to_char(p.data_venda, 'DD/MM/YYYY') || ' — ' || c.nome as texto
    from pedido_venda p join cliente c on c.codigo = p.id_cliente order by p.id desc`,
};

/**
 * Explica, em uma frase curta, por que o combobox não carregou.
 * @param {Error} erro Erro devolvido pelo banco.
 * @param {string} sql Consulta das opções (para dizer qual tabela falta).
 * @returns {string} Texto para a opção de aviso.
 */
export function motivoSemOpcoes(erro, sql) {
  const mensagem = erro.message ?? "";
  if (mensagem.includes("executa_sql_autenticado")) {
    return "Rode db/02-executa-sql-autenticado.sql no SQL Editor do Supabase";
  }
  const tabela = sql.match(/from\s+(\w+)/i)?.[1] ?? "";
  if (/does not exist|não existe/i.test(mensagem)) return `Crie a tabela ${tabela} primeiro`;
  if (/sess|jwt|auth/i.test(mensagem)) return "Entre no sistema para carregar a lista";
  return `Não carregou: ${mensagem}`;
}

/**
 * Busca as opções de uma tabela; em erro, devolve uma única opção de aviso desabilitada.
 * @param {string} tabela Nome da tabela (chave de CONSULTAS).
 * @returns {Promise<HTMLOptionElement[]>} Opções prontas para copiar nos combobox.
 */
async function buscarOpcoes(tabela) {
  const sql = CONSULTAS[tabela];
  try {
    const linhas = (await executarSql(sql)).dados ?? [];
    return linhas.map((linha) => new Option(linha.texto, String(linha.codigo)));
  } catch (erro) {
    const aviso = new Option(motivoSemOpcoes(erro, sql), "");
    aviso.disabled = true;
    return [aviso];
  }
}

/**
 * Lista todos os combobox com data-tabela: os da página e os de dentro dos <template>.
 * @returns {HTMLSelectElement[]} Combobox encontrados.
 */
function comboboxDaPagina() {
  const daPagina = Array.from(document.querySelectorAll("select[data-tabela]"));
  const dosModelos = Array.from(document.querySelectorAll("template"), (modelo) => (
    Array.from(modelo.content.querySelectorAll("select[data-tabela]"))
  ));
  return daPagina.concat(...dosModelos);
}

/**
 * Preenche todos os combobox ligados ao banco (uma consulta por tabela, mesmo com vários
 * combobox da mesma tabela). Mantém a primeira opção da página ("Selecione…" ou "Todos").
 * @returns {Promise<void>}
 */
export async function carregarComboboxDoBanco() {
  const combobox = comboboxDaPagina();
  const tabelas = [...new Set(combobox.map((selecao) => selecao.dataset.tabela))];
  const opcoes = new Map(await Promise.all(
    tabelas.filter((tabela) => CONSULTAS[tabela])
      .map(async (tabela) => [tabela, await buscarOpcoes(tabela)]),
  ));
  combobox.forEach((selecao) => {
    const lista = opcoes.get(selecao.dataset.tabela) ?? [];
    selecao.append(...lista.map((opcao) => opcao.cloneNode(true)));
  });
}
