# Chave primária sempre gerada pelo banco e bloqueada na tela
- tipo_regra: local
- projeto: sistema-comercial
- codigo: CHAVE-AUTOMATICA-TAREFA-LOCAL
- tipo: mae
- prioridade: alta
- nivel: PESADO
- modelo: Claude Code (Opus 5.5) · líder, com agentes Sonnet
- effort: xhigh
- status: ✅
- descricao: todo campo de código/id que é chave primária fica bloqueado na tela (inclusão e alteração), não vai no INSERT e é gerado pelo banco (identity), em cadastros, documentos, lançamentos e no banco.

## CHAVE-AUTOMATICA-TAREFA-LOCAL.1 — Chave automática em todas as telas e tabelas
- status: ✅
- escopo: configCadastros.js, telaCadastro.js, telas HTML, SQL do aluno/professor, db/*.sql e database.sql.
- entrega: campo de chave primária bloqueado na tela (inclusão e alteração), fora do INSERT, gerado pelo banco (identity) em cadastros, documentos, lançamentos e no banco.
- entrega: telaCadastro.js deixa todo campo automatico (chave) readonly com "gerado pelo banco" na inclusão e na alteração e não o envia no INSERT; app.css esconde as setas e mostra cursor not-allowed no campo readonly. Banco, gabarito e dicas já estavam certos (chaves identity, INSERT sem id/codigo).
- verificacao: npm run build ok e node --check ok (agente Haiku); não visto no navegador.
