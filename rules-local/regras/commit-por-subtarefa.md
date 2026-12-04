<!-- regra-id: global:commit-por-subtarefa · versao: 2026-12-03 20:57 · origem: geo · base: c1c2aca8c6c7 -->
# 🔒 Regra inviolável — 1 commit + 1 push na `main` por subtarefa entregue (C59)

Decidida em 2026-11-01 (C59; pedido do usuário: "essa regra nunca pode ser quebrada"). Vale para
**todas as IAs e todos os projetos**, com o quadro em `.md` **ou no banco**, e vence qualquer
atalho, pressa, gatilho (`;`) ou ordem de equipe/agente. Detalhe do Git: `git-geral.md`; entrega
da subtarefa: `ciclo-da-task.md` e `frentes-e-reserva.md`.

## A regra

- ⛔ **Nenhuma subtarefa é entregue sem o seu commit e o seu push na `main`.** Uma subtarefa
  entregue = **1 commit + 1 push**, feitos **na hora**, antes de qualquer outra coisa.
- ⛔ Não juntar duas subtarefas num commit, não deixar entrega para "commitar depois", não
  entregar em lote. Perguntar ao usuário se pode commitar também é infração: commit e push saem
  sem perguntar.
- ✅ Vale também para o agente de equipe: sem líder gerenciador, o **modelo que executa a
  subtarefa** faz o commit e o push dela (C73); com líder, é o **agente git Haiku**
  (`niveis-e-modelos.md`).
  O líder só considera a subtarefa entregue depois desse commit e desse push.

## Com o quadro no banco (C58)

A ordem é **sempre** esta:

1. **Conferir** a entrega (verificação).
2. **Commit** dos arquivos da subtarefa, com o código da subtarefa na mensagem.
3. **Push** na `main`.
4. **Só então** a RPC `entregar` (com o hash do commit na entrega).

- A RPC `entregar` **não substitui** o commit: o banco guarda a reserva e a entrega, o Git guarda
  o histórico.
- **Subtarefa sem arquivo mudado** (ensaio, tag, conferência, chamada de API): faz-se um
  `git commit --allow-empty` com o código da subtarefa e o que foi feito, e o push, antes do
  `entregar`.
- **Todos os arquivos mudados ignorados pelo Git:** também `git commit --allow-empty`, com
  `(arquivos fora do Git: <lista>)` na mensagem.
- A mensagem leva o código da subtarefa e a frente: `feat(<TAREFA>.<n>): <o que mudou> por <frente>`.
- **Atribuição única (2026-12-03):** `por <frente>` e o `Co-Authored-By` são do modelo do
  **EXECUTOR que escreveu** a subtarefa. Com líder, o agente git só **copia a mensagem pronta do
  brief**; o brief vale mais que o trailer sugerido pelo sistema (`liderar-equipe`).

## Como conferir

```
☐ O commit da subtarefa existe e tem o código dela na mensagem?
☐ O push foi feito (git log origin/main mostra o commit)?
☐ Só depois disso a subtarefa foi marcada entregue (✅ no .md, ou RPC `entregar` no banco)?
☐ Uma subtarefa por commit (nada de duas entregas juntas)?
```

Push recusado por conflito: `git pull --rebase` e push de novo; nunca `--force`.
