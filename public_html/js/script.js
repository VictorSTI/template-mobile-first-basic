document.addEventListener('DOMContentLoaded', () => {
    showNav();
    navToggle();
    submenuToggle();
});

/** Exibir e ocultar o menu principal. */
function navToggle() {
    // mobile
    const navButton = document.getElementById('nav-button');
    const nav = document.getElementById('nav');
    const body = document.getElementById('body');

    navButton.addEventListener('click', () => {
        if (nav.classList.contains('show-nav')) {
            nav.classList.remove('show-nav');
            body.classList.remove('scroll-disable');
        } else {
            nav.classList.add('show-nav');
            body.classList.add('scroll-disable');
        }
    });

    // desktop
    const navButtonDesktop = document.getElementById('nav-button-desktop');
    navButtonDesktop.addEventListener('click', () => {
        if (nav.classList.contains('hide-nav')) {
            nav.classList.remove('hide-nav');
            body.classList.add('body-padding');
            sessionStorage.setItem('showNav', '1');
        } else {
            nav.classList.add('hide-nav');
            body.classList.remove('body-padding');
            sessionStorage.setItem('showNav', '0');
        }
    });
}

/** Verifica se deve exibir ou ocultar o nav no carregamento da página. */
function showNav() {
    const showNav = sessionStorage.getItem('showNav');
    const body = document.getElementById('body');

    if (showNav == null || showNav == '1') {
        sessionStorage.setItem('showNav', '1');
        nav.classList.remove('hide-nav');
        body.classList.add('body-padding');
    } else {
        sessionStorage.setItem('showNav', '0');
        nav.classList.add('hide-nav');
        body.classList.remove('body-padding');
    }
}

/** Expandir e retrair submenus no menu principal. */
function submenuToggle() {
    const dropDownMenus = document.querySelectorAll('.dropdown');
    dropDownMenus.forEach((menuItem) => {
        menuItem.addEventListener('click', () => {
            menuItem.classList.toggle('dropdown-active');
        });
    });
}

