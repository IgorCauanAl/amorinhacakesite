// -----------------------------------------------------
// 1. FUNCIONALIDADE: EFEITOS DE SCROLL (MENU E SUBMENU)
// -----------------------------------------------------
window.addEventListener("scroll", function() {
    const header = document.querySelector('.main-header');
    const navbar = document.querySelector(".category-nav");
    let scrollTop = window.pageYOffset || document.documentElement.scrollTop;

    // Efeito de fundo no header principal
    if (scrollTop > 50) {
        header.classList.add('scrolled');
        // Adiciona classe ao submenu para controle via CSS
        if (navbar) navbar.classList.add('scrolled-nav');
    } else {
        header.classList.remove('scrolled');
        if (navbar) navbar.classList.remove('scrolled-nav');
    }
});


// -----------------------------------------------------
// 2. FUNCIONALIDADE: CARROSSEL (Banner Principal)
// -----------------------------------------------------
let slideIndex = 1;
let slideTimer;

// Verifica se existem slides antes de iniciar
if (document.getElementsByClassName("slide").length > 0) {
    showSlides(slideIndex);
    startAutoSlide();
}

function moveSlide(n) {
    showSlides(slideIndex += n);
    resetAutoSlide();
}

function currentSlide(n) {
    showSlides(slideIndex = n);
    resetAutoSlide();
}

function showSlides(n) {
    let i;
    let slides = document.getElementsByClassName("slide");
    let dots = document.getElementsByClassName("dot");
    
    if (slides.length === 0) return;

    if (n > slides.length) {slideIndex = 1}
    if (n < 1) {slideIndex = slides.length}
    
    for (i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
        slides[i].classList.remove("active");
    }
    
    for (i = 0; i < dots.length; i++) {
        dots[i].classList.remove("active-dot");
    }
    
    slides[slideIndex-1].style.display = "block";
    
    setTimeout(() => {
        slides[slideIndex-1].classList.add("active");
    }, 10);
    
    if(dots.length > 0) {
        dots[slideIndex-1].classList.add("active-dot");
    }
}

function startAutoSlide() {
    slideTimer = setInterval(function() {
        moveSlide(1);
    }, 5000);
}

function resetAutoSlide() {
    clearInterval(slideTimer);
    startAutoSlide();
}

// -----------------------------------------------------
// 3. FUNCIONALIDADE: BOTÕES DE COMPRA E CARRINHO
// -----------------------------------------------------
const buyButtons = document.querySelectorAll('.add-btn, .btn-buy, .btn-add-cart-main');
const cartBadge = document.querySelector('.badge');

buyButtons.forEach(button => {
    button.addEventListener('click', function(e) {
        e.preventDefault(); // Previne navegação se for link
        let originalText = this.innerText;
        
        this.innerText = "Adicionado!";
        this.style.backgroundColor = "#2ecc71";
        
        if(cartBadge) {
            let currentCount = parseInt(cartBadge.innerText);
            cartBadge.innerText = currentCount + 1;
            
            cartBadge.style.transform = "scale(1.3)";
            setTimeout(() => cartBadge.style.transform = "scale(1)", 200);
        }

        setTimeout(() => {
            this.innerText = originalText;
            this.style.backgroundColor = "";
        }, 1500);
    });
});

// -----------------------------------------------------
// 4. FUNCIONALIDADE: BUSCA COM DROPDOWN
// -----------------------------------------------------
const searchInput = document.getElementById('searchInput');
const searchDropdown = document.getElementById('searchDropdown');
const allOriginalCards = document.querySelectorAll('.product-card');

if (searchInput && searchDropdown) {
    function openSearch() {
        searchDropdown.style.display = 'block';
    }

    function closeSearch() {
        searchDropdown.style.display = 'none';
    }

    document.addEventListener('click', function(e) {
        if (!searchInput.contains(e.target) && !searchDropdown.contains(e.target)) {
            closeSearch();
        }
    });

    searchInput.addEventListener('input', function() {
        const searchTerm = this.value.toLowerCase().trim();

        if (searchTerm.length === 0) {
            closeSearch();
            return;
        }

        openSearch();
        searchDropdown.innerHTML = ''; 

        let foundCount = 0;

        allOriginalCards.forEach(card => {
            const titleElement = card.querySelector('h3');
            const priceElement = card.querySelector('.price');
            const imgElement = card.querySelector('img');

            if (titleElement && priceElement && imgElement) {
                const title = titleElement.innerText;
                const price = priceElement.innerText;
                const imgSrc = imgElement.src;

                if (title.toLowerCase().includes(searchTerm)) {
                    foundCount++;
                    
                    const itemDiv = document.createElement('div');
                    itemDiv.className = 'search-item';
                    itemDiv.innerHTML = `
                        <img src="${imgSrc}" alt="${title}" class="search-item-img">
                        <div class="search-item-info">
                            <span class="search-item-name">${title}</span>
                            <span class="search-item-price">${price}</span>
                        </div>
                    `;
                    
                    itemDiv.addEventListener('click', () => {
                        card.scrollIntoView({ behavior: 'smooth', block: 'center' });
                        
                        card.style.transition = 'transform 0.3s ease-in-out';
                        card.style.transform = 'scale(1.05)';
                        setTimeout(() => card.style.transform = '', 1000); 
                        
                        closeSearch();
                    });

                    searchDropdown.appendChild(itemDiv);
                }
            }
        });

        if (foundCount === 0) {
            searchDropdown.innerHTML = '<div class="empty-msg">Nenhum bolo encontrado... 😿</div>';
        }
    });

    document.addEventListener('keydown', function(e) {
        if (e.key === "Escape") {
            closeSearch();
        }
    });
}
