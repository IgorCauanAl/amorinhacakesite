document.addEventListener('DOMContentLoaded', () => {
    const cakeId = document.querySelector('.product-page').dataset.cakeId;
    const reviewsContainer = document.getElementById('reviews-container');
    const submitButton = document.getElementById('btn-submit-review');
    const starsContainer = document.getElementById('star-rating');
    const commentInput = document.getElementById('review-comment');
    const loggedInUserId = document.body.dataset.userId;
    let selectedRating = 0;

    // Modal de exclusão
    const deleteModal = document.getElementById('delete-confirm-modal');
    const btnConfirmDelete = document.getElementById('btn-confirm-delete');
    const btnCancelDelete = document.getElementById('btn-cancel-delete');
    let reviewToDeleteId = null;

    const getCsrfToken = () => {
        const token = document.querySelector('meta[name="_csrf"]');
        const header = document.querySelector('meta[name="_csrf_header"]');
        if (token && header) {
            return { token: token.getAttribute('content'), headerName: header.getAttribute('content') };
        }
        return null;
    };

    const loadReviews = async () => {
        try {
            const response = await fetch(`/api/reviews/${cakeId}`);
            if (!response.ok) throw new Error('Erro ao carregar avaliações');
            const reviews = await response.json();
            renderReviews(reviews);
        } catch (error) {
            console.error(error);
            reviewsContainer.innerHTML = '<p>Não foi possível carregar as avaliações.</p>';
        }
    };

    const renderReviews = (reviews) => {
        reviewsContainer.innerHTML = '';
        
        const userReview = reviews.find(r => r.userId == loggedInUserId);
        const ratingBox = document.querySelector('.rating-box');
        const existingMsg = document.getElementById('already-reviewed-msg');

        if (userReview) {
            if (ratingBox) ratingBox.style.display = 'none';
            
            if (!existingMsg) {
                const msg = document.createElement('div');
                msg.id = 'already-reviewed-msg';
                msg.className = 'login-prompt';
                msg.innerHTML = '<p>Você já avaliou este bolo. <br> Edite sua avaliação abaixo se desejar alterar.</p>';
                if (ratingBox) ratingBox.parentNode.insertBefore(msg, ratingBox);
            } else {
                existingMsg.style.display = 'block';
            }
        } else {
            if (ratingBox) ratingBox.style.display = 'block';
            if (existingMsg) existingMsg.style.display = 'none';
        }

        if (reviews.length === 0) {
            reviewsContainer.innerHTML = '<p>Ainda não há avaliações para este bolo. Seja o primeiro!</p>';
            return;
        }

        reviews.forEach(review => {
            const reviewElement = document.createElement('div');
            reviewElement.classList.add('review-item');
            reviewElement.dataset.reviewId = review.id;
            reviewElement.dataset.rating = review.rating;

            let actions = '';
            if (loggedInUserId && review.userId == loggedInUserId) {
                actions = `
                    <button class="btn-edit-review">Editar</button>
                    <button class="btn-delete-review">Excluir</button>
                `;
            }

            reviewElement.innerHTML = `
                <div class="review-header">
                    <strong class="review-user">${review.userName}</strong>
                    <span class="review-date">${new Date(review.createdAt).toLocaleDateString()}</span>
                </div>
                <div class="review-rating">${'★'.repeat(review.rating)}${'☆'.repeat(5 - review.rating)}</div>
                <p class="review-comment">${review.comment}</p>
                <div class="review-actions">${actions}</div>
            `;
            reviewsContainer.appendChild(reviewElement);
        });

        document.querySelectorAll('.btn-edit-review').forEach(btn => btn.addEventListener('click', handleEdit));
        document.querySelectorAll('.btn-delete-review').forEach(btn => btn.addEventListener('click', openDeleteModal));
    };

    const openDeleteModal = (e) => {
        const reviewItem = e.target.closest('.review-item');
        reviewToDeleteId = reviewItem.dataset.reviewId;
        deleteModal.classList.add('show');
    };

    const closeDeleteModal = () => {
        deleteModal.classList.remove('show');
        reviewToDeleteId = null;
    };

    const handleEdit = (e) => {
        const reviewItem = e.target.closest('.review-item');
        const commentElement = reviewItem.querySelector('.review-comment');
        const currentComment = commentElement.textContent;
        const currentRating = reviewItem.dataset.rating;

        const ratingBox = document.querySelector('.rating-box');
        const msg = document.getElementById('already-reviewed-msg');
        
        if (ratingBox) ratingBox.style.display = 'block';
        if (msg) msg.style.display = 'none';

        commentInput.value = currentComment;
        selectedRating = parseInt(currentRating);
        highlightStars(selectedRating);
        document.getElementById('rating-text').textContent = `Sua avaliação: ${selectedRating} estrelas`;

        ratingBox.scrollIntoView({ behavior: 'smooth' });
    };

    const confirmDelete = async () => {
        if (!reviewToDeleteId) return;

        const csrf = getCsrfToken();
        const headers = {};
        if (csrf) {
            headers[csrf.headerName] = csrf.token;
        }

        try {
            const response = await fetch(`/api/reviews/${reviewToDeleteId}`, {
                method: 'DELETE',
                headers: headers
            });

            if (response.ok) {
                commentInput.value = '';
                selectedRating = 0;
                highlightStars(0);
                document.getElementById('rating-text').textContent = 'Toque nas estrelas para avaliar';
                loadReviews();
            } else {
                alert('Não foi possível excluir a avaliação.');
            }
        } catch (error) {
            console.error('Erro:', error);
        } finally {
            closeDeleteModal();
        }
    };

    // Event Listeners do Modal
    btnConfirmDelete.addEventListener('click', confirmDelete);
    btnCancelDelete.addEventListener('click', closeDeleteModal);
    deleteModal.addEventListener('click', (e) => {
        if (e.target === deleteModal) {
            closeDeleteModal();
        }
    });


    if (starsContainer) {
        const stars = starsContainer.querySelectorAll('.fa-star');
        stars.forEach(star => {
            star.addEventListener('mouseover', () => highlightStars(star.dataset.value));
            star.addEventListener('mouseout', () => highlightStars(selectedRating));
            star.addEventListener('click', () => {
                selectedRating = star.dataset.value;
                document.getElementById('rating-text').textContent = `Sua avaliação: ${selectedRating} estrelas`;
            });
        });
    }

    const highlightStars = (rating) => {
        const stars = starsContainer.querySelectorAll('.fa-star');
        stars.forEach(star => {
            star.classList.toggle('checked', star.dataset.value <= rating);
        });
    };

    if (submitButton) {
        submitButton.addEventListener('click', async () => {
            const comment = commentInput.value;
            if (selectedRating === 0) {
                alert('Por favor, selecione uma avaliação de 1 a 5 estrelas.');
                return;
            }

            const csrf = getCsrfToken();
            const headers = { 'Content-Type': 'application/json' };
            if (csrf) {
                headers[csrf.headerName] = csrf.token;
            }

            try {
                const response = await fetch(`/api/reviews/${cakeId}`, {
                    method: 'POST',
                    headers: headers,
                    body: JSON.stringify({ rating: selectedRating, comment: comment })
                });

                if (response.ok) {
                    loadReviews();
                    commentInput.value = '';
                    selectedRating = 0;
                    highlightStars(0);
                    document.getElementById('rating-text').textContent = 'Toque nas estrelas para avaliar';
                } else {
                    alert('Erro ao enviar avaliação. Você precisa estar logado.');
                }
            } catch (error) {
                console.error('Erro:', error);
            }
        });
    }

    loadReviews();
});
