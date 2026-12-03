# Favicon de sistema de gestão nas páginas do sistema comercial
- tipo_regra: local
- projeto: sistema-comercial
- codigo: FAVICON-SISTEMA-TAREFA-LOCAL
- tipo: mae
- prioridade: media
- nivel: LEVE
- modelo: Claude Code (Opus 5.5)
- effort: low
- status: ✅
- descricao: a aba mostra o globo padrão; criar img/favicon.svg (gráfico de gestão na cor do
  sistema) e ligar com <link rel="icon"> em todas as páginas do sistema (fora nora-ai/).

## FAVICON-SISTEMA-TAREFA-LOCAL.1 — img/favicon.svg ligado nas páginas
- status: ✅
- entrega: img/favicon.svg (quadrado #004b8d, barras e linha de tendência) e
  <link rel="icon" href="/img/favicon.svg"> antes do <title> das 31 páginas do build do Vite.
- verificacao: SVG válido; npm run build ok, 4 páginas do dist conferidas apontando para
  assets/favicon-*.svg, que existe (agente Haiku). Não visto no navegador.
