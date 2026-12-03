# Títulos menores nas páginas de atividades, para os accordions ficarem mais baixos
- tipo_regra: local
- projeto: sistema-comercial
- codigo: ACORDEOES-MAIS-BAIXOS-TAREFA-LOCAL
- tipo: mae
- prioridade: media
- nivel: LEVE
- modelo: Claude Code (Opus 5.5)
- effort: low
- status: ✅
- descricao: diminuir o título da página e o h2 de cada accordion (e o respiro do cartão
  fechado) em atividades.css, para cada atividade ocupar menos altura.

## ACORDEOES-MAIS-BAIXOS-TAREFA-LOCAL.1 — Títulos e respiro menores em atividades.css
- status: ✅
- entrega: atividades.css: título da página 1.5→1.2rem; h2 do accordion 1.05rem; .cartao.acordeao
  com padding 0.6rem e margem 0.6rem (aberto mantém respiro embaixo); seta 1.4→1rem; ?v=9.
- verificacao: npm run build ok (agente Haiku); regras conferidas no CSS do dist. Não visto no
  navegador.
