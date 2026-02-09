let lastScrollTop = 0;
        const navbar = document.getElementById("categoryNav");

        window.addEventListener("scroll", function() {
            let scrollTop = window.pageYOffset || document.documentElement.scrollTop;
            if (scrollTop > lastScrollTop && scrollTop > 100) {
                navbar.classList.add("hidden-nav");
            } else {
                navbar.classList.remove("hidden-nav");
            }
            lastScrollTop = scrollTop;
        });

        // -----------------------------------------------------
        // 2. FUNCIONALIDADE: CARROSSEL (Banner Principal)
        // -----------------------------------------------------
        let slideIndex = 1;
        let slideTimer;

        showSlides(slideIndex);
        startAutoSlide();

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
                showSlides(slideIndex += 1);
            }, 5000);
        }

        function resetAutoSlide() {
            clearInterval(slideTimer);
            startAutoSlide();
        }

        // -----------------------------------------------------
        // 3. FUNCIONALIDADE: BOTÕES DE COMPRA E CARRINHO
        // -----------------------------------------------------
        const buyButtons = document.querySelectorAll('.add-btn, .btn-buy');
        const cartBadge = document.querySelector('.badge');

        buyButtons.forEach(button => {
            button.addEventListener('click', function() {
                let originalText = this.innerText;
                let originalBg = this.style.backgroundColor;
                let originalColor = this.style.color;
                
                this.innerText = "Adicionado!";
                this.style.backgroundColor = "#2ecc71";
                this.style.color = "#fff";
                this.style.borderColor = "#2ecc71";
                
                let currentCount = parseInt(cartBadge.innerText);
                cartBadge.innerText = currentCount + 1;
                
                cartBadge.style.transform = "scale(1.2)";
                setTimeout(() => cartBadge.style.transform = "scale(1)", 200);

                setTimeout(() => {
                    this.innerText = originalText;
                    this.style.backgroundColor = originalBg;
                    this.style.color = originalColor;
                    this.style.borderColor = "";
                }, 1500);
            });
        });

        // -----------------------------------------------------
// 4. FUNCIONALIDADE: BUSCA COM DROPDOWN COMPACTO
// -----------------------------------------------------
const searchInput = document.getElementById('searchInput');
const searchDropdown = document.getElementById('searchDropdown');
// Pega todos os cards de produto da página para usar como "banco de dados"
const allOriginalCards = document.querySelectorAll('.product-card');

// Função para mostrar o dropdown
function openSearch() {
    searchDropdown.style.display = 'block';
}

// Função para esconder o dropdown
function closeSearch() {
    searchDropdown.style.display = 'none';
}

// Lógica para fechar se clicar fora
document.addEventListener('click', function(e) {
    // Se o clique NÃO foi no input E NÃO foi no dropdown, fecha.
    if (!searchInput.contains(e.target) && !searchDropdown.contains(e.target)) {
        closeSearch();
    }
});

// Evento que dispara toda vez que o usuário digita algo
searchInput.addEventListener('input', function() {
    const searchTerm = this.value.toLowerCase().trim();

    // Se o campo estiver vazio, fecha o dropdown
    if (searchTerm.length === 0) {
        closeSearch();
        return;
    }

    openSearch();
    searchDropdown.innerHTML = ''; // Limpa resultados antigos

    let foundCount = 0;

    // Percorre todos os cards da loja
    allOriginalCards.forEach(card => {
        // Extrai dados do card original
        const title = card.querySelector('h3').innerText;
        const price = card.querySelector('.price').innerText;
        const imgSrc = card.querySelector('img').src;

        // Verifica se o título contém o que foi digitado
        if (title.toLowerCase().includes(searchTerm)) {
            foundCount++;
            
            // Cria o elemento visual do item da lista
            const itemDiv = document.createElement('div');
            itemDiv.className = 'search-item';
            itemDiv.innerHTML = `
                <img src="${imgSrc}" alt="${title}">
                <div class="search-item-info">
                    <h4>${title}</h4>
                    <span>${price}</span>
                </div>
            `;
            
            // Adiciona evento de clique: rola até o produto original
            itemDiv.addEventListener('click', () => {
                // Scroll suave até o elemento
                card.scrollIntoView({ behavior: 'smooth', block: 'center' });
                
                // Pequena animação para destacar o produto encontrado
                card.style.transform = 'scale(1.05)';
                setTimeout(() => card.style.transform = 'translateY(-8px)', 1000); 
                
                closeSearch(); // Fecha o dropdown após clicar
            });

            // Adiciona o item criado ao dropdown
            searchDropdown.appendChild(itemDiv);
        }
    });

    // Se não achou nada, mostra mensagem
    if (foundCount === 0) {
        searchDropdown.innerHTML = '<div class="no-results">Poxa, nenhum bolo encontrado... 😿</div>';
    }
});

// Fecha ao apertar a tecla ESC
document.addEventListener('keydown', function(e) {
    if (e.key === "Escape") {
        closeSearch();
    }
});