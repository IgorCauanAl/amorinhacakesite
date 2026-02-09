
document.addEventListener('DOMContentLoaded', () => {
    const confirmOrderBtn = document.getElementById('btn-confirm-order');
    const paymentModal = document.getElementById('paymentModal');
    const closeModalBtn = document.querySelector('.close-modal-btn');
    const copyPixKeyBtn = document.getElementById('copyPixKeyBtn');
    const pixKeyInput = document.getElementById('pixKeyInput');
    const desktopNotice = document.querySelector('.desktop-notice');
    const finishCashBtn = document.getElementById('btn-finish-cash');

    // Mostra o modal de pagamento ao confirmar o pedido
    if (confirmOrderBtn) {
        confirmOrderBtn.addEventListener('click', () => {
            if (paymentModal) {
                paymentModal.style.display = 'flex';
            }
        });
    }

    // Fecha o modal
    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', () => {
            if (paymentModal) {
                paymentModal.style.display = 'none';
            }
        });
    }

    // Fecha o modal ao clicar fora dele
    if (paymentModal) {
        paymentModal.addEventListener('click', (event) => {
            if (event.target === paymentModal) {
                paymentModal.style.display = 'none';
            }
        });
    }

    // Lógica para copiar a chave PIX
    if (copyPixKeyBtn && pixKeyInput) {
        copyPixKeyBtn.addEventListener('click', () => {
            pixKeyInput.select();
            pixKeyInput.setSelectionRange(0, 99999); // Para mobile

            try {
                navigator.clipboard.writeText(pixKeyInput.value);
                
                // Feedback visual
                const originalIcon = copyPixKeyBtn.innerHTML;
                copyPixKeyBtn.innerHTML = '<i class="fas fa-check"></i>';
                setTimeout(() => {
                    copyPixKeyBtn.innerHTML = originalIcon;
                }, 2000);

            } catch (err) {
                console.error('Erro ao copiar a chave PIX: ', err);
                alert('Não foi possível copiar a chave. Tente manualmente.');
            }
        });
    }

    // Lógica para o botão de pagamento presencial
    if (finishCashBtn) {
        finishCashBtn.addEventListener('click', () => {
            fetch('/order/create', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    // Include CSRF token if needed
                }
            })
            .then(response => {
                if (response.ok) {
                    window.location.href = '/end';
                } else {
                    alert('Erro ao finalizar o pedido. Tente novamente.');
                }
            })
            .catch(error => {
                console.error('Erro:', error);
                alert('Erro ao finalizar o pedido. Tente novamente.');
            });
        });
    }

    // Verifica se o usuário está em um desktop para mostrar o aviso
    function isDesktop() {
        return !/Mobi|Android/i.test(navigator.userAgent);
    }

    if (desktopNotice && isDesktop()) {
        desktopNotice.style.display = 'flex';
    }
});
