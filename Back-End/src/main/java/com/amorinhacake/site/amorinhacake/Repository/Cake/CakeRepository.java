package com.amorinhacake.site.amorinhacake.Repository.Cake;

import com.amorinhacake.site.amorinhacake.Entity.Cake;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface CakeRepository extends JpaRepository<Cake,Long> {
    // Retorna uma página de bolos por tipo de categoria
    Page<Cake> findByCategoryTypeIgnoreCase(String type, Pageable pageable);

    Page<Cake> findAll(Pageable pageable);

    List<Cake> findByNameContainingIgnoreCase(String name);

    Optional<Cake> findCakeById(Long id);

    List<Cake> findAllByShowOnMainPageIsTrue();

    List<Cake> findAllByShowOnAnniversaryIsTrue();

    List<Cake> findAllByShowOnMiniCakesIsTrue();
}
