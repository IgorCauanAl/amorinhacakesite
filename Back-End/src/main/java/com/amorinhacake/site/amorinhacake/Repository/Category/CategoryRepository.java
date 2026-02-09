package com.amorinhacake.site.amorinhacake.Repository.Category;

import com.amorinhacake.site.amorinhacake.Entity.Category;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface CategoryRepository extends JpaRepository<Category, Long> {
    Optional<Category> findByType(String type);
}
