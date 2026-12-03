// Registros guardados no navegador (localStorage) para as telas HTML que ainda não gravam no
// banco. Cada tela usa uma chave própria (ex.: location.pathname) para separar os seus dados.

const PREFIXO_CHAVE = "sistemaComercial.registros.";

/**
 * Nome completo da chave no localStorage.
 * @param {string} chave Chave da tela (ex.: location.pathname).
 * @returns {string} Chave com o prefixo do sistema.
 */
function chaveCompleta(chave) {
  return `${PREFIXO_CHAVE}${chave}`;
}

/**
 * Lê os registros guardados para a chave. Dado ausente ou corrompido vira lista vazia.
 * @param {string} chave Chave da tela.
 * @returns {object[]} Registros guardados.
 */
export function listarRegistros(chave) {
  try {
    const texto = localStorage.getItem(chaveCompleta(chave));
    const lista = texto ? JSON.parse(texto) : [];
    return Array.isArray(lista) ? lista : [];
  } catch {
    return [];
  }
}

/**
 * Grava a lista inteira de registros da chave.
 * @param {string} chave Chave da tela.
 * @param {object[]} lista Registros a guardar.
 * @returns {void}
 */
function gravarLista(chave, lista) {
  localStorage.setItem(chaveCompleta(chave), JSON.stringify(lista));
}

/**
 * Próximo id inteiro: o maior id numérico existente mais um (começa em 1).
 * @param {object[]} lista Registros guardados.
 * @returns {number} Novo id.
 */
function proximoId(lista) {
  const maior = lista.reduce((acumulado, item) => {
    const id = Number(item.id);
    return Number.isFinite(id) && id > acumulado ? id : acumulado;
  }, 0);
  return Math.floor(maior) + 1;
}

/**
 * Inclui o registro (sem id, ganha um id inteiro crescente) ou substitui o de mesmo id.
 * @param {string} chave Chave da tela.
 * @param {object} registro Registro a guardar.
 * @returns {object} Registro guardado, já com o id.
 */
export function salvarRegistro(chave, registro) {
  const lista = listarRegistros(chave);
  const semId = registro.id === undefined || registro.id === null || registro.id === "";
  const salvo = semId ? { ...registro, id: proximoId(lista) } : { ...registro };
  const posicao = lista.findIndex((item) => String(item.id) === String(salvo.id));
  if (posicao >= 0) lista[posicao] = salvo;
  else lista.push(salvo);
  gravarLista(chave, lista);
  return salvo;
}

/**
 * Remove o registro de mesmo id.
 * @param {string} chave Chave da tela.
 * @param {number|string} id Id do registro a excluir.
 * @returns {void}
 */
export function excluirRegistro(chave, id) {
  const restantes = listarRegistros(chave).filter((item) => String(item.id) !== String(id));
  gravarLista(chave, restantes);
}
