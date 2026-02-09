document.addEventListener('DOMContentLoaded', () => {
    // Recupera o pedido salvo no localStorage (salvo pelo checkout.js)
    const lastOrder = JSON.parse(localStorage.getItem('lastOrder'));
    const listContainer = document.getElementById('final-order-list');
    const totalElement = document.getElementById('final-total-value');

    if (!lastOrder || lastOrder.length === 0) {
        listContainer.innerHTML = '<p>Nenhum pedido recente encontrado.</p>';
        return;
    }

    // Renderiza a lista simples
    listContainer.innerHTML = lastOrder.map(item => `
        <div class="final-item">
            <span>1x ${item.title}</span>
            <span>R$ ${item.price.toFixed(2).replace('.', ',')}</span>
        </div>
    `).join('');

    // Calcula total
    const total = lastOrder.reduce((acc, item) => acc + item.price, 0);
    totalElement.innerText = `R$ ${total.toFixed(2).replace('.', ',')}`;

    // Opcional: Limpar o 'lastOrder' depois de sair da página para não mostrar de novo?
    // Vamos manter por enquanto para caso o usuário dê refresh.
});