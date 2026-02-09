package com.amorinhacake.site.amorinhacake.Entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.math.BigDecimal;
import java.util.List;


@Getter
@Setter
@Entity
public class Cake {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Column(columnDefinition = "TEXT")
    private String descriptionProduct;

    @Column(nullable = false)
    private BigDecimal price;

    @Column(columnDefinition = "TEXT")
    private String ingredients;

    private String validity;

    private String allergens;

    private String weight;

    private String photoPath;

    @Column(nullable = false)
    private Boolean showOnMainPage = false;

    @Column(nullable = false)
    private Boolean showOnAnniversary = false;

    @Column(nullable = false)
    private Boolean showOnMiniCakes = false;

    @ManyToOne
    @JoinColumn(name = "category_id")
    private Category category;

    @OneToMany(mappedBy = "cake")
    @JsonIgnore
    private List<Feedback> feedbacks;

    // Relacionamento com CartItem, se um bolo pode estar em vários itens de carrinho
    @OneToMany(mappedBy = "cake", cascade = CascadeType.ALL, orphanRemoval = true)
    @JsonIgnore
    private List<CartItem> cartItems;
}
