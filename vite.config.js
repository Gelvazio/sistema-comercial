// Configuração do Vite: site com várias páginas (login, painel e atividades).
import { defineConfig } from "vite";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

const PASTA_RAIZ = fileURLToPath(new URL(".", import.meta.url));

export default defineConfig({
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
