// Filtro "Status" no cabeçalho das páginas atividades*.html: mostra só as atividades com o
// status escolhido (ou fora da tabela atividade). O último valor escolhido fica salvo no
// localStorage, com a data da página na chave: cada data de atividade lembra o seu filtro.

const PREFIXO_CHAVE = "sistema-comercial:filtro-status-atividades:";
const SELETOR_DATA_ATUAL = ".datas__item--atual";
const SELETOR_ANTES_DE = ".pagina > header .datas";
const TODAS = "TODAS";
const FORA_DO_BANCO = "FORA_DO_BANCO";

/** Opções do filtro: "Todas", os status da tabela atividade e "Fora do banco". */
const OPCOES_FILTRO = [
  { valor: TODAS, texto: "Todas" },
  { valor: "PENDENTE", texto: "Pendente" },
  { valor: "EM ANDAMENTO", texto: "Em andamento" },
  { valor: "CONCLUIDA", texto: "Concluída" },
  { valor: FORA_DO_BANCO, texto: "Fora do banco" },
];

/**
 * Chave do localStorage desta página: a data mostrada no botão de data atual (ou o caminho
 * da página, se não houver botão de data).
 * @returns {string} Chave do filtro.
 */
function chaveDaPagina() {
  const data = document.querySelector(SELETOR_DATA_ATUAL)?.textContent.trim();
  return PREFIXO_CHAVE + (data || window.location.pathname);
}

/**
 * Lê o filtro salvo desta data; valor desconhecido ou localStorage indisponível dá "Todas".
 * @returns {string} Valor do filtro.
 */
function lerFiltroSalvo() {
  try {
    const salvo = window.localStorage.getItem(chaveDaPagina());
    return OPCOES_FILTRO.some(({ valor }) => valor === salvo) ? salvo : TODAS;
  } catch {
    return TODAS;
  }
}

/**
 * Salva o filtro desta data no localStorage (sem localStorage, só não lembra).
 * @param {string} valor Valor do filtro.
 * @returns {void}
 */
function salvarFiltro(valor) {
  try {
    window.localStorage.setItem(chaveDaPagina(), valor);
  } catch {
    // Navegador sem localStorage (modo privado restrito): o filtro vale só nesta visita.
  }
}

/**
 * Situação da atividade para o filtro: o status gravado no banco ou "fora do banco".
 * @param {{campo: HTMLSelectElement}} controle Controle da atividade.
 * @returns {string} Status gravado (dataset.salvo) ou FORA_DO_BANCO.
 */
function situacaoDaAtividade(controle) {
  return controle.campo.dataset.salvo ?? FORA_DO_BANCO;
}

/**
 * Cria o combobox do filtro e o coloca no cabeçalho, antes das datas.
 * @returns {HTMLSelectElement|null} Campo do filtro (null se a página não tem cabeçalho).
 */
function montarCampo() {
  const datas = document.querySelector(SELETOR_ANTES_DE);
  if (!datas) return null;
  const rotulo = document.createElement("label");
  rotulo.className = "filtro-status";
  const texto = document.createElement("span");
  texto.className = "filtro-status__rotulo";
  texto.textContent = "Status:";
  const campo = document.createElement("select");
  campo.className = "filtro-status__campo";
  OPCOES_FILTRO.forEach(({ valor, texto: nome }) => campo.add(new Option(nome, valor)));
  rotulo.append(texto, campo);
  datas.before(rotulo);
  return campo;
}

/**
 * Coloca o filtro de status no cabeçalho, com o último valor salvo desta data.
 * Enquanto o status não foi lido do banco (sem login ou antes de carregar), o filtro fica
 * desligado e todas as atividades aparecem.
 * @param {Array<{acordeao: HTMLDetailsElement, campo: HTMLSelectElement}>} controles
 *   Controles das atividades da página.
 * @returns {{aplicar: function(): void, ligar: function(): void}} aplicar esconde as
 *   atividades de outro status; ligar habilita o filtro (status já lido) e aplica.
 */
export function iniciarFiltroStatus(controles) {
  const campo = montarCampo();
  if (!campo) return { aplicar: () => {}, ligar: () => {} };
  campo.value = lerFiltroSalvo();
  campo.disabled = true;
  campo.title = "Entre no sistema para filtrar pelo status";
  const aplicar = () => {
    const escolhido = campo.disabled ? TODAS : campo.value;
    controles.forEach((controle) => {
      controle.acordeao.hidden = escolhido !== TODAS && situacaoDaAtividade(controle) !== escolhido;
    });
  };
  campo.addEventListener("change", () => {
    salvarFiltro(campo.value);
    aplicar();
  });
  const ligar = () => {
    campo.disabled = false;
    campo.title = "Mostrar só as atividades com este status";
    aplicar();
  };
  return { aplicar, ligar };
}
