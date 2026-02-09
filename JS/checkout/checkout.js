document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Carregar Itens do LocalStorage
    const cartData = JSON.parse(localStorage.getItem('miauCart')) || [];

    // --- PROTEÇÃO DE ACESSO ---
    if (cartData.length === 0) {
        alert("Seu carrinho está vazio! Escolha alguns bolos deliciosos antes de finalizar.");
        window.location.href = 'index.html';
        return; 
    }

    const listContainer = document.getElementById('checkout-items-list');
    const totalElement = document.getElementById('checkout-total-value');
    
    // Elementos do Modal
    const modal = document.getElementById('payment-modal');
    const stepQr = document.getElementById('step-qrcode');
    const stepProcessing = document.getElementById('step-processing');
    const stepSuccess = document.getElementById('step-success');
    const btnConfirm = document.getElementById('btn-confirm-order');

    // Função de Renderização
    function renderCheckout() {
        if(!listContainer) return;

        listContainer.innerHTML = cartData.map(item => `
            <div class="checkout-item">
                <div class="item-info">
                    <img src="${item.image}" alt="${item.title}">
                    <h4>${item.title}</h4>
                </div>
                <div class="item-price">
                    R$ ${item.price.toFixed(2).replace('.', ',')}
                </div>
            </div>
        `).join('');

        const total = cartData.reduce((acc, item) => acc + item.price, 0);
        totalElement.innerText = `R$ ${total.toFixed(2).replace('.', ',')}`;
    }

    // Inicializa a tela
    renderCheckout();

    // 2. Lógica do Botão Confirmar
    if(btnConfirm) {
        btnConfirm.addEventListener('click', () => {
            modal.classList.add('active');
            stepQr.classList.remove('hidden');
            stepProcessing.classList.add('hidden');
            stepSuccess.classList.add('hidden');

            setTimeout(() => {
                startProcessing();
            }, 5000);
        });
    }

    // 3. Etapa de Processamento (Spinner)
    function startProcessing() {
        stepQr.classList.add('hidden'); 
        stepProcessing.classList.remove('hidden'); 

        setTimeout(() => {
            finishOrder();
        }, 4000);
    }

    // 4. Etapa de Sucesso
    function finishOrder() {
        stepProcessing.classList.add('hidden');
        stepSuccess.classList.remove('hidden');
        localStorage.removeItem('miauCart');
    }

    // Funções Globais
    window.closeModal = function() {
        modal.classList.remove('active');
    };

    window.goHome = function() {
        window.location.href = 'index.html';
    };
});