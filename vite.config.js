// Configuração do Vite: site com várias páginas (login, painel e atividades).
// A pasta nora-ai/ (app com scripts comuns, sem módulos) vai copiada inteira para o dist,
// e img/ também (a logo que o PDF das atividades carrega em tempo de execução).
import { defineConfig } from "vite";
import { cpSync, existsSync } from "node:fs";
import { basename, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const PASTA_RAIZ = fileURLToPath(new URL(".", import.meta.url));

/**
 * Plugin que copia as pastas nora-ai/ e img/ para o dist ao fim do build.
 * @returns {import("vite").Plugin} Plugin do Vite.
 */
function copiarNoraAi() {
  return {
    name: "copiar-nora-ai",
    apply: "build",
    closeBundle() {
      cpSync(resolve(PASTA_RAIZ, "nora-ai"), resolve(PASTA_RAIZ, "dist", "nora-ai"), {
        recursive: true,
        filter: (origem) => basename(origem) !== "DB", // scripts do banco não vão para o site
      });
      cpSync(resolve(PASTA_RAIZ, "img"), resolve(PASTA_RAIZ, "dist", "img"), { recursive: true });
    },
  };
}

/**
 * Página da atividade resolvida (gabarito): fica fora do Git, então só entra no build se
 * existir no disco.
 * @returns {Record<string, string>} Entrada do Rollup, ou objeto vazio.
 */
function paginaAtividadeResolvida() {
  const caminho = resolve(PASTA_RAIZ, "atividadeprodutofeita.html");
  return existsSync(caminho) ? { atividadeProdutoFeita: caminho } : {};
}

export default defineConfig({
  plugins: [copiarNoraAi()],
  build: {
    rollupOptions: {
      input: {
        index: resolve(PASTA_RAIZ, "index.html"),
        painel: resolve(PASTA_RAIZ, "painel.html"),
        atividades: resolve(PASTA_RAIZ, "atividades.html"),
        atividadesVendas: resolve(PASTA_RAIZ, "atividades-vendas.html"),
        ...paginaAtividadeResolvida(),
        pedidoVenda: resolve(PASTA_RAIZ, "faturamento/pedido-venda.html"),
        orcamento: resolve(PASTA_RAIZ, "faturamento/orcamento.html"),
        notaFiscal: resolve(PASTA_RAIZ, "faturamento/nota-fiscal.html"),
        contasPagar: resolve(PASTA_RAIZ, "financeiro/contas-pagar.html"),
        contasReceber: resolve(PASTA_RAIZ, "financeiro/contas-receber.html"),
        caixa: resolve(PASTA_RAIZ, "financeiro/caixa.html"),
        solicitacaoCompra: resolve(PASTA_RAIZ, "compras/solicitacao-compra.html"),
        cotacaoPrecos: resolve(PASTA_RAIZ, "compras/cotacao-precos.html"),
        pedidoCompra: resolve(PASTA_RAIZ, "compras/pedido-compra.html"),
        recebimentoConferencia: resolve(PASTA_RAIZ, "compras/recebimento-conferencia.html"),
        entradaMercadoria: resolve(PASTA_RAIZ, "compras/entrada-mercadoria.html"),
        devolucaoFornecedor: resolve(PASTA_RAIZ, "compras/devolucao-fornecedor.html"),
        tabelaPrecoFornecedor: resolve(PASTA_RAIZ, "compras/tabela-preco-fornecedor.html"),
        sugestaoCompra: resolve(PASTA_RAIZ, "compras/sugestao-compra.html"),
        historicoCompras: resolve(PASTA_RAIZ, "compras/historico-compras.html"),
        avaliacaoFornecedor: resolve(PASTA_RAIZ, "compras/avaliacao-fornecedor.html"),
        relVendas: resolve(PASTA_RAIZ, "relatorios/vendas.html"),
        relVendasVendedor: resolve(PASTA_RAIZ, "relatorios/vendas-vendedor.html"),
        relVendasFormaPagamento: resolve(PASTA_RAIZ, "relatorios/vendas-forma-pagamento.html"),
        relProdutosMaisVendidos: resolve(PASTA_RAIZ, "relatorios/produtos-mais-vendidos.html"),
        relClientes: resolve(PASTA_RAIZ, "relatorios/clientes.html"),
        relClientesInativos: resolve(PASTA_RAIZ, "relatorios/clientes-inativos.html"),
        relEstoque: resolve(PASTA_RAIZ, "relatorios/estoque.html"),
        relEstoqueMinimo: resolve(PASTA_RAIZ, "relatorios/estoque-minimo.html"),
        relComprasFornecedor: resolve(PASTA_RAIZ, "relatorios/compras-fornecedor.html"),
        relContasVencidas: resolve(PASTA_RAIZ, "relatorios/contas-vencidas.html"),
        relFluxoCaixa: resolve(PASTA_RAIZ, "relatorios/fluxo-caixa.html"),
      },
    },
  },
});
