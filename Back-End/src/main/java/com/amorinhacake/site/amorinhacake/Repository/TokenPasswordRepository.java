package com.amorinhacake.site.amorinhacake.Repository;

import com.amorinhacake.site.amorinhacake.Entity.TokenPassword;
import com.amorinhacake.site.amorinhacake.Entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface TokenPasswordRepository extends JpaRepository<TokenPassword, Long> {
    Optional<TokenPassword> findByCode(String code);
    void deleteByUser(User user);
}
