// Nora AI - faz cada página caber em uma tela, sem barra de rolagem.
// Se o conteúdo passar da altura da janela, reduz o tamanho dele (zoom) até caber.
// Só no computador (largura acima de 900px); no celular a página rola normalmente.
(function () {
    "use strict";

    const LARGURA_MINIMA = "(min-width: 901px)";
    const ZOOM_MINIMO = 0.6;
    const TENTATIVAS = 3;

    /** Área que deve caber na tela: o conteúdo ao lado do menu ou, sem ele, a página. */
    function areaDaPagina() {
        return document.querySelector(".conteudo") || document.body;
    }

    /** Aplica o mesmo zoom em todos os filhos diretos da área. */
    function aplicarZoom(area, zoom) {
        Array.from(area.children).forEach(function (filho) {
            if (filho.tagName === "SCRIPT") return;
            filho.style.zoom = zoom === 1 ? "" : String(zoom);
        });
    }

    /** Altura livre e altura usada pelos filhos (sem contar o espaçamento interno). */
    function medir(area) {
        const estilo = getComputedStyle(area);
        const espaco = parseFloat(estilo.paddingTop) + parseFloat(estilo.paddingBottom);
        const livre = (area === document.body ? window.innerHeight : area.clientHeight) - espaco;
        return { livre: livre, usada: area.scrollHeight - espaco };
    }

    /** Recalcula o zoom para o conteúdo caber na altura da tela. */
    function caberNaTela() {
        const area = areaDaPagina();
        aplicarZoom(area, 1);
        if (!window.matchMedia(LARGURA_MINIMA).matches) return;

        let zoom = 1;
        for (let i = 0; i < TENTATIVAS; i++) {
            const medida = medir(area);
            if (medida.usada <= medida.livre + 1) return;
            zoom = Math.max(ZOOM_MINIMO, zoom * (medida.livre / medida.usada));
            aplicarZoom(area, zoom.toFixed(3));
            if (zoom === ZOOM_MINIMO) return;
        }
    }

    let agendado = false;

    /** Junta várias mudanças seguidas em um só recálculo. */
    function agendar() {
        if (agendado) return;
        agendado = true;
        requestAnimationFrame(function () {
            agendado = false;
            caberNaTela();
        });
    }

    window.addEventListener("load", function () {
        caberNaTela();
        // Listas que os scripts da página montam ou mudam (agenda, histórico...)
        new MutationObserver(agendar).observe(areaDaPagina(), {
            childList: true,
            subtree: true,
            characterData: true,
        });
    });
    window.addEventListener("resize", agendar);
})();
