# Quadro local — sistema-comercial

Projeto fora do quadro do banco (`criar_tarefa_mae` → `projeto_nao_encontrado`); tarefas aqui (C77).

| Código | Título | Nível | Modelo | Status | Em uso por | Depende de |
|---|---|---|---|---|---|---|
| BOTOES-MAIS-BAIXOS-TAREFA-LOCAL.1 | Botões do menu, abas, Tema, Sair e Consultar mais baixos | PESADO | Claude Code (Opus 5.5) · xhigh | ✅ | — | — |
| PASTA-PROFESSOR-TAREFA-LOCAL.1 | Arquivos do professor numa pasta src/professor/ fora do Git | LEVE | Claude Code (Opus 5.5) · low | ✅ | — | — |
| PASTAS-MODULOS-TAREFA-LOCAL.1 | Base: carregador src/aluno/<módulo> e src/professor/<módulo> | PESADO | Claude Code (Opus 5.5) · xhigh | ✅ | — | — |
| PASTAS-MODULOS-TAREFA-LOCAL.2 | Documentos com itens (Faturamento + Compras) no banco | PESADO | Claude Code (Sonnet) · xhigh | ✅ | — | .1 |
| PASTAS-MODULOS-TAREFA-LOCAL.3 | Lançamentos (Financeiro + Compras) no banco | PESADO | Claude Code (Sonnet) · xhigh | ✅ | — | .1 |
| PASTAS-MODULOS-TAREFA-LOCAL.4 | RH e Config como cadastros; Parâmetros em jsonb | PESADO | Claude Code (Sonnet) · xhigh | ✅ | — | .1 |
| FILTRO-STATUS-ATIVIDADES-TAREFA-LOCAL.1 | Filtro por status nas atividades, salvo no localStorage por data | MEDIO | Claude Code (Opus 5.5) · medium | ✅ | — | — |
| QUADRO-ATE-EMBAIXO-TAREFA-LOCAL.1 | Card das atividades (iframe do painel) até o fim da tela | LEVE | Claude Code (Opus 5.5) · low | ✅ | — | — |
| NOTA-SEM-NCM-CFOP-TAREFA-LOCAL.1 | Itens da Nota Fiscal sem NCM e CFOP; Natureza mais larga | LEVE | Claude Code (Opus 5.5) · low | ✅ | — | — |
| COMBO-PRODUTO-ITENS-TAREFA-LOCAL.1 | Combo de produto dos itens com o estilo dos outros campos | LEVE | Claude Code (Opus 5.5) · low | ✅ | — | — |
| ACORDEOES-MAIS-BAIXOS-TAREFA-LOCAL.1 | Títulos menores para os accordions das atividades ficarem mais baixos | LEVE | Claude Code (Opus 5.5) · low | ✅ | — | — |
| FAVICON-SISTEMA-TAREFA-LOCAL.1 | Favicon de sistema de gestão em todas as páginas do sistema | LEVE | Claude Code (Opus 5.5) · low | ✅ | — | — |
| BOTAO-ATUALIZAR-ATIVIDADE-TAREFA-LOCAL.1 | Botão Atualizar insere a atividade que falta no banco | PESADO | Claude Code (Opus 5.5) · xhigh | ✅ | — | — |
| BOTAO-ATUALIZAR-ATIVIDADE-TAREFA-LOCAL.2 | Atualizar amarelo piscando fora do banco; verde claro e desligado no banco | MEDIO | Claude Code (Opus 5.5) · medium | ✅ | — | .1 |
| DATABASE-UNICO-TAREFA-LOCAL.1 | db/database.sql com todas as tabelas (arquivos por menu mantidos) | PESADO | Claude Code (Opus 5.5) · xhigh | ✅ | — | — |
| PASTAS-MODULOS-TAREFA-LOCAL.5 | Relatórios lendo do banco | PESADO | Claude Code (Opus 5.5) · xhigh | ✅ | — | .2, .3 |
| COMBOS-CADASTROS-TAREFA-LOCAL.1 | Solicitação de Compra: setor e solicitante em combobox | MEDIO | Claude Code (Sonnet) · medium | ✅ | — | — |
| COMBOS-CADASTROS-TAREFA-LOCAL.2 | Cadastros Comprador e Conferente; combobox no Pedido e Recebimento | PESADO | Claude Code (Sonnet) · xhigh | ✅ | — | — |
| COMBOS-CADASTROS-TAREFA-LOCAL.3 | Documentos de compras de origem em combobox | MEDIO | Claude Code (Sonnet) · medium | ✅ | — | — |
| COMBOS-CADASTROS-TAREFA-LOCAL.4 | Faturamento: vendedor e pedido de venda em combobox | PESADO | Claude Code (Sonnet) · xhigh | ✅ | — | — |
| COMBOS-CADASTROS-TAREFA-LOCAL.5 | Contas a Receber: pedido de venda em combobox | MEDIO | Claude Code (Sonnet) · medium | ✅ | — | — |
| COMBOS-CADASTROS-TAREFA-LOCAL.6 | Banco: tabelas, colunas e migração | PESADO | Claude Code (Opus 5.5) · xhigh | ✅ | — | — |
| COMBOS-CADASTROS-TAREFA-LOCAL.7 | Notas da Avaliação de Fornecedor com nome na tela | LEVE | Claude Code (Opus 5.5) · low | ✅ | — | — |
| CHAVE-AUTOMATICA-TAREFA-LOCAL.1 | Chave primária sempre gerada pelo banco e bloqueada na tela | PESADO | Claude Code (Sonnet) · xhigh | ✅ | — | — |
| GRAPHIFY-AGENTS-TAREFA-LOCAL.1 | AGENTS.md manda ler e atualizar o graphify no início e a cada 5 pedidos | LEVE | Claude Code (Sonnet) · low | ✅ | — | — |
| GRAPHIFY-AGENTS-TAREFA-LOCAL.2 | Ler o graphify a cada interação; agente Haiku atualiza ao fim de cada tarefa | LEVE | Claude Code (Haiku) · low | ✅ | — | .1 |
| LOGISTICA-BASE-TAREFA-LOCAL.1 | Menu Logística e configuração dos cadastros (menuModulos, configCadastros, painel) | MEDIO | Claude Code (Sonnet) · medium | ✅ | — |
| LOGISTICA-BASE-TAREFA-LOCAL.2 | SQL de Depósito, Endereço, Unidade de Medida e Conversão (aluno e professor) | MEDIO | Claude Code (Sonnet) · medium | ✅ | — |
| LOGISTICA-BASE-TAREFA-LOCAL.3 | SQL de Transportadora e Veículo; ficha técnica e parâmetros de estoque no Produto | MEDIO | Claude Code (Sonnet) · medium | ✅ | — |
| LOGISTICA-BASE-TAREFA-LOCAL.4 | Banco: db/12-logistica, database.sql e migração | PESADO | Claude Code (Sonnet) · xhigh | ✅ | — |
| AGENTE-POR-PEDIDO-TAREFA-LOCAL.1 | AGENTS.md: 1 agente novo a cada pedido do usuário | LEVE | Claude Code (Haiku) · low | ✅ | — | — |
| LIDER-ORCAMENTO-AGENTS-TAREFA-LOCAL.1 | AGENTS.md: exceção por orçamento do 1 agente novo por pedido | LEVE | Claude Code (Sonnet) · low | ✅ | — | — |
| ACCORDIONS-TIPO-INICIO-TAREFA-LOCAL.1 | Accordions de tipo das colunas no início das atividades | LEVE | Claude Code (Haiku 5.5) · low | ✅ | — | — |
| NOTAS-ALUNOS-TAREFA-LOCAL.1 | Combobox de aluno, status por critério, nota e tabela notas no banco | PESADO | Claude Code (Sonnet) · xhigh | ✅ | — | — |
| NOTAS-ALUNOS-TAREFA-LOCAL.2 | Critérios de avaliação em todas as atividades de Cadastros e CRUD | PESADO | Claude Code (Sonnet) · xhigh | ✅ | — | — |
| NOTAS-ALUNOS-TAREFA-LOCAL.3 | Critérios de avaliação em todas as atividades de Vendas e Estoque | PESADO | Claude Code (Sonnet) · xhigh | ✅ | — | — |
| ATIVIDADE-PRODUTO-FEITA-TAREFA-LOCAL.1 | Página atividadeprodutofeita.html com o script de produto no padrão SENAI e PDF | MEDIO | Claude Code (Sonnet) · medium | ✅ | — | — |
| UM-ACORDEAO-POR-ATIVIDADE-TAREFA-LOCAL.1 | Um accordion Avaliação Atividades por página, com todas as tabelas de critérios | LEVE | Claude Code (Haiku 5.5) · low | ✅ | — | — |
| CONSULTA-PRODUTO-COLUNAS-TAREFA-LOCAL.1 | Consulta de produto só com código, descrição, estoque e preço | LEVE | Claude Code (Haiku 5.5) · low | ✅ | Claude Code (Haiku 5.5) | — |
| ATIVIDADE-TAREFA-SQL-TAREFA-LOCAL | Atividades: submenu de telas de cadastro com modal de 4 SQL salvo na coluna tarefa | PESADO | Claude Code (Sonnet) · xhigh | ✅ | — | — |
| ATIVIDADE-TAREFA-SQL-TAREFA-LOCAL.1 | Coluna tarefa (jsonb) e persistência | PESADO | Claude Code (Sonnet) · xhigh | ✅ | — | — |
| ATIVIDADE-TAREFA-SQL-TAREFA-LOCAL.2 | Modal com 4 SQL editáveis e realce CSS | PESADO | Claude Code (Sonnet) · xhigh | ✅ | — | — |
| ATIVIDADE-TAREFA-SQL-TAREFA-LOCAL.3 | Submenu de telas e ligação ao modal | PESADO | Claude Code (Sonnet) · xhigh | ✅ | — | — |
| ATIVIDADE-TAREFA-SQL-TAREFA-LOCAL.4 | Fileiras de Atividades: Cadastros mostra só as telas do menu Cadastros; Faturamento mostra as telas do menu Faturamento | LEVE | Claude Code (Sonnet · executor-leve) · low | ✅ | — | — |
| ATIVIDADE-TAREFA-SQL-TAREFA-LOCAL.5 | Atividades ganha abas Compras, Logística, RH, Financeiro, Relatórios e Config, cada uma com a fileira das telas do seu menu abrindo o modal de 4 SQL | LEVE | Claude Code (Sonnet · executor-leve) · low | ✅ | — | — |
| ATIVIDADE-TAREFA-SQL-TAREFA-LOCAL.6 | Renumerar db/14-atividade-tarefa.sql para o próximo número livre em db/ e ajustar referências | LEVE | Claude Code (Sonnet · executor-leve) · low | ✅ | — | — |
| ATIVIDADE-TAREFA-SQL-TAREFA-LOCAL.7 | Aplicar a coluna tarefa (jsonb) da atividade no Supabase | PESADO | Claude Code (Opus 5.5) · xhigh | ✅ | — | — |
| ATIVIDADE-TAREFA-SQL-TAREFA-LOCAL.8 | Conferir por leitura o fluxo lerTarefas/salvarTarefa (atividade de destino) | LEVE | Claude Code (Haiku 5.5) · low | ✅ | — | — |
| ATIVIDADE-TAREFA-SQL-TAREFA-LOCAL.9 | lerTarefas não engole erro: falha de leitura bloqueia o modal em vez de abrir vazio e sobrescrever os SQL salvos | LEVE | Claude Code (Sonnet · executor-leve) · low | ✅ | — | — |
| SCRIPT-DATABASE-AULA-TAREFA-LOCAL | Script SQLite único do sistema em SCRIPTS-AULA/database.sql | LEVE | Claude Code (Haiku 5.5) · low | ✅ | — | — |
| SCRIPT-DATABASE-AULA-TAREFA-LOCAL.1 | Script SQLite único (produto, cliente, usuário, estado, perfil, grupo, tela, permissões) em SCRIPTS-AULA/database.sql | LEVE | Claude Code (Haiku 5.5) · low | ✅ | — | — |
| FILTROS-PRODUTO-TAREFA-LOCAL | Filtro por campo na tela Cadastros > Produto (texto, número e combos FK) | PESADO | Claude Code (Sonnet) · xhigh | ✅ | — | — |
| FILTROS-PRODUTO-TAREFA-LOCAL.1 | Config de Produto alinhada ao database.sql + combos FK (configCadastros.js) (commit 5cb6e93) | PESADO | Claude Code (Sonnet) · xhigh | ✅ | — | — |
| FILTROS-PRODUTO-TAREFA-LOCAL.2 | Operadores por tipo de campo e valor em combobox para FK (filtro.js, consulta.js) (commit 2664b1d) | PESADO | Claude Code (Sonnet) · xhigh | ✅ | — | — |
| FILTROS-PRODUTO-TAREFA-LOCAL.3 | Tela passa o objeto de filtros para listarProduto (telaCadastro.js, produto.js só assinatura) (commit 6d1257a) | PESADO | Claude Code (Sonnet) · xhigh | ✅ | — | .2 |

| DATABASE-POSTGRESQL-TAREFA-LOCAL | Ajustar SCRIPTS-AULA/database-POSTGRESQL.sql ao padrão PostgreSQL | PESADO | Claude Code (Sonnet) · xhigh | ✅ | — | — |
| DATABASE-POSTGRESQL-TAREFA-LOCAL.1 | Converter o script (tipos, serial/identity, FKs, inserts, sintaxe) para PostgreSQL (commit ed66cb2) | PESADO | Claude Code (Sonnet) · xhigh | ✅ | — | — |
| PERGUNTAS-PRODUTO-TAREFA-LOCAL | 10 perguntas de consulta SQL (INNER/LEFT JOIN) sobre produto em SCRIPTS-AULA/consultaProduto.html (padrão SENAI, botão Exportar PDF) | MEDIO | Claude Code (Sonnet) · medium | ✅ | — | — |
| PERGUNTAS-PRODUTO-TAREFA-LOCAL.1 | Criar SCRIPTS-AULA/consultaProduto.html (padrão SENAI, botão Exportar PDF) com 10 perguntas (commit 079bec6) | MEDIO | Claude Code (Sonnet) · medium | ✅ | — | — |
| ESTOQUE-MINIMO-COLUNA-TAREFA-LOCAL | Corrigir column "estoque_minimo" does not exist na consulta de produto (nomes de colunas do banco) | PESADO | Claude Code (Sonnet) · xhigh | ✅ | — | — |
| ESTOQUE-MINIMO-COLUNA-TAREFA-LOCAL.1 | Trocar os nomes antigos de colunas de produto pelos do banco nos SQL da consulta (commit 8884d3b) | PESADO | Claude Code (Sonnet) · xhigh | ✅ | — | — |
| ESCONDER-COLUNAS-ESTOQUE-TAREFA-LOCAL | Esconder Estoque mínimo, Estoque máximo e Ponto de pedido na consulta de produto | LEVE | Claude Code (Sonnet) | ✅ | — | — |
| ESCONDER-COLUNAS-ESTOQUE-TAREFA-LOCAL.1 | Tirar estoqueminimo, estoquemaximo e pontopedido da lista consulta do produto em src/telas/configCadastros.js (commit efd784f) | LEVE | Claude Code (Sonnet) | ✅ | — | — |
| ESQUEMA-BANCO-ALINHAR-TAREFA-LOCAL | Alinhar telas ao esquema de SCRIPTS-AULA/database-POSTGRESQL.sql | PESADO | — | ✅ Concluída | — | — |
| ESQUEMA-BANCO-ALINHAR-TAREFA-LOCAL.1 | Simplificar estoque-minimo.js e sugestao-compra.js para usar só tabelas do script (sem criar tabelas) | PESADO | Claude Code (Sonnet · executor-pesado) | ✅ | — | validado por Haiku: node --check ok, APROVADO (commit 4865404) |
| ESQUEMA-BANCO-ALINHAR-TAREFA-LOCAL.2 | Fornecedor com colunas do banco (nome, cnpj, telefone, email) em cadastros, comentários do aluno, configCadastros.js e opcoesBanco.js | MEDIO | Claude Code (Sonnet · executor-medio) | ✅ | — | validado por Haiku: node --check ok, APROVADO |
| ESQUEMA-BANCO-ALINHAR-TAREFA-LOCAL.3 | Mensagem de relatorio.js sem estoque_minimo e db/10-relatorios-GABARITO.sql | LEVE | Claude Code (Haiku 5.5 · executor-leve) | ✅ | — | validado por Haiku: node --check ok, APROVADO |
| TRANSPORTADORA-ESQUEMA-TAREFA-LOCAL | Alinhar cadastros ao script (transportadora, cliente, usuário, categoria, fornecedor e demais) | PESADO | — | ✅ Concluída | — | — |
| TRANSPORTADORA-ESQUEMA-TAREFA-LOCAL.1 | Nível PESADO — Criar transportadora(codigo, nome, cnpj, telefone, email, cidade, id_estado FK estado) em SCRIPTS-AULA/database-POSTGRESQL.sql e alinhar src/aluno/logistica/transportadora.js (só comentários), src/aluno/logistica/veiculo.js (só comentários, se citar colunas) e o .js do professor de transportadora, se existir (o bloco de configCadastros.js passa à .4) | PESADO | Claude Code (Sonnet · executor-pesado) | ✅ Concluído | — | validado por Haiku: node --check ok, APROVADO |
| TRANSPORTADORA-ESQUEMA-TAREFA-LOCAL.2 | Cliente com id_estado real: src/professor/cadastros/cliente.js, src/aluno/cadastros/cliente.js (só comentários) | PESADO | Claude Code (Sonnet · executor-pesado) | ✅ Concluído | — | validado por Haiku: node --check ok, APROVADO |
| TRANSPORTADORA-ESQUEMA-TAREFA-LOCAL.3 | Usuário com FK de perfil real: src/professor/cadastros/usuario.js, src/aluno/cadastros/usuario.js (só comentários) | PESADO | Claude Code (Sonnet · executor-pesado) | ✅ Concluído | — | validado por Haiku: node --check ok, APROVADO |
| TRANSPORTADORA-ESQUEMA-TAREFA-LOCAL.4 | Telas e opções de todos os cadastros contra o script (dono único): src/telas/configCadastros.js, src/telas/opcoesBanco.js, e src/professor+src/aluno de cadastros não cobertos por .1/.2/.3/.5/.6 | PESADO | Claude Code (Sonnet · executor-pesado) | ✅ Concluído | — | validado por Haiku: node --check ok, APROVADO |
| TRANSPORTADORA-ESQUEMA-TAREFA-LOCAL.5 | Categoria: src/professor/cadastros/categoria.js, src/aluno/cadastros/categoria.js (só comentários) | PESADO | Claude Code (Sonnet · executor-pesado) | ✅ Concluído | — | validado por Haiku: node --check ok, APROVADO |
| TRANSPORTADORA-ESQUEMA-TAREFA-LOCAL.6 | Fornecedor (sobras): src/professor/cadastros/fornecedor.js, src/aluno/cadastros/fornecedor.js | PESADO | Claude Code (Sonnet · executor-pesado) | ✅ Concluído | — | validado por Haiku: node --check ok, APROVADO |
| CLIENTES-EMPRESA-ESQUEMA-TAREFA-LOCAL | Relatório de clientes e tela Empresa conforme o script | PESADO | — | ✅ Concluída | — | — |
| CLIENTES-EMPRESA-ESQUEMA-TAREFA-LOCAL.1 | Relatório de clientes usa id_estado (join estado): src/aluno/relatorios/clientes.js (só comentários), src/aluno/relatorios/clientes.html e o .js correspondente em src/professor | MEDIO | Claude Code (Sonnet) · medium | ✅ Concluído | — | validado por Haiku: node --check ok, APROVADO |
| CLIENTES-EMPRESA-ESQUEMA-TAREFA-LOCAL.2 | Criar empresa(codigo, razao_social, nome_fantasia, cnpj, telefone, email, cidade, id_estado FK estado) em SCRIPTS-AULA/database-POSTGRESQL.sql e alinhar o bloco empresa de src/telas/configCadastros.js e os .js de empresa em src/professor e src/aluno | PESADO | Claude Code (Sonnet) · xhigh | ✅ Concluído | — | validado por Haiku: node --check ok, APROVADO |
| EMPRESA-RECRIAR-TAREFA-LOCAL | Recriar a tabela empresa no BancoDadosSenai igual ao script | PESADO | — | ✅ Concluída | — | — |
| EMPRESA-RECRIAR-TAREFA-LOCAL.1 | Supabase BancoDadosSenai: conferido 0 linhas e 0 FKs; migração recriar_empresa (drop + create do script + insert exemplo); conferido 8 colunas e 1 linha | PESADO | Claude Code (Opus 5.5) · xhigh | ✅ Concluído | — | conferido por select |
| EMPRESA-RECRIAR-TAREFA-LOCAL.2 | Alinhar empresa em db/database.sql e db/09-rh-config-GABARITO.sql (fora do Git; id_estado sem FK, pois lá não há tabela estado) | MEDIO | Claude Code (Opus 5.5) · medium | ✅ Concluído | — | conferido por leitura |
| LOGIN-OLHO-SENHA-TAREFA-LOCAL | Botão mostrar/ocultar senha no login | MEDIO | — | ✅ Concluída | — | — |
| LOGIN-OLHO-SENHA-TAREFA-LOCAL.1 | Botão mostrar/ocultar senha no login (index.html, src/estilos/app.css, src/login.js) (commit 94879e5) | MEDIO | Claude Code (Sonnet · executor-medio) · agente 1 | ✅ | — | validado: node --check ok, HTML conferido (botao-olho com aria-label e aria-pressed) |
| PRODUTO-CONSULTA-COLUNAS-TAREFA-LOCAL | Remover Altura/Largura/Comprimento da consulta de produto | MEDIO | — | ✅ Concluída | — | — |
| PRODUTO-CONSULTA-COLUNAS-TAREFA-LOCAL.1 | Remover Altura/Largura/Comprimento da consulta de produto (src/telas/configCadastros.js) | MEDIO | Claude Code (Sonnet · executor-medio) · agente 1 | ✅ | — | validado: node --check ok |
| CONSULTA-COPIAR-SQL-TAREFA-LOCAL | Botão copiar SQL no quadro SQL executado | MEDIO | — | ✅ Concluída | — | — |
| CONSULTA-COPIAR-SQL-TAREFA-LOCAL.1 | Botão copiar SQL no quadro SQL executado (src/telas/botaoCopiarSql.js, src/telas/telaCadastro.js, src/estilos/app.css) | MEDIO | Claude Code (Sonnet · executor-medio) · agente 1 | ✅ | — | validado: node --check ok |
