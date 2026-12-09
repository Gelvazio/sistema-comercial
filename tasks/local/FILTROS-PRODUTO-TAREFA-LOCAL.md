# Filtro por campo na tela Cadastros > Produto (texto, número e combos FK)
- tipo_regra: local
- projeto: sistema-comercial
- codigo: FILTROS-PRODUTO-TAREFA-LOCAL
- nivel: PESADO
- status: 🔄

## Pedido
Filtros por campo na tela Cadastros > Produto:
- Texto, campo `descricao`: operadores Igual, Contém, Começa com.
- Numéricos `codigo`, `preco`, `estoqueminimo`, `estoquemaximo`, `pontopedido`, `peso`, `altura`, `largura`, `comprimento`: operadores Igual, Maior, Menor, Entre.
- FKs `id_categoria` → `categoria(descricao)`, `id_fornecedor` → `fornecedor(nome)`, `id_unidade` → `unidade(descricao)`, `id_classe` → `classe(descricao)`: combobox, operador igualdade.

## Decisões do usuário
- Esquema de referência: `SCRIPTS-AULA/database.sql`.
- Os filtros vão para `listarProduto` como objeto `{campo, operador, valor, valor2}`.
- O filtro continua no navegador (não vai para o banco como SQL montado pela tela).
- Não escrever o SQL do aluno.

## Subtarefas
- [ ] FILTROS-PRODUTO-TAREFA-LOCAL.1 — Config de Produto alinhada ao database.sql + combos FK (configCadastros.js). Frente: Claude Code (Sonnet · executor-pesado) · agente 1.
- [ ] FILTROS-PRODUTO-TAREFA-LOCAL.2 — Operadores por tipo de campo e valor em combobox para FK (filtro.js, consulta.js). Frente: Claude Code (Sonnet · executor-pesado) · agente 2.
- [ ] FILTROS-PRODUTO-TAREFA-LOCAL.3 — Tela passa o objeto de filtros para listarProduto (telaCadastro.js; produto.js só assinatura). Depende de .2. Status: ⬜.
