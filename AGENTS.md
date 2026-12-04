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
- Haiku para tudo que não é código (leitura, quadro, validação, git, graphify);
  Sonnet só para código e banco.
- Exceção por orçamento: acima de 60% do limite de tokens da sessão (3 milhões), pedidos pequenos
  sobre o mesmo arquivo ou área podem ir juntos num só agente, com aviso de 1 linha ao usuário.
- Ao terminar cada tarefa, 1 agente Haiku novo roda `graphify update .` (seção acima).

<!-- rules-local:inicio -->
## Regras globais (rules-local)

No início da sessão, antes do primeiro pedido, rode na raiz do projeto:

```
node rules-local/sessao.mjs
```

Leia as linhas que começam com `rules-local:`:

- `versão igual`, `sem acesso`, `nuvem inconsistente` ou `outra sessão`: siga o pedido.
- `DISPARAR A SINCRONIZAÇÃO DE TASKS`: faça a sincronização de tasks antes do pedido, como manda
  `rules-local/regras/rules-local.md`.

Não edite a pasta `rules-local/` à mão. Ela é gerada pelo script.
<!-- rules-local:fim -->
