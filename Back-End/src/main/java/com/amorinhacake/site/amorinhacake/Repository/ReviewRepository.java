package com.amorinhacake.site.amorinhacake.Repository;

import com.amorinhacake.site.amorinhacake.Entity.Review;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ReviewRepository extends JpaRepository<Review, Long> {

    List<Review> findByCakeId(Long cakeId);

    Optional<Review> findByCakeIdAndUserId(Long cakeId, Long userId);
}
