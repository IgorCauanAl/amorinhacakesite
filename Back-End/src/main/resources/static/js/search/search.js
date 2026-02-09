document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('searchInput');
    const searchDropdown = document.getElementById('searchDropdown');

    // Function to fetch and display search results
    async function fetchAndDisplayResults(query) {
        if (!query) {
            searchDropdown.innerHTML = '';
            searchDropdown.style.display = 'none';
            return;
        }

        try {
            // Endpoint that accepts a query parameter
            const response = await fetch(`/api/search?query=${encodeURIComponent(query)}`); 
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
            const products = await response.json();
            displayProducts(products);
        } catch (error) {
            console.error('Error fetching search results:', error);
            searchDropdown.innerHTML = '<p class="error-msg">Error searching for products.</p>';
            searchDropdown.style.display = 'block';
        }
    }

    // Function to display the products in the dropdown
    function displayProducts(products) {
        searchDropdown.innerHTML = ''; // Clear previous results

        if (products.length === 0) {
            searchDropdown.innerHTML = '<p class="empty-msg">Nenhum bolo encontrado.</p>';
        } else {
            const list = document.createElement('ul');
            products.forEach(product => {
                const listItem = document.createElement('li');
                listItem.innerHTML = `
                    <a href="/product/${product.id}">
                        <img src="/uploads/${product.photoPath}" alt="${product.name}" class="search-item-img">
                        <div class="search-item-info">
                            <span class="search-item-name">${product.name}</span>
                            <span class="search-item-price">R$ ${product.price.toFixed(2).replace('.', ',')}</span>
                        </div>
                    </a>
                `;
                list.appendChild(listItem);
            });
            searchDropdown.appendChild(list);
        }
        searchDropdown.style.display = 'block';
    }

    // Debounce input to avoid excessive API calls
    let debounceTimer;
    searchInput.addEventListener('input', () => {
        clearTimeout(debounceTimer);
        debounceTimer = setTimeout(() => {
            fetchAndDisplayResults(searchInput.value);
        }, 300); // 300ms delay
    });

    // Hide the dropdown if the user clicks outside of it
    document.addEventListener('click', (event) => {
        if (!searchInput.contains(event.target) && !searchDropdown.contains(event.target)) {
            searchDropdown.style.display = 'none';
        }
    });
});
