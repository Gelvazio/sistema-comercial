// Relatórios em HTML (módulos Relatórios e Compras), abertos dentro do painel.
// Aqui só a tela: filtros, tabela e resumo. Os dados virão do banco numa próxima atividade
// (SELECT com JOIN, GROUP BY e SUM); por enquanto "Gerar" só avisa e "Imprimir" imprime.
import "../tema.js";
import "../estilos/temas.css";
import "../estilos/app.css";
import { carregarComboboxDoBanco } from "./opcoesBanco.js";

const AVISO_SEM_BANCO = "Os dados deste relatório vêm do banco numa próxima atividade "
  + "(SELECT com JOIN, GROUP BY e SUM).";

/**
 * Preenche as datas vazias do período com o mês atual (do dia 1 até hoje).
 * @returns {void}
 */
function preencherPeriodo() {
  const hoje = new Date();
  const inicio = new Date(hoje.getFullYear(), hoje.getMonth(), 1);
  const paraCampo = (data) => data.toISOString().slice(0, 10);
  const de = document.querySelector("[name=data_inicio]");
  const ate = document.querySelector("[name=data_fim]");
  if (de && !de.value) de.value = paraCampo(inicio);
  if (ate && !ate.value) ate.value = paraCampo(hoje);
}

/**
 * Liga o botão Gerar (aviso) e o botão Imprimir.
 * @returns {void}
 */
function iniciar() {
  const formulario = document.getElementById("formulario");
  const aviso = document.getElementById("aviso");
  formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();
    if (!formulario.reportValidity()) return;
    aviso.textContent = AVISO_SEM_BANCO;
    aviso.hidden = false;
  });
  formulario.addEventListener("reset", () => {
    aviso.hidden = true;
    requestAnimationFrame(preencherPeriodo);
  });
  document.getElementById("botao-imprimir").addEventListener("click", () => window.print());
  preencherPeriodo();
}

iniciar();
carregarComboboxDoBanco();
