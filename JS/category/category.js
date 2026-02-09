
const gridContainer = document.getElementById('products-grid');
const sortSelect = document.getElementById('sort-select');

// Função para renderizar os produtos
function renderProducts(products) {
    gridContainer.innerHTML = ''; // Limpa grid atual

    products.forEach(product => {
        const card = document.createElement('div');
        card.className = 'cat-card';
        
        card.innerHTML = `
            <div class="cat-img-wrapper">
                <img src="${product.image}" alt="${product.name}">
                
                <!-- Overlay de Hover -->
                <div class="hover-overlay">
                    <a href="SaleCake.html"><button class="btn-overlay btn-view" title="Ver Detalhes">
                        <i class="fas fa-eye"></i> </a>
                    </button>
                    <button class="btn-overlay btn-add-cart" title="Adicionar ao Carrinho">
                        <i class="fas fa-shopping-cart"></i>
                    </button>
                </div>
            </div>
            
            <div class="cat-info">
                <h3>${product.name}</h3>
                <span class="price">R$ ${product.price.toFixed(2).replace('.', ',')}</span>
                <span class="unit">/ un</span>
            </div>
        `;
        
        gridContainer.appendChild(card);
    });

    // Dispara animação de entrada
    setTimeout(() => {
        gridContainer.classList.add('visible');
    }, 100);
}

// Função de Ordenação
function sortProducts() {
    const criteria = sortSelect.value;
    let sortedData = [...productsData]; // Cria cópia para não alterar original permanentemente

    gridContainer.classList.remove('visible'); // Reseta animação

    switch(criteria) {
        case 'price-asc':
            sortedData.sort((a, b) => a.price - b.price);
            break;
        case 'price-desc':
            sortedData.sort((a, b) => b.price - a.price);
            break;
        case 'name-asc':
            sortedData.sort((a, b) => a.name.localeCompare(b.name));
            break;
        case 'name-desc':
            sortedData.sort((a, b) => b.name.localeCompare(a.name));
            break;
        default:
            // Relevância mantém a ordem original do array
            break;
    }

    // Pequeno delay para a animação de saída ocorrer (opcional, mas suave)
    setTimeout(() => {
        renderProducts(sortedData);
    }, 200);
}

// Inicialização
document.addEventListener('DOMContentLoaded', () => {
    renderProducts(productsData);
});