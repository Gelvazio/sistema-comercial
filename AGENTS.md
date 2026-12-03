# AGENTS.md — sistema-comercial

## Graphify (mapa do código)

Vale só quando existir `graphify-out/GRAPH_REPORT.md` na pasta do projeto.

- **A cada interação (todo pedido do usuário):** ler `graphify-out/GRAPH_REPORT.md` antes de
  criar, planejar ou executar qualquer coisa.
- **Ao terminar cada tarefa:** mandar 1 agente Haiku novo rodar `graphify update .` na pasta do
  projeto, para o grafo incluir o que foi feito.
- Rodar sempre dentro de `C:\fontes\sistema-comercial`, nunca na raiz `C:\fontes`.
- Se o comando `graphify` não existir, avisar em 1 linha e seguir.

## Agentes (como a IA principal trabalha)

- A IA principal só coordena: não edita arquivo, não roda build nem git; manda agentes fazerem.
- **A cada pedido do usuário, abrir pelo menos 1 agente novo** (em segundo plano), para responder
  mais rápido; trabalho grande vai dividido em vários agentes com arquivos que não se cruzam.
- Sonnet para código e banco; Haiku para validar (build, `node --check`), git e comandos simples.
- Ao terminar cada tarefa, 1 agente Haiku novo roda `graphify update .` (seção acima).
