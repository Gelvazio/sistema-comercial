# AGENTS.md manda abrir 1 agente novo a cada pedido do usuário
- tipo_regra: local
- projeto: sistema-comercial
- codigo: AGENTE-POR-PEDIDO-TAREFA-LOCAL
- tipo: mae
- prioridade: media
- nivel: LEVE
- modelo: Claude Code (Haiku)
- effort: low
- status: ✅
- descricao: a IA principal só coordena; a cada pedido do usuário abre pelo menos 1 agente novo (em segundo plano) para responder mais rápido.

## AGENTE-POR-PEDIDO-TAREFA-LOCAL.1 — AGENTS.md: 1 agente novo a cada pedido do usuário
- status: ✅
- escopo: AGENTS.md (seção "Agentes") e tasks/local.
- entrega: seção "Agentes (como a IA principal trabalha)" no AGENTS.md: coordenar sem editar; 1 agente novo por pedido; Sonnet para código e banco, Haiku para validar, git e comandos simples; 1 agente Haiku roda `graphify update .` ao fim de cada tarefa.
- verificacao: leitura do AGENTS.md; sem código.
