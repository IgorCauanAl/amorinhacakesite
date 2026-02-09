
package com.amorinhacake.site.amorinhacake.Config;

import com.amorinhacake.site.amorinhacake.Config.JWT.JwtAuthFilter;
import com.amorinhacake.site.amorinhacake.Service.JWT.JwtService;
import com.amorinhacake.site.amorinhacake.Service.UserDetailsServiceImpl;
import lombok.RequiredArgsConstructor;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.authentication.AuthenticationProvider;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.security.web.authentication.logout.HttpStatusReturningLogoutSuccessHandler;

@Configuration
@EnableWebSecurity
@RequiredArgsConstructor
public class SecurityConfig {

    private final JwtService jwtService;
    private final UserDetailsServiceImpl userDetailsService;
    private final AuthenticationProvider authenticationProvider;

    @Bean
    public JwtAuthFilter jwtAuthFilter() {
        return new JwtAuthFilter(jwtService, userDetailsService);
    }

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
        http
                .csrf(csrf -> csrf.disable())
                .headers(headers -> headers
                        //Desabilita o cache do navegador evitando que o usuário volte para a página anterior
                        .cacheControl(cache -> cache.disable())
                )
                .authorizeHttpRequests(auth -> auth
                        .requestMatchers(
                                "/api/auth/**",
                                "/html/login.html",
                                "/css/**",
                                "/js/**",
                                "/img/**",
                                "/index",
                                "/password-recovery/**",
                                "/admin/newCake",//COLOCAR PARA ADMIN DEPOIS (TESTE)
                                "/admin/add-product",//COLOCAR PARA ADMIN DEPOIS (TESTE)
                                "/admin/add-product-form",//COLOCAR PARA ADMIN DEPOIS (TESTE)
                                "/category",
                                "/uploads/**",
                                "/api/search",
                                "/product/**",
                                "/cart/add",
                                "/cart/clear",
                                "/checkout",
                                "/api/cart/**",
                                "/admin/anniversary-section/**",//COLOCAR PARA ADMIN DEPOIS (TESTE)
                                "/admin/mini-cakes-section/**",
                                "/admin/main-page/**",
                                "/end",
                                "/order/**",
                                "/api/cart/clear"
                        ).permitAll()
                        .requestMatchers("/admin/**").hasRole("ADMIN")
                        .anyRequest().authenticated()
                )
                .sessionManagement(session -> session.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
                .authenticationProvider(authenticationProvider)
                .addFilterBefore(jwtAuthFilter(), UsernamePasswordAuthenticationFilter.class)
                .logout(logout -> logout
                        .logoutUrl("/logout")
                        .logoutSuccessUrl("/html/login.html")
                        .invalidateHttpSession(true)
                        .deleteCookies("jwtToken")
                        .permitAll()
                );
        return http.build();
    }
}
