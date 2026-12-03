# Botão Atualizar em cada atividade: insere no banco a atividade que ainda não existe
- tipo_regra: local
- projeto: sistema-comercial
- codigo: BOTAO-ATUALIZAR-ATIVIDADE-TAREFA-LOCAL
- tipo: mae
- prioridade: media
- nivel: PESADO
- modelo: Claude Code (Opus 5.5)
- effort: xhigh
- status: ✅
- descricao: nas páginas atividades*.html, ao lado do status, um botão "Atualizar" habilitado só
  quando o idatividade não está na tabela atividade; ao clicar, faz o INSERT (descrição = título,
  data de entrega = DDMM do ID) e vincula o status.

## BOTAO-ATUALIZAR-ATIVIDADE-TAREFA-LOCAL.1 — Botão Atualizar no statusAtividade.js
- status: ✅
- entrega: statusAtividade.js com o botão Atualizar antes do ID (desligado sem login, sem
  tabela ou com o ID já no banco); INSERT ... WHERE NOT EXISTS e depois lê o status gravado;
  estilo .status-atividade__atualizar em atividades.css.
- verificacao: node --check e linhas ≤ 100 ok; npm run build ok, chunk com o botão (agente
  Haiku). Não testado no navegador.

## BOTAO-ATUALIZAR-ATIVIDADE-TAREFA-LOCAL.2 — Cores do botão Atualizar
- status: ✅
- descricao: fora do banco, fundo amarelo fraco piscando (habilitado); já no banco, fundo verde
  claro e desabilitado.
- entrega: marcarNoBanco() em statusAtividade.js (classe --no-banco); atividades.css com
  animação atualizar-piscando (parada com prefers-reduced-motion) e verde claro; ?v=7 nas páginas.
- verificacao: node --check e linhas ≤ 100 ok; npm run build ok, estilos no CSS do bundle
  (agente Haiku). Não testado no navegador.
