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
    { titulo: "Solicitação de Compra" },
    { titulo: "Cotação de Preços" },
    { titulo: "Pedido de Compra" },
    { titulo: "Recebimento / Conferência" },
    { titulo: "Entrada de Mercadoria" },
    { titulo: "Devolução ao Fornecedor" },
    { titulo: "Tabela de Preço do Fornecedor" },
    { titulo: "Sugestão de Compra" },
    { titulo: "Histórico de Compras" },
    { titulo: "Avaliação de Fornecedor" },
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
    { titulo: "Vendas" },
    { titulo: "Vendas por Vendedor" },
    { titulo: "Vendas por Forma de Pagamento" },
    { titulo: "Produtos Mais Vendidos" },
    { titulo: "Clientes" },
    { titulo: "Clientes Inativos" },
    { titulo: "Estoque" },
    { titulo: "Estoque Mínimo" },
    { titulo: "Compras por Fornecedor" },
    { titulo: "Contas Vencidas" },
    { titulo: "Fluxo de Caixa" },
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
