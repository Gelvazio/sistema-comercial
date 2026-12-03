# Botão Atualizar em cada atividade: insere no banco a atividade que ainda não existe
- tipo_regra: local
- projeto: sistema-comercial
- codigo: BOTAO-ATUALIZAR-ATIVIDADE-TAREFA-LOCAL
- tipo: mae
- prioridade: media
- nivel: PESADO
- modelo: Claude Code (Opus 5.5)
- effort: xhigh
- status: 🔄
- descricao: nas páginas atividades*.html, ao lado do status, um botão "Atualizar" habilitado só
  quando o idatividade não está na tabela atividade; ao clicar, faz o INSERT (descrição = título,
  data de entrega = DDMM do ID) e vincula o status.

## BOTAO-ATUALIZAR-ATIVIDADE-TAREFA-LOCAL.1 — Botão Atualizar no statusAtividade.js
- status: 🔄
- em_uso_por: Claude Code (Opus 5.5)
