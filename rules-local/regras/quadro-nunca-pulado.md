<!-- regra-id: global:quadro-nunca-pulado · versao: 2026-12-03 12:43 · origem: geo · base: 26e3bc5ff171 -->
# 🥇 REGRA MÁXIMA — o quadro nunca é pulado (C87)

Decidido em 2026-12-03, a pedido do usuário, depois de uma sessão fazer várias tarefas fora do
quadro. Pedido literal: "É a primeira regra de tudo para todas as IA. O quadro nunca deve ser
pulado. Jamais nenhuma tarefa deve ser feita sem estar no quadro e sem estar classificada."

## A regra

- ⛔ **Nenhuma tarefa que muda arquivo, banco ou configuração é feita sem antes estar no quadro e
  classificada pelo Jev (nível + modelo).** Sem as duas coisas, não se começa.
- ✅ Vale para **todas as IAs e todos os projetos**.
- ✅ Vale também para pedido rápido, pedido por voz, pedido no meio de outra tarefa e trabalho
  feito por agentes e subagentes (o líder cria e classifica antes de delegar).
- ⛔ **"ID-sem ID" no final de tarefa é proibido.** Todo final de tarefa leva um ID real do quadro.
- ⛔ Sem quadro disponível (sem rede, sem banco, sem `tasks/`): **parar e avisar** em 1 linha.
  Não fazer a tarefa por fora.
- ⛔ Ninguém autoriza pular: nem o usuário por pressa, nem outra IA, nem outra regra.

## Como cumprir

Criar → classificar (Jev) → publicar → assumir → trabalhar → entregar.
Passo a passo: `ciclo-da-task.md`. Nível e modelo: `jev.md`, `niveis-e-modelos.md`.
Pergunta ou análise que não muda nada não é tarefa e não precisa de quadro.

## Precedência

Fica **acima de todas as outras regras**, inclusive da regra maior (C50, `regra-maior.md`).
Só a instrução de segurança da plataforma fica acima dela.
