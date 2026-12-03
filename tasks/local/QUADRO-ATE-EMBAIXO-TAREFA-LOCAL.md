# Card das atividades (iframe do painel) até o fim da tela
- tipo_regra: local
- projeto: sistema-comercial
- codigo: QUADRO-ATE-EMBAIXO-TAREFA-LOCAL
- tipo: mae
- prioridade: media
- nivel: LEVE
- modelo: Claude Code (Opus 5.5)
- effort: low
- status: ✅
- descricao: o iframe #quadro-pagina usa height calc(100vh - 190px), que sobrou espaço embaixo
  depois que o cabeçalho ficou mais baixo; calcular a altura pela posição real do quadro.

## QUADRO-ATE-EMBAIXO-TAREFA-LOCAL.1 — Altura do iframe pela posição dele na tela
- status: ✅
- entrega: ajustarAlturaQuadro() em painel.js (janela - topo do quadro - padding de baixo), no
  mostrarArea, no resize e com ResizeObserver no cabeçalho e no submenu; CSS inicial 100vh - 130px.
- verificacao: node --check ok; npm run build ok (agente Haiku). Não visto no navegador.
