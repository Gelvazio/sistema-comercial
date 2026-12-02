// Configuração do Vite: site com várias páginas (login, painel e atividades).
// A pasta nora-ai/ (app com scripts comuns, sem módulos) vai copiada inteira para o dist.
import { defineConfig } from "vite";
import { cpSync } from "node:fs";
import { basename, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const PASTA_RAIZ = fileURLToPath(new URL(".", import.meta.url));

/**
 * Plugin que copia a pasta nora-ai/ para dist/nora-ai/ ao fim do build.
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
      },
    },
  },
});
