let globalCartItemCount = 0;

/**
 * Adds a product to the cart via API
 */
async function addToCart(cakeId, quantity, button) {
    try {
        const response = await fetch(`/api/cart/add/${cakeId}?quantidade=${quantity}`, {
            method: 'POST',
            headers: { 'Accept': 'application/json' }
        });
        const result = await response.json();

        if (response.ok) {
            showNotification(result.message, 'success');
            await updateCartDropdown();
        } else if (response.status === 401) {
            showNotification(result.message || 'Você precisa estar logado!', 'error');
        } else {
            showNotification(result.message || 'Erro ao adicionar produto.', 'error');
        }
    } catch (error) {
        console.error('Network error:', error);
        showNotification('Erro de conexão.', 'error');
    } finally {
        if (button) {
            button.disabled = false;
            // Checks ID or Class to determine text restoration
            if (button.id === 'btn-buy-now') {
                button.textContent = 'Comprar';
            } else {
                button.textContent = 'Adicionar ao Carrinho';
            }
        }
    }
}

/**
 * Removes a specific item from the cart
 */
async function removeFromCart(itemId, button) {
    try {
        const response = await fetch(`/api/cart/remove/${itemId}`, {
            method: 'POST',
            headers: { 'Accept': 'application/json' }
        });
        const result = await response.json();

        if (response.ok) {
            showNotification(result.message, 'success');
            await updateCartDropdown();
        } else {
            showNotification(result.message || 'Erro ao remover item.', 'error');
            if (button) {
                button.disabled = false;
                button.innerHTML = '<i class="fas fa-trash"></i>'; // Icon restoration
            }
        }
    } catch (error) {
        console.error('Network error:', error);
        showNotification('Erro de conexão.', 'error');
        if (button) {
            button.disabled = false;
            button.innerHTML = '<i class="fas fa-trash"></i>';
        }
    }
}

/**
 * Updates the Cart Dropdown UI (Items, Total, Badge)
 */
async function updateCartDropdown() {
    const itemsContainer = document.getElementById('cartItemsContainer');
    const totalEl = document.getElementById('cartTotal');
    const badgeEl = document.querySelector('#cartIcon .badge');
    const checkoutLink = document.querySelector('.btn-checkout-link');

    try {
        const response = await fetch('/api/cart/items');

        if (response.status === 401) {
            resetCartVisuals();
            return;
        }
        if (!response.ok) { throw new Error('Failed to fetch items'); }

        const items = await response.json();

        // Clear current list
        itemsContainer.innerHTML = '';

        if (items.length === 0) {
            itemsContainer.innerHTML = '<p class="empty-msg">Seu carrinho está vazio 😿</p>';
            if(checkoutLink) checkoutLink.style.pointerEvents = 'none'; // Disable link
        } else {
            if(checkoutLink) checkoutLink.style.pointerEvents = 'auto'; // Enable link
        }

        let totalItemsCount = 0;
        let totalPrice = 0;

        items.forEach(item => {
            // Create HTML structure for each item
            const itemHtml = `
                <div class="cart-item" style="display: flex; align-items: center; justify-content: space-between; padding: 10px 0; border-bottom: 1px solid #eee;">
                    <div style="display: flex; align-items: center; gap: 10px;">
                        <img src="/uploads/${item.photoPath}" alt="${item.name}" style="width: 50px; height: 50px; object-fit: cover; border-radius: 4px;"/>
                        <div>
                            <p style="margin: 0; font-weight: 500; font-size: 0.9rem;color:white">${item.name}</p>
                            <small style="color: white;">${item.quantity} x R$ ${item.price.toFixed(2)}</small>
                        </div>
                    </div>
                    <button class="cart-remove-btn" data-item-id="${item.id}" title="Remover" style="background: none; border: none; color: #ff4d4d; cursor: pointer;">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            `;
            itemsContainer.innerHTML += itemHtml;
            totalItemsCount += item.quantity;
            totalPrice += item.price * item.quantity;
        });

        globalCartItemCount = totalItemsCount;

        // Update UI elements
        if (badgeEl) badgeEl.textContent = totalItemsCount;
        if (totalEl) totalEl.textContent = `R$ ${totalPrice.toFixed(2)}`;

    } catch (error) {
        console.error('Error updating cart:', error);
        resetCartVisuals();
    }
}

/**
 * Resets the cart UI to empty state
 */
function resetCartVisuals() {
    const itemsContainer = document.getElementById('cartItemsContainer');
    const totalEl = document.getElementById('cartTotal');
    const badgeEl = document.querySelector('#cartIcon .badge');

    itemsContainer.innerHTML = '<p class="empty-msg">Seu carrinho está vazio 😿</p>';
    if (badgeEl) badgeEl.textContent = '0';
    if (totalEl) totalEl.textContent = 'R$ 0,00';

    globalCartItemCount = 0;
}

/**
 * Shows a toast notification
 */
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `cart-notification ${type}`; // Ensure you have CSS for this class
    notification.textContent = message;

    // Basic inline styles for the notification if you don't have CSS set up
    Object.assign(notification.style, {
        position: 'fixed', bottom: '20px', right: '20px',
        padding: '15px 25px', borderRadius: '5px', color: '#fff',
        zIndex: '9999', transition: 'opacity 0.3s ease',
        backgroundColor: type === 'success' ? '#2ecc71' : '#e74c3c'
    });

    document.body.appendChild(notification);

    // Animation logic
    setTimeout(() => notification.style.opacity = '1', 10);
    setTimeout(() => {
        notification.style.opacity = '0';
        setTimeout(() => {
            if (document.body.contains(notification)) {
                document.body.removeChild(notification);
            }
        }, 500);
    }, 3000);
}

// --- Event Listeners ---

document.addEventListener('DOMContentLoaded', () => {

    // 1. Toggle Cart Dropdown
    const cartIcon = document.getElementById('cartIcon');
    const cartDropdown = document.getElementById('cartDropdown');

    if (cartIcon && cartDropdown) {
        cartIcon.addEventListener('click', (event) => {
            event.preventDefault(); // Prevent link navigation
            event.stopPropagation();
            // Toggle a class "active" or "show" defined in your CSS
            cartDropdown.classList.toggle('active');
        });
    }

    // 2. Close Cart when clicking outside
    document.addEventListener('click', (event) => {
        if (cartDropdown && cartDropdown.classList.contains('active')) {
            const isClickInsideCart = cartDropdown.contains(event.target);
            const isClickOnIcon = cartIcon.contains(event.target);

            if (!isClickInsideCart && !isClickOnIcon) {
                cartDropdown.classList.remove('active');
            }
        }
    });

    // 3. Global Listener for Dynamic Elements (Add & Remove Buttons)
    // 3. Global Listener for Dynamic Elements (Add & Remove Buttons)
    document.body.addEventListener('click', async function(event) {

        // Procura o botão de adicionar (pode ser o do overlay ou o principal)
        const addBtn = event.target.closest('.btn-add-cart, .btn-add-cart-main');

        if (addBtn) {
            event.preventDefault();

            // Busca o ID que está no "product-card" pai
            const card = addBtn.closest('.product-card');
            const cakeId = card ? card.dataset.cakeId : null;

            if (cakeId) {
                addBtn.disabled = true;
                const originalContent = addBtn.innerHTML;

                // Feedback visual
                if (addBtn.classList.contains('btn-add-cart-main')) {
                    addBtn.textContent = 'Adicionando...';
                } else {
                    addBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';
                }

                await addToCart(cakeId, 1, addBtn);

                // Restauração do botão (caso precise de ajuste manual além do finally)
                setTimeout(() => {
                    addBtn.disabled = false;
                    addBtn.innerHTML = originalContent;
                }, 500);
            }
        }

        // Remover Item (Já está correto no seu código, mas reforçado aqui)
        const removeBtn = event.target.closest('.cart-remove-btn');
        if (removeBtn) {
            event.preventDefault();
            const itemId = removeBtn.dataset.itemId;
            removeBtn.disabled = true;
            await removeFromCart(itemId, removeBtn);
        }
    });

    // 4. Checkout Validation
    const checkoutLink = document.getElementById('checkoutLink');
    if (checkoutLink) {
        checkoutLink.addEventListener('click', (event) => {
            if (globalCartItemCount === 0) {
                event.preventDefault(); // Stop navigation
                const notification = document.getElementById('cart-notification');
                if (notification) {
                    notification.style.display = 'block';
                    setTimeout(() => {
                        notification.style.display = 'none';
                    }, 3000);
                }
            }
        });
    }

    // 5. Initial Load
    updateCartDropdown();
});