document.addEventListener('DOMContentLoaded', function() {
    const searchInput = document.getElementById('search-cake-input');
    const searchResultsContainer = document.getElementById('search-results');
    const tabContainer = document.querySelector('.tab-container');

    const sections = {
        main: {
            container: document.getElementById('main-page-cakes'),
            count: document.getElementById('main-page-cake-count'),
            warning: document.getElementById('main-page-limit-warning'),
            cakes: [],
            load: () => fetch('/admin/main-page/cakes').then(res => res.json()),
            add: (id) => fetch(`/admin/main-page/add/${id}`, { method: 'POST' }),
            remove: (id) => fetch(`/admin/main-page/remove/${id}`, { method: 'DELETE' }),
        },
        anniversary: {
            container: document.getElementById('anniversary-cakes'),
            count: document.getElementById('anniversary-cake-count'),
            warning: document.getElementById('anniversary-limit-warning'),
            cakes: [],
            load: () => fetch('/admin/anniversary-section/cakes').then(res => res.json()),
            add: (id) => fetch(`/admin/anniversary-section/add/${id}`, { method: 'POST' }),
            remove: (id) => fetch(`/admin/anniversary-section/remove/${id}`, { method: 'DELETE' }),
        },
        mini: {
            container: document.getElementById('mini-cakes'),
            count: document.getElementById('mini-cake-count'),
            warning: document.getElementById('mini-cake-limit-warning'),
            cakes: [],
            load: () => fetch('/admin/mini-cakes-section/cakes').then(res => res.json()),
            add: (id) => fetch(`/admin/mini-cakes-section/add/${id}`, { method: 'POST' }),
            remove: (id) => fetch(`/admin/mini-cakes-section/remove/${id}`, { method: 'DELETE' }),
        }
    };

    const showNotification = (message, type = 'success') => {
        const notification = document.createElement('div');
        notification.className = `notification ${type}-notification`;
        notification.innerHTML = `<p>${message}</p>`;
        document.querySelector('.admin-container').prepend(notification);
        setTimeout(() => {
            notification.style.opacity = '0';
            setTimeout(() => notification.remove(), 500);
        }, 3000);
    };

    const searchCakes = async (query) => {
        if (query.trim() === '') {
            searchResultsContainer.innerHTML = '';
            return;
        }
        try {
            const response = await fetch(`/api/search?query=${query}`);
            const cakes = await response.json();
            renderSearchResults(cakes);
        } catch (error) {
            console.error('Erro ao buscar bolos:', error);
        }
    };

    const renderSearchResults = (cakes) => {
        searchResultsContainer.innerHTML = '';
        cakes.forEach(cake => {
            const cakeElement = document.createElement('div');
            cakeElement.classList.add('search-result-item');
            cakeElement.innerHTML = `
                <img src="/uploads/${cake.photoPath}" alt="${cake.name}" class="search-result-image">
                <div class="search-result-info">
                    <span>${cake.name}</span>
                    <div class="search-result-actions">
                        <button class="btn-add-to-section" data-id="${cake.id}" data-section="main">Destaque</button>
                        <button class="btn-add-to-section" data-id="${cake.id}" data-section="anniversary">Aniversário</button>
                        <button class="btn-add-to-section" data-id="${cake.id}" data-section="mini">Mini</button>
                    </div>
                </div>
            `;
            searchResultsContainer.appendChild(cakeElement);
        });
    };

    const loadAllSections = async () => {
        for (const key in sections) {
            await loadSection(key);
        }
    };

    const loadSection = async (sectionKey) => {
        try {
            const section = sections[sectionKey];
            section.cakes = await section.load();
            renderSection(sectionKey);
            updateSectionCount(sectionKey);
        } catch (error) {
            console.error(`Erro ao carregar seção ${sectionKey}:`, error);
        }
    };

    const renderSection = (sectionKey, showAll = false) => {
        const section = sections[sectionKey];
        section.container.innerHTML = '';
        const cakesToRender = showAll ? section.cakes : section.cakes.slice(0, 2);

        cakesToRender.forEach(cake => {
            const cakeElement = document.createElement('div');
            cakeElement.classList.add('main-page-cake-item');
            cakeElement.innerHTML = `
                <img src="/uploads/${cake.photoPath}" alt="${cake.name}" class="main-page-cake-image">
                <span>${cake.name}</span>
                <button class="btn-remove-from-section" data-id="${cake.id}" data-section="${sectionKey}">Remover</button>
            `;
            section.container.appendChild(cakeElement);
        });

        if (section.cakes.length > 2) {
            if (showAll) {
                const seeLessButton = document.createElement('button');
                seeLessButton.textContent = 'Ver Menos';
                seeLessButton.classList.add('btn-see-less');
                seeLessButton.dataset.section = sectionKey;
                section.container.appendChild(seeLessButton);
            } else {
                const seeMoreButton = document.createElement('button');
                seeMoreButton.textContent = 'Ver Mais';
                seeMoreButton.classList.add('btn-see-more');
                seeMoreButton.dataset.section = sectionKey;
                section.container.appendChild(seeMoreButton);
            }
        }
    };

    const updateSectionCount = (sectionKey) => {
        const section = sections[sectionKey];
        const count = section.cakes.length;
        section.count.textContent = count;
        section.warning.style.display = count >= 8 ? 'block' : 'none';
    };

    const addCakeToSection = async (cakeId, sectionKey) => {
        const section = sections[sectionKey];
        
        const isAlreadyAdded = section.cakes.some(cake => cake.id == cakeId);
        if (isAlreadyAdded) {
            showNotification('Este bolo já foi adicionado a esta seção.', 'info');
            return;
        }

        if (section.cakes.length >= 8) {
            showNotification(`Limite de 8 bolos na seção de ${sectionKey} atingido.`, 'error');
            return;
        }
        try {
            const response = await section.add(cakeId);
            if (response.ok) {
                await loadSection(sectionKey);
                showNotification(`Bolo adicionado à seção de ${sectionKey} com sucesso!`);
            } else {
                const errorMessage = await response.text();
                showNotification(`Erro ao adicionar bolo: ${errorMessage}`, 'error');
            }
        } catch (error) {
            console.error(`Erro ao adicionar bolo à seção ${sectionKey}:`, error);
            showNotification('Ocorreu um erro de rede. Tente novamente.', 'error');
        }
    };

    const removeCakeFromSection = async (cakeId, sectionKey) => {
        const section = sections[sectionKey];
        try {
            const response = await section.remove(cakeId);
            if (response.ok) {
                await loadSection(sectionKey);
                showNotification('Bolo removido da seção com sucesso!');
            } else {
                showNotification('Erro ao remover bolo da seção.', 'error');
            }
        } catch (error) {
            console.error(`Erro ao remover bolo da seção ${sectionKey}:`, error);
            showNotification('Ocorreu um erro de rede. Tente novamente.', 'error');
        }
    };

    // Tab functionality
    tabContainer.addEventListener('click', (e) => {
        if (e.target.classList.contains('tab-link')) {
            const tabId = e.target.dataset.tab;

            document.querySelectorAll('.tab-link').forEach(link => link.classList.remove('active'));
            document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));

            e.target.classList.add('active');
            document.getElementById(tabId).classList.add('active');
        }
    });

    searchInput.addEventListener('input', () => searchCakes(searchInput.value));

    searchResultsContainer.addEventListener('click', (e) => {
        if (e.target.classList.contains('btn-add-to-section')) {
            const cakeId = e.target.dataset.id;
            const sectionKey = e.target.dataset.section;
            addCakeToSection(cakeId, sectionKey);
        }
    });

    tabContainer.addEventListener('click', (e) => {
        if (e.target.classList.contains('btn-remove-from-section')) {
            const cakeId = e.target.dataset.id;
            const sectionKey = e.target.dataset.section;
            removeCakeFromSection(cakeId, sectionKey);
        }
        if (e.target.classList.contains('btn-see-more')) {
            const sectionKey = e.target.dataset.section;
            renderSection(sectionKey, true);
        }
        if (e.target.classList.contains('btn-see-less')) {
            const sectionKey = e.target.dataset.section;
            renderSection(sectionKey, false);
        }
    });

    loadAllSections();
});
