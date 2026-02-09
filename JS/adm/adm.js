// Função para pré-visualizar a imagem selecionada
function previewImage(event) {
    const input = event.target;
    const preview = document.getElementById('image-preview');
    const placeholder = document.getElementById('upload-placeholder');

    if (input.files && input.files[0]) {
        const reader = new FileReader();

        reader.onload = function(e) {
            preview.src = e.target.result;
            preview.classList.remove('hidden');
            placeholder.style.opacity = '0'; // Esconde o texto/ícone
        }

        reader.readAsDataURL(input.files[0]);
    } else {
        preview.src = '';
        preview.classList.add('hidden');
        placeholder.style.opacity = '1';
    }
}

// Manipulação do envio do formulário
document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('add-product-form');

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        // Coleta dos dados (Simulação)
        const newProduct = {
            name: document.getElementById('cake-name').value,
            category: document.getElementById('cake-category').value,
            price: document.getElementById('cake-price').value,
            desc: document.getElementById('cake-desc').value,
            specs: {
                ingredients: document.getElementById('spec-ingredients').value,
                validity: document.getElementById('spec-validity').value,
                allergens: document.getElementById('spec-allergens').value,
                weight: document.getElementById('spec-weight').value
            },
            // Em um app real, a imagem seria enviada para um servidor.
            // Aqui estamos apenas simulando o sucesso.
            imageName: document.getElementById('cake-image').value.split('\\').pop() 
        };

        console.log("Novo Bolo Criado:", newProduct);

        // Feedback visual
        alert(`Bolo "${newProduct.name}" adicionado com sucesso! 🎂`);
        
        // Limpar formulário
        form.reset();
        document.getElementById('image-preview').classList.add('hidden');
        document.getElementById('upload-placeholder').style.opacity = '1';
    });
});