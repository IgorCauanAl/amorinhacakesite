// 1. GALERIA DE IMAGENS
function changeImage(element) {
    // Troca a imagem principal
    const mainImg = document.getElementById('current-img');
    mainImg.src = element.src.replace('w=150', 'w=600'); // Pega versão maior

    // Atualiza borda ativa
    const thumbnails = document.querySelectorAll('.thumb');
    thumbnails.forEach(thumb => thumb.classList.remove('active'));
    element.classList.add('active');
}

// 2. ATUALIZAÇÃO DE PREÇO (Tamanho)
const basePrice = 60.00;
const largeExtra = 25.00;

function updatePrice() {
    const sizeOptions = document.getElementsByName('size');
    let selectedSize;
    
    for(const option of sizeOptions) {
        if(option.checked) {
            selectedSize = option.value;
            break;
        }
    }

    const priceElement = document.getElementById('final-price');
    let currentPrice = basePrice;

    if(selectedSize === 'grande') {
        currentPrice += largeExtra;
    }

    priceElement.innerText = currentPrice.toFixed(2).replace('.', ',');
}

// 3. QUANTIDADE
function changeQty(amount) {
    const qtyInput = document.getElementById('qty');
    let currentQty = parseInt(qtyInput.value);
    
    currentQty += amount;
    
    if(currentQty < 1) currentQty = 1;
    
    qtyInput.value = currentQty;
}

// 4. ACCORDION (Dropdown Especificações)
const acc = document.getElementsByClassName("accordion");

for (let i = 0; i < acc.length; i++) {
    acc[i].addEventListener("click", function() {
        this.classList.toggle("active-accordion");
        
        // Alterna ícone
        const icon = this.querySelector('i');
        if(this.classList.contains('active-accordion')) {
            icon.classList.remove('fa-chevron-down');
            icon.classList.add('fa-chevron-up');
        } else {
            icon.classList.remove('fa-chevron-up');
            icon.classList.add('fa-chevron-down');
        }

        // Animação de abrir/fechar
        const panel = this.nextElementSibling;
        if (panel.style.maxHeight) {
            panel.style.maxHeight = null;
        } else {
            panel.style.maxHeight = panel.scrollHeight + "px";
        } 
    });
}

// 5. SISTEMA DE ESTRELAS
const stars = document.querySelectorAll('#star-rating i');
const ratingText = document.getElementById('rating-text');

stars.forEach(star => {
    // Hover: Pinta até a estrela atual
    star.addEventListener('mouseover', () => {
        const val = star.getAttribute('data-value');
        highlightStars(val);
    });

    // Click: Salva a nota (visual)
    star.addEventListener('click', () => {
        const val = star.getAttribute('data-value');
        highlightStars(val);
        // Adiciona classe 'selected' para manter a cor ao sair do mouse
        stars.forEach(s => {
            if(s.getAttribute('data-value') <= val) {
                s.classList.add('checked'); // classe do font-awesome solid
                s.classList.remove('far'); // remove outline
                s.classList.add('fas'); // add solid
            } else {
                s.classList.remove('checked');
                s.classList.remove('fas');
                s.classList.add('far');
            }
        });
        ratingText.innerText = `Você avaliou com ${val} estrelas!`;
    });
});

// Limpa ao tirar o mouse (se não tiver clicado)
document.getElementById('star-rating').addEventListener('mouseout', () => {
    // Lógica opcional: resetar se não houver clique fixo
    // Neste exemplo simples, mantemos o visual do hover/click
});

function highlightStars(value) {
    stars.forEach(s => {
        if(s.getAttribute('data-value') <= value) {
            s.classList.add('fas');
            s.classList.remove('far');
            s.style.color = 'gold';
        } else {
            // Se já foi clicado (tem classe checked), não limpa
            if(!s.classList.contains('checked')) {
                s.classList.remove('fas');
                s.classList.add('far');
                s.style.color = '#ccc';
            }
        }
    });
}