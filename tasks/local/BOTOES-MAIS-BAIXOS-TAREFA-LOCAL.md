# Botões mais baixos, no padrão de Incluir/Alterar/Excluir
- tipo_regra: local
- projeto: sistema-comercial
- codigo: BOTOES-MAIS-BAIXOS-TAREFA-LOCAL
- tipo: mae
- titulo: Botões mais baixos, no padrão de Incluir/Alterar/Excluir
- prioridade: media
- nivel: PESADO
- modelo: Claude Code (Opus 5.5)
- effort: xhigh
- status: ✅
- descricao: Deixar todos os botões (menu de cima, abas de cadastro, Tema, Sair, Consultar) com a
  altura baixa dos botões Incluir/Alterar/Excluir, para ocupar menos espaço na tela.

## BOTOES-MAIS-BAIXOS-TAREFA-LOCAL.1 — Botões do menu, abas, Tema, Sair e Consultar mais baixos
- status: ✅
- atualizado_em: 2026-12-03T16:05:00Z
- nivel: PESADO (Jev sugeriu MEDIO, confiança 0,25; matriz PESADO · xhigh)
- criterios_aceitacao: botões com padding 3px 12px e fonte 0.85rem, como `.consulta__botao`;
  cabeçalho e linha de abas mais baixos.
- entrega: `.botao` (Tema, Sair, modais), abas `.menu__item`, menu `.menu-principal__item` e
  `.filtro__consultar` com padding 3px 12px e fonte 0.85rem; cabeçalho com padding 6px, logo 30px,
  linha de abas com padding 8px.
- verificacao: leitura do CSS (src/estilos/app.css, src/estilos/consulta.css); indicador do menu
  usa offsetHeight do botão e acompanha a altura nova. Sem navegador (regra).
