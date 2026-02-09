document.addEventListener('DOMContentLoaded', () => {
    // Estado do Carrinho
    let cart = [];
    
    // Elementos do DOM
    const cartDropdown = document.getElementById('cartItemsContainer');
    const cartTotalEl = document.getElementById('cartTotal');
    const badgeEl = document.querySelector('.badge');
    const clearBtn = document.getElementById('clearCart');
    const addButtons = document.querySelectorAll('.add-btn, .btn-buy');
    const checkoutBtn = document.querySelector('.btn-checkout'); 

    // Inicializa Badge e carrega carrinho salvo se houver (opcional, mas bom pra persistência)
    // Para simplificar, começamos vazio, mas a lógica de salvar ao sair está abaixo.
    updateBadge();

    // Adiciona evento a todos os botões de compra
    addButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const originalText = btn.innerText;
            btn.innerText = "Adicionado!";
            btn.style.backgroundColor = "#2ecc71";
            btn.style.color = "#fff";
            btn.style.borderColor = "#2ecc71";
            setTimeout(() => {
                btn.innerText = originalText;
                btn.style.backgroundColor = "";
                btn.style.color = "";
                btn.style.borderColor = "";
            }, 1500);

            addToCart(btn);
        });
    });

    function addToCart(btnElement) {
        const card = btnElement.closest('.product-card') || btnElement.closest('.cake-promo');
        
        if (!card) return;

        let title, priceRaw, imageSrc;

        if (card.classList.contains('product-card')) {
            title = card.querySelector('h3').innerText;
            priceRaw = card.querySelector('.price').innerText;
            imageSrc = card.querySelector('img').src;
        } else {
            title = card.querySelector('h2').innerText;
            priceRaw = "R$ 80,00"; 
            imageSrc = card.querySelector('img').src;
        }

        const price = parseFloat(priceRaw.replace('R$', '').replace(',', '.').trim());

        const product = {
            id: Date.now(),
            title: title,
            price: price,
            image: imageSrc
        };

        cart.push(product);
        renderCart();
        animateBadge();
    }

    function renderCart() {
        updateBadge();

        const total = cart.reduce((acc, item) => acc + item.price, 0);
        if (cartTotalEl) cartTotalEl.innerText = `R$ ${total.toFixed(2).replace('.', ',')}`;

        if (cart.length === 0) {
            if (cartDropdown) cartDropdown.innerHTML = '<p class="empty-msg">Seu carrinho está vazio 😿</p>';
            return;
        }

        if (cartDropdown) {
            cartDropdown.innerHTML = cart.map(item => `
                <div class="cart-item">
                    <img src="${item.image}" alt="${item.title}">
                    <div class="item-details">
                        <h4>${item.title}</h4>
                        <p>R$ ${item.price.toFixed(2).replace('.', ',')}</p>
                    </div>
                    <i class="fas fa-trash-alt remove-item" onclick="removeItem(${item.id})"></i>
                </div>
            `).join('');
        }

        // Reatribuir eventos de remover
        const removeIcons = document.querySelectorAll('.remove-item');
        removeIcons.forEach((icon, index) => {
            icon.addEventListener('click', () => {
                cart.splice(index, 1);
                renderCart();
            });
        });
    }

    function updateBadge() {
        if(badgeEl) badgeEl.innerText = cart.length;
    }

    function animateBadge() {
        if(badgeEl) {
            badgeEl.style.transform = "scale(1.3)";
            setTimeout(() => badgeEl.style.transform = "scale(1)", 200);
        }
    }

    if(clearBtn) {
        clearBtn.addEventListener('click', () => {
            cart = [];
            renderCart();
        });
    }

    // --- LÓGICA DE CHECKOUT ATUALIZADA ---
    if(checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            if (cart.length === 0) {
                showToast("Seu carrinho está vazio! Adicione um bolo delicioso antes. 🍰", "error");
            } else {
                // 1. Salva o carrinho no LocalStorage para usar na outra página
                localStorage.setItem('miauCart', JSON.stringify(cart));
                
                // 2. Redireciona
                window.location.href = 'checkout.html';
            }
        });
    }

    function showToast(message, type = 'success') {
        const toast = document.createElement('div');
        toast.className = `toast-message ${type}`;
        toast.innerText = message;
        document.body.appendChild(toast);
        setTimeout(() => {
            toast.classList.add('hide');
            setTimeout(() => toast.remove(), 500);
        }, 3000);
    }
});