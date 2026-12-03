# AGENTS.md manda ler e atualizar o graphify
- tipo_regra: local
- projeto: sistema-comercial
- codigo: GRAPHIFY-AGENTS-TAREFA-LOCAL
- tipo: mae
- prioridade: media
- nivel: LEVE
- modelo: Claude Code (Sonnet)
- effort: low
- status: ✅
- descricao: o AGENTS.md do projeto manda toda IA ler o graphify (graphify-out/GRAPH_REPORT.md) no início da sessão e a cada 5 pedidos do usuário, atualizando antes com `graphify update .`.

## GRAPHIFY-AGENTS-TAREFA-LOCAL.1 — AGENTS.md manda ler e atualizar o graphify
- status: ✅
- escopo: AGENTS.md na raiz do projeto.
- entrega: AGENTS.md criado com a seção "Graphify (mapa do código)": atualizar e ler o GRAPH_REPORT.md no início da sessão e a cada 5 pedidos.
- verificacao: leitura do AGENTS.md; sem código.

## GRAPHIFY-AGENTS-TAREFA-LOCAL.2 — Ler o graphify a cada interação e atualizar com agente Haiku ao fim de cada tarefa
- status: ✅
- escopo: AGENTS.md (seção Graphify) e tasks/local.
- entrega: regra nova: ler o GRAPH_REPORT.md a cada interação do usuário; ao fim de cada tarefa, 1 agente Haiku roda `graphify update .`.
- verificacao: leitura do AGENTS.md; sem código.
