package com.amorinhacake.site.amorinhacake.Controller.Review;

import com.amorinhacake.site.amorinhacake.Entity.Review;
import com.amorinhacake.site.amorinhacake.Entity.User;
import com.amorinhacake.site.amorinhacake.Service.Review.ReviewService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/reviews")
public class ReviewController {

    private final ReviewService reviewService;

    public ReviewController(ReviewService reviewService) {
        this.reviewService = reviewService;
    }

    @GetMapping("/{cakeId}")
    public ResponseEntity<List<ReviewDTO>> getReviews(@PathVariable Long cakeId) {
        List<Review> reviews = reviewService.getReviewsByCakeId(cakeId);
        List<ReviewDTO> reviewDTOs = reviews.stream()
                .map(this::convertToDto)
                .collect(Collectors.toList());
        return ResponseEntity.ok(reviewDTOs);
    }

    @PostMapping("/{cakeId}")
    public ResponseEntity<ReviewDTO> addOrUpdateReview(@PathVariable Long cakeId,
                                                     @RequestBody ReviewRequest request,
                                                     @AuthenticationPrincipal User user) {
        if (user == null) {
            return ResponseEntity.status(401).build(); // Unauthorized
        }
        Review review = reviewService.addOrUpdateReview(cakeId, user.getId(), request.getRating(), request.getComment());
        return ResponseEntity.ok(convertToDto(review));
    }

    @DeleteMapping("/{reviewId}")
    public ResponseEntity<Void> deleteReview(@PathVariable Long reviewId,
                                             @AuthenticationPrincipal User user) {
        if (user == null) {
            return ResponseEntity.status(401).build(); // Unauthorized
        }
        try {
            reviewService.deleteReview(reviewId, user.getId());
            return ResponseEntity.noContent().build();
        } catch (RuntimeException e) {
            return ResponseEntity.status(403).build(); // Forbidden
        }
    }

    private ReviewDTO convertToDto(Review review) {
        return new ReviewDTO(
                review.getId(),
                review.getUser().getName(),
                review.getRating(),
                review.getComment(),
                review.getCreatedAt(),
                review.getUser().getId()
        );
    }
}

// DTOs para a comunicação com o front-end

class ReviewRequest {
    private int rating;
    private String comment;

    // Getters e Setters
    public int getRating() { return rating; }
    public void setRating(int rating) { this.rating = rating; }
    public String getComment() { return comment; }
    public void setComment(String comment) { this.comment = comment; }
}

class ReviewDTO {
    private Long id;
    private String userName;
    private int rating;
    private String comment;
    private java.time.LocalDateTime createdAt;
    private Long userId;


    public ReviewDTO(Long id, String userName, int rating, String comment, java.time.LocalDateTime createdAt, Long userId) {
        this.id = id;
        this.userName = userName;
        this.rating = rating;
        this.comment = comment;
        this.createdAt = createdAt;
        this.userId = userId;
    }

    // Getters
    public Long getId() { return id; }
    public String getUserName() { return userName; }
    public int getRating() { return rating; }
    public String getComment() { return comment; }
    public java.time.LocalDateTime getCreatedAt() { return createdAt; }
    public Long getUserId() { return userId; }
}
