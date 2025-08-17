(function () {
    const btn = document.querySelector('.menu-mobile');
    const nav = document.getElementById('menu-site');

    if (!btn || !nav) return;

    // Abre/fecha o menu
    btn.addEventListener('click', function () {
        const opened = btn.getAttribute('aria-expanded') === 'true';
        btn.setAttribute('aria-expanded', String(!opened));
        nav.classList.toggle('is-open', !opened);
    });

    // Fecha ao clicar em um link (bom para one-page)
    nav.querySelectorAll('a').forEach(a => {
        a.addEventListener('click', () => {
            btn.setAttribute('aria-expanded', 'false');
            nav.classList.remove('is-open');
        });
    });

    // Se voltar para desktop, garante menu fechado
    window.addEventListener('resize', () => {
        if (window.innerWidth >= 992) {
            btn.setAttribute('aria-expanded', 'false');
            nav.classList.remove('is-open');
        }
    });
})();
