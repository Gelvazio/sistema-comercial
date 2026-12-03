# Menu Logística: cadastros base (armazém, unidades, transporte) e ficha técnica do produto
- tipo_regra: local
- projeto: sistema-comercial
- codigo: LOGISTICA-BASE-TAREFA-LOCAL
- tipo: mae
- prioridade: alta
- nivel: PESADO
- modelo: Claude Code (Opus 5.5) · líder, com agentes Sonnet
- effort: xhigh
- status: ✅
- descricao: 1ª fase das telas sugeridas pelas ementas de Assistente de Operações Logísticas e Gestão e Controle de Materiais: menu Logística com cadastros base (depósito e endereço, unidade de medida e conversão, transportadora e veículo) e ficha técnica e parâmetros de estoque no produto.
- entrega: menu Logística com cadastros base (depósito, endereço, unidade de medida, conversão, transportadora, veículo) e ficha técnica e parâmetros de estoque no produto; migração db/12 pendente.
- verificacao: npm run build e node --check ok (agente Haiku); não visto no navegador; migração db/12 ainda não rodada no Supabase.

## LOGISTICA-BASE-TAREFA-LOCAL.1 — Menu Logística e configuração dos cadastros (menuModulos, configCadastros, painel)
- status: ✅
- escopo: menuModulos.js, configCadastros.js e painel do menu Logística.
- entrega: menu Logística com os cadastros base listados na tela de configuração.
- verificacao: npm run build e node --check ok (agente Haiku); não visto no navegador; migração db/12 ainda não rodada no Supabase.

## LOGISTICA-BASE-TAREFA-LOCAL.2 — SQL de Depósito, Endereço, Unidade de Medida e Conversão (aluno e professor)
- status: ✅
- escopo: telas e SQL de Depósito, Endereço, Unidade de Medida e Conversão nas pastas src/aluno e src/professor.
- entrega: cadastros de depósito, endereço, unidade de medida e conversão com consultas próprias.
- verificacao: npm run build e node --check ok (agente Haiku); não visto no navegador; migração db/12 ainda não rodada no Supabase.

## LOGISTICA-BASE-TAREFA-LOCAL.3 — SQL de Transportadora e Veículo; ficha técnica e parâmetros de estoque no Produto
- status: ✅
- escopo: telas e SQL de Transportadora e Veículo; campos de ficha técnica e parâmetros de estoque no Produto.
- entrega: cadastros de transportadora e veículo e campos novos no produto.
- verificacao: npm run build e node --check ok (agente Haiku); não visto no navegador; migração db/12 ainda não rodada no Supabase.

## LOGISTICA-BASE-TAREFA-LOCAL.4 — Banco: db/12-logistica, database.sql e migração
- status: ✅
- escopo: db/12-logistica (SQL de migração) e db/database.sql (gitignored, fora do Git).
- entrega: tabelas novas de logística e colunas de produto com migração.
- verificacao: npm run build e node --check ok (agente Haiku); não visto no navegador; migração db/12 ainda não rodada no Supabase.
