# Filtro por status nas páginas de atividades, lembrado por data no localStorage
- tipo_regra: local
- projeto: sistema-comercial
- codigo: FILTRO-STATUS-ATIVIDADES-TAREFA-LOCAL
- tipo: mae
- prioridade: media
- nivel: MEDIO
- modelo: Claude Code (Opus 5.5)
- effort: medium
- status: ✅
- descricao: no cabeçalho de atividades*.html, um combobox de status (Todas, Pendente, Em
  andamento, Concluída, Fora do banco) que esconde as atividades de outro status; o último valor
  fica no localStorage com a data da página na chave.

## FILTRO-STATUS-ATIVIDADES-TAREFA-LOCAL.1 — Filtro por status com localStorage por data
- status: ✅
- entrega: src/filtroStatusAtividade.js (combobox antes das datas; chave
  "sistema-comercial:filtro-status-atividades:<data da página>"; desligado sem login/tabela,
  mostrando todas); statusAtividade.js reaplica o filtro ao salvar status e ao inserir;
  estilos .filtro-status e .acordeao[hidden] em atividades.css (?v=8).
- verificacao: node --check e linhas ≤ 100 ok; npm run build ok (agente Haiku). Não testado no
  navegador.
