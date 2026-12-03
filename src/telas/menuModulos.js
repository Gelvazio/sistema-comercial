// Telas de cada módulo do menu principal. Em "cadastros", `cadastro` é o nome usado em
// telaCadastro (produto, cliente, usuario); `pagina` abre uma página do site dentro do painel
// (as atividades); as telas sem nenhum dos dois ainda estão em construção.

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
    { titulo: "Entrada de Mercadoria", pagina: "/compras/entrada-mercadoria.html" },
    { titulo: "Devolução ao Fornecedor", pagina: "/compras/devolucao-fornecedor.html" },
    { titulo: "Tabela de Preço do Fornecedor", pagina: "/compras/tabela-preco-fornecedor.html" },
    { titulo: "Sugestão de Compra", pagina: "/compras/sugestao-compra.html" },
    { titulo: "Histórico de Compras", pagina: "/compras/historico-compras.html" },
    { titulo: "Avaliação de Fornecedor", pagina: "/compras/avaliacao-fornecedor.html" },
  ],
  rh: [
    { titulo: "Funcionário" },
    { titulo: "Cargo" },
    { titulo: "Folha de Pagamento" },
    { titulo: "Setor da Empresa" },
    { titulo: "Departamento" },
    { titulo: "Dependente" },
    { titulo: "Ponto / Frequência" },
    { titulo: "Férias" },
    { titulo: "Benefícios" },
    { titulo: "Admissão / Demissão" },
    { titulo: "Treinamento" },
    { titulo: "Comissão de Vendas" },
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
    { titulo: "Empresa" },
    { titulo: "Parâmetros" },
  ],
  atividades: [
    { titulo: "Cadastros e CRUD", pagina: "/atividades.html" },
    { titulo: "Vendas e Estoque", pagina: "/atividades-vendas.html" },
  ],
};
