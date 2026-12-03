// Configuração do Vite: site com várias páginas (login, painel e atividades).
// A pasta nora-ai/ (app com scripts comuns, sem módulos) vai copiada inteira para o dist,
// e img/ também (a logo que o PDF das atividades carrega em tempo de execução).
import { defineConfig } from "vite";
import { cpSync } from "node:fs";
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

export default defineConfig({
  plugins: [copiarNoraAi()],
  build: {
    rollupOptions: {
      input: {
        index: resolve(PASTA_RAIZ, "index.html"),
        painel: resolve(PASTA_RAIZ, "painel.html"),
        atividades: resolve(PASTA_RAIZ, "atividades.html"),
        atividadesVendas: resolve(PASTA_RAIZ, "atividades-vendas.html"),
        pedidoVenda: resolve(PASTA_RAIZ, "faturamento/pedido-venda.html"),
        orcamento: resolve(PASTA_RAIZ, "faturamento/orcamento.html"),
        notaFiscal: resolve(PASTA_RAIZ, "faturamento/nota-fiscal.html"),
        contasPagar: resolve(PASTA_RAIZ, "financeiro/contas-pagar.html"),
        contasReceber: resolve(PASTA_RAIZ, "financeiro/contas-receber.html"),
        caixa: resolve(PASTA_RAIZ, "financeiro/caixa.html"),
      },
    },
  },
});
