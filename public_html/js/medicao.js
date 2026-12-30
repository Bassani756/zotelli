/*
 * Medição do site: Google Analytics e conversão do Google Ads.
 * Este arquivo substitui o Tag Manager. Os códigos ficam só aqui.
 */
(function () {
    var ANALYTICS = 'G-CE2RKCEH7J';
    var ADS = 'AW-18121543751';
    var CONVERSAO_WHATSAPP = ADS + '/8QpzCP_0s7scEMegg8FD'; // "TechSol - Whatsapp 16363"

    // Só mede no site publicado: testes no computador e prévias ficam de fora.
    if (!/^(www\.)?azotelli\.com\.br$/.test(location.hostname)) return;

    // Para não contar as suas próprias visitas, abra uma vez em cada navegador:
    //   https://azotelli.com.br/?medir=nao   (para voltar a contar: ?medir=sim)
    try {
        var opcao = new URLSearchParams(location.search).get('medir');
        if (opcao === 'nao') localStorage.setItem('medir', 'nao');
        if (opcao === 'sim') localStorage.removeItem('medir');
        if (localStorage.getItem('medir') === 'nao') return;
    } catch (e) { /* navegador sem armazenamento: mede normalmente */ }

    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    gtag('js', new Date());
    gtag('config', ANALYTICS);
    gtag('config', ADS);

    var script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + ANALYTICS;
    document.head.appendChild(script);

    // De qual botão veio o clique.
    var LOCAIS = [
        ['.whatsapp-btn', 'botao_flutuante'],
        ['.mobile-menu-overlay', 'menu_celular'],
        ['header', 'cabecalho'],
        ['.hero, .about-hero', 'topo_da_pagina'],
        ['.contact-card', 'cartao_de_contato'],
        ['.cta', 'chamada_final'],
        ['footer', 'rodape']
    ];
    function localDoBotao(link) {
        for (var i = 0; i < LOCAIS.length; i++) if (link.closest(LOCAIS[i][0])) return LOCAIS[i][1];
        return 'outro';
    }

    // "true" = escuta antes dos outros códigos da página, para nenhum clique se perder.
    document.addEventListener('click', function (evento) {
        var link = evento.target.closest && evento.target.closest('a[href]');
        if (!link) return;
        if (/^https:\/\/(api\.whatsapp\.com|wa\.me)\//.test(link.href)) {
            gtag('event', 'click_whatsapp', { send_to: ANALYTICS, local_do_botao: localDoBotao(link) });
            gtag('event', 'conversion', { send_to: CONVERSAO_WHATSAPP });
        } else if (link.protocol === 'mailto:') {
            gtag('event', 'click_email', { send_to: ANALYTICS, local_do_botao: localDoBotao(link) });
        }
    }, true);
})();
