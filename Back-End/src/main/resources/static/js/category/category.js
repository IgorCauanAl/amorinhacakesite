/**
 * category.js
 * Gerencia a interatividade da página de categorias (Ordenação, Animação e Menu Mobile)
 */

document.addEventListener('DOMContentLoaded', () => {
    initProductGridAnimation();
    initMobileMenu();
});

/* =========================================
   1. FUNÇÃO DE ORDENAÇÃO (Server-Side)
   ========================================= */
function sortProducts() {
    const sortSelect = document.getElementById('sort-select');
    const selectedSort = sortSelect.value;

    // Cria um objeto URL com o endereço atual da página
    const currentUrl = new URL(window.location.href);

    // Atualiza (ou adiciona) o parâmetro 'sort' na URL
    currentUrl.searchParams.set('sort', selectedSort);

    // IMPORTANTE: Reseta para a primeira página (0) sempre que mudar a ordenação.
    // Isso evita bugs onde o usuário está na pág 3, muda a ordem e o resultado só tem 1 pág.
    currentUrl.searchParams.set('page', 0);

    // Redireciona o navegador para a nova URL (Recarrega a página)
    window.location.href = currentUrl.toString();
}

/* =========================================
   2. ANIMAÇÃO DE ENTRADA (Fade-In)
   ========================================= */
function initProductGridAnimation() {
    const gridContainer = document.getElementById('products-grid');

    // Se o grid existir na página
    if (gridContainer) {
        // Remove a classe 'visible' inicialmente para garantir o estado inicial (caso o CSS não tenha feito)
        gridContainer.classList.remove('visible');

        // Adiciona um pequeno delay para que a transição CSS ocorra suavemente
        setTimeout(() => {
            gridContainer.classList.add('visible');
        }, 100);
    }
}

/* =========================================
   3. MENU MOBILE (Hambúrguer)
   ========================================= */
function initMobileMenu() {
    const hamburgerButton = document.getElementById('hamburger-button');
    const condensedNav = document.querySelector('.condensed-nav');

    // Verifica se os elementos existem antes de adicionar o evento
    if (hamburgerButton && condensedNav) {
        hamburgerButton.addEventListener('click', () => {
            condensedNav.classList.toggle('open');

            // Opcional: Alternar ícone do menu (ex: de barras para X)
            const icon = hamburgerButton.querySelector('i');
            if (icon) {
                if (condensedNav.classList.contains('open')) {
                    icon.classList.remove('fa-bars');
                    icon.classList.add('fa-times');
                } else {
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                }
            }
        });
    }
}