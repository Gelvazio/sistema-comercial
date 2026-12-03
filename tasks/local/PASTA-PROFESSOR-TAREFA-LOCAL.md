# Arquivos do professor numa pasta src/professor/ fora do Git
- tipo_regra: local
- projeto: sistema-comercial
- codigo: PASTA-PROFESSOR-TAREFA-LOCAL
- tipo: mae
- titulo: Arquivos do professor numa pasta src/professor/ fora do Git
- prioridade: media
- nivel: LEVE
- modelo: Claude Code (Opus 5.5)
- effort: low
- status: ✅
- descricao: Mover os *Professor.js de src/cadastros/ para src/professor/, ignorada pelo Git, e
  carregar de lá no modo professor (npm run dev + VITE_PROFESSOR=true).

## PASTA-PROFESSOR-TAREFA-LOCAL.1 — Mover os *Professor.js para src/professor/
- status: ✅
- atualizado_em: 2026-12-03T16:20:00Z
- nivel: LEVE (Jev, confiança 0,53)
- criterios_aceitacao: src/professor/ no .gitignore; base.js carrega de ./professor/ só no dev;
  aluno continua carregando src/cadastros/.
- entrega: .gitignore ignora src/professor/; base.js carrega ./professor/<nome>.js (mesmo nome do
  aluno, sem o sufixo Professor) só no npm run dev com VITE_PROFESSOR=true; os 5 arquivos movidos.
- verificacao: node --check src/base.js; git check-ignore src/professor/fornecedor.js; git grep sem
  referência a *Professor.js.
