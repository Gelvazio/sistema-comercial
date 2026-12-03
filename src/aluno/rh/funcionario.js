import { textoSql, numeroSql } from "../../base.js";

/**
 * CADASTRO DE FUNCIONÁRIO (versão do aluno) — módulo RH.
 *
 * Cada função abaixo devolve SOMENTE O TEXTO de um comando SQL. Quem executa o comando é a tela:
 * ela envia o texto devolvido ao Supabase pela função executa_sql_autenticado.
 * Escreva o SQL de cada função no lugar do TODO e troque o `return "";` pelo seu comando.
 *
 * Colunas da tabela funcionario:
 *   id               bigint — gerado pelo banco (identity), chave primária
 *   nome             varchar(100) — obrigatório
 *   cpf              char(11) — obrigatório; não repete
 *   data_nascimento  date
 *   telefone         varchar(20)
 *   email            varchar(150)
 *   data_admissao    date — obrigatório
 *   salario          numeric(10,2) — obrigatório
 *   situacao         varchar(10) — obrigatório; só aceita: ativo, afastado, desligado
 *   id_cargo         bigint — obrigatório; chave estrangeira de cargo(id)
 *   id_setor         bigint — chave estrangeira de setor(id)
 *   id_departamento  bigint — chave estrangeira de departamento(id)
 *
 * Valores sempre pelos auxiliares de base.js (textoSql para texto, numeroSql para número):
 * eles escapam as aspas e evitam SQL injection. Nunca concatene o valor direto no SQL.
 */

/**
 * Monta o comando que insere um registro novo em funcionario.
 * @param {{id: number, nome: string, cpf: string, data_nascimento: string, telefone: string,
 *   email: string, data_admissao: string, salario: number, situacao: string, id_cargo: number,
 *   id_setor: number, id_departamento: number}} dados Campos do cadastro "Funcionário".
 * @returns {string} Texto do comando SQL de inserção.
 */
export function inserirFuncionario(dados) {
  // TODO: escreva o INSERT da tabela funcionario com as colunas nome, cpf, data_nascimento,
  // telefone, email, data_admissao, salario, situacao, id_cargo, id_setor, id_departamento.
  // Dicas:
  // - NÃO coloque a coluna id: ela é gerada pelo banco (identity).
  // - Texto, data e hora → textoSql(...); número e chave estrangeira (id_...) → numeroSql(...).
  // - Modelo de template (tabela fictícia "exemplo"):
  //   `insert into exemplo (campo) values (${textoSql(dados.nome)})`
  return "";
}

/**
 * Monta o comando que lista todos os registros de funcionario.
 * @returns {string} Texto do comando SQL de consulta.
 */
export function listarFuncionario() {
  // TODO: escreva o SELECT das colunas da tabela funcionario, na ordem da tabela.
  // Dica: coloque um ORDER BY pela chave (id) para a lista sair ordenada.
  return "";
}

/**
 * Monta o comando que altera um registro já cadastrado em funcionario.
 * @param {{id: number, nome: string, cpf: string, data_nascimento: string, telefone: string,
 *   email: string, data_admissao: string, salario: number, situacao: string, id_cargo: number,
 *   id_setor: number, id_departamento: number}} dados Campos do cadastro "Funcionário".
 * @returns {string} Texto do comando SQL de alteração.
 */
export function atualizarFuncionario(dados) {
  // TODO: escreva o UPDATE da tabela funcionario, alterando as colunas que não são a chave: nome,
  // cpf, data_nascimento, telefone, email, data_admissao, salario, situacao, id_cargo, id_setor,
  // id_departamento.
  // Dicas:
  // - Não esqueça do WHERE pela chave id: sem ele, todos os registros de funcionario mudam.
  // - Texto, data e hora → textoSql(...); número, chave estrangeira e a chave id → numeroSql(...).
  // - Modelo de template (tabela fictícia "exemplo"):
  //   `update exemplo set campo = ${textoSql(dados.nome)} where id = ${numeroSql(dados.id)}`
  return "";
}

/**
 * Monta o comando que exclui um registro de funcionario pelo id.
 * @param {number} id Id do registro a excluir.
 * @returns {string} Texto do comando SQL de exclusão.
 */
export function excluirFuncionario(id) {
  // TODO: escreva o DELETE da tabela funcionario.
  // Dicas:
  // - Use o WHERE pela chave id, senão apaga a tabela inteira.
  // - Use numeroSql(id) para o valor.
  return "";
}
