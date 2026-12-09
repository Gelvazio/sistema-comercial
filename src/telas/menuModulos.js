// Telas de cada módulo do menu principal. `cadastro` é a chave em CADASTROS (configCadastros.js)
// aberta por telaCadastro (cadastros, rh e config); `pagina` abre uma página do site dentro do
// painel (as atividades); as telas sem nenhum dos dois ainda estão em construção.
// `subtelas` (opcional) é uma segunda fileira de botões que o painel mostra abaixo do submenu
// enquanto a tela está aberta; hoje todas as abas de Atividades usam.

/** Módulo aberto ao entrar no painel. */
export const MODULO_INICIAL = "cadastros";

/** Telas (botões do submenu) de cada módulo. */
export const MENU_MODULOS = {
  cadastros: [
    { titulo: "Produto", cadastro: "produto" },
    { titulo: "Cliente", cadastro: "cliente" },
    { titulo: "Usuários", cadastro: "usuario" },
    { titulo: "Categoria", cadastro: "categoria" },
    { titulo: "Fornecedor", cadastro: "fornecedor" },
  ],
  faturamento: [
    { titulo: "Pedido de Venda", pagina: "/faturamento/pedido-venda.html" },
    { titulo: "Orçamento", pagina: "/faturamento/orcamento.html" },
    { titulo: "Nota Fiscal", pagina: "/faturamento/nota-fiscal.html" },
  ],
  compras: [
    { titulo: "Solicitação de Compra", pagina: "/compras/solicitacao-compra.html" },
    { titulo: "Cotação de Preços", pagina: "/compras/cotacao-precos.html" },
    { titulo: "Pedido de Compra", pagina: "/compras/pedido-compra.html" },
    { titulo: "Recebimento / Conferência", pagina: "/compras/recebimento-conferencia.html" },
    { titulo: "Compradores", cadastro: "comprador" },
    { titulo: "Conferentes", cadastro: "conferente" },
    { titulo: "Entrada de Mercadoria", pagina: "/compras/entrada-mercadoria.html" },
    { titulo: "Devolução ao Fornecedor", pagina: "/compras/devolucao-fornecedor.html" },
    { titulo: "Tabela de Preço do Fornecedor", pagina: "/compras/tabela-preco-fornecedor.html" },
    { titulo: "Sugestão de Compra", pagina: "/compras/sugestao-compra.html" },
    { titulo: "Histórico de Compras", pagina: "/compras/historico-compras.html" },
    { titulo: "Avaliação de Fornecedor", pagina: "/compras/avaliacao-fornecedor.html" },
  ],
  logistica: [
    { titulo: "Depósitos", cadastro: "deposito" },
    { titulo: "Endereços", cadastro: "endereco_estoque" },
    { titulo: "Unidades de Medida", cadastro: "unidade_medida" },
    { titulo: "Conversão de Unidades", cadastro: "unidade_conversao" },
    { titulo: "Transportadoras", cadastro: "transportadora" },
    { titulo: "Veículos", cadastro: "veiculo" },
  ],
  rh: [
    { titulo: "Funcionário", cadastro: "funcionario" },
    { titulo: "Cargo", cadastro: "cargo" },
    { titulo: "Folha de Pagamento", cadastro: "folha_pagamento" },
    { titulo: "Setor da Empresa", cadastro: "setor" },
    { titulo: "Departamento", cadastro: "departamento" },
    { titulo: "Dependente", cadastro: "dependente" },
    { titulo: "Ponto / Frequência", cadastro: "ponto_frequencia" },
    { titulo: "Férias", cadastro: "ferias" },
    { titulo: "Benefícios", cadastro: "beneficio" },
    { titulo: "Admissão / Demissão", cadastro: "admissao_demissao" },
    { titulo: "Treinamento", cadastro: "treinamento" },
    { titulo: "Comissão de Vendas", cadastro: "comissao_venda" },
  ],
  financeiro: [
    { titulo: "Contas a Pagar", pagina: "/financeiro/contas-pagar.html" },
    { titulo: "Contas a Receber", pagina: "/financeiro/contas-receber.html" },
    { titulo: "Caixa", pagina: "/financeiro/caixa.html" },
  ],
  relatorios: [
    { titulo: "Vendas", pagina: "/relatorios/vendas.html" },
    { titulo: "Vendas por Vendedor", pagina: "/relatorios/vendas-vendedor.html" },
    { titulo: "Vendas por Forma de Pagamento", pagina: "/relatorios/vendas-forma-pagamento.html" },
    { titulo: "Produtos Mais Vendidos", pagina: "/relatorios/produtos-mais-vendidos.html" },
    { titulo: "Clientes", pagina: "/relatorios/clientes.html" },
    { titulo: "Clientes Inativos", pagina: "/relatorios/clientes-inativos.html" },
    { titulo: "Estoque", pagina: "/relatorios/estoque.html" },
    { titulo: "Estoque Mínimo", pagina: "/relatorios/estoque-minimo.html" },
    { titulo: "Compras por Fornecedor", pagina: "/relatorios/compras-fornecedor.html" },
    { titulo: "Contas Vencidas", pagina: "/relatorios/contas-vencidas.html" },
    { titulo: "Fluxo de Caixa", pagina: "/relatorios/fluxo-caixa.html" },
  ],
  config: [
    { titulo: "Empresa", cadastro: "empresa" },
    { titulo: "Parâmetros", cadastro: "parametros" },
  ],
  atividades: [
    { titulo: "Cadastros", pagina: "/atividades.html" },
    { titulo: "Faturamento", pagina: "/atividades-vendas.html" },
  ],
};

// Cada aba de Atividades espelha o módulo de mesmo nome: as subtelas são as telas dele (mesma
// ordem). As abas sem página própria ainda abrem em construção, mas já mostram a fileira.
const ABAS_ATIVIDADES = [
  ["Compras", "compras"],
  ["Logística", "logistica"],
  ["RH", "rh"],
  ["Financeiro", "financeiro"],
  ["Relatórios", "relatorios"],
  ["Config", "config"],
];
for (const [titulo] of ABAS_ATIVIDADES) MENU_MODULOS.atividades.push({ titulo });
const abasPorTitulo = new Map(ABAS_ATIVIDADES);
abasPorTitulo.set("Cadastros", "cadastros").set("Faturamento", "faturamento");
for (const aba of MENU_MODULOS.atividades) {
  aba.subtelas = MENU_MODULOS[abasPorTitulo.get(aba.titulo)].map((tela) => ({ ...tela }));
}
