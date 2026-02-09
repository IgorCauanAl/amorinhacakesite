package com.amorinhacake.site.amorinhacake.Service.Review;

import com.amorinhacake.site.amorinhacake.Entity.Cake;
import com.amorinhacake.site.amorinhacake.Entity.Review;
import com.amorinhacake.site.amorinhacake.Entity.User;
import com.amorinhacake.site.amorinhacake.Repository.Cake.CakeRepository;
import com.amorinhacake.site.amorinhacake.Repository.ReviewRepository;
import com.amorinhacake.site.amorinhacake.Repository.User.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class ReviewService {

    private final ReviewRepository reviewRepository;
    private final CakeRepository cakeRepository;
    private final UserRepository userRepository;

    public ReviewService(ReviewRepository reviewRepository, CakeRepository cakeRepository, UserRepository userRepository) {
        this.reviewRepository = reviewRepository;
        this.cakeRepository = cakeRepository;
        this.userRepository = userRepository;
    }

    @Transactional(readOnly = true)
    public List<Review> getReviewsByCakeId(Long cakeId) {
        return reviewRepository.findByCakeId(cakeId);
    }

    @Transactional
    public Review addOrUpdateReview(Long cakeId, Long userId, int rating, String comment) {
        Cake cake = cakeRepository.findById(cakeId)
                .orElseThrow(() -> new RuntimeException("Bolo não encontrado"));
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("Usuário não encontrado"));

        Review review = reviewRepository.findByCakeIdAndUserId(cakeId, userId)
                .orElse(new Review(cake, user, rating, comment));

        review.setRating(rating);
        review.setComment(comment);

        return reviewRepository.save(review);
    }

    @Transactional
    public void deleteReview(Long reviewId, Long userId) {
        Review review = reviewRepository.findById(reviewId)
                .orElseThrow(() -> new RuntimeException("Avaliação não encontrada"));

        if (!review.getUser().getId().equals(userId)) {
            throw new RuntimeException("Você não tem permissão para excluir esta avaliação");
        }

        reviewRepository.delete(review);
    }
}
