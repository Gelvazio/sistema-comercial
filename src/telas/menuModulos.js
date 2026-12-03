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
  ],
  faturamento: [
    { titulo: "Pedido de Venda" },
    { titulo: "Orçamento" },
    { titulo: "Nota Fiscal" },
  ],
  compras: [
    { titulo: "Fornecedor" },
    { titulo: "Pedido de Compra" },
    { titulo: "Entrada de Mercadoria" },
  ],
  rh: [
    { titulo: "Funcionário" },
    { titulo: "Cargo" },
    { titulo: "Folha de Pagamento" },
  ],
  financeiro: [
    { titulo: "Contas a Pagar" },
    { titulo: "Contas a Receber" },
    { titulo: "Caixa" },
  ],
  relatorios: [
    { titulo: "Vendas" },
    { titulo: "Estoque" },
    { titulo: "Clientes" },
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
