package com.amorinhacake.site.amorinhacake.DTO;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.Setter;

import java.math.BigDecimal;

@Getter
@Setter
@AllArgsConstructor
public class CartItemDTO {
    private Long id;
    private String name;
    private BigDecimal price;
    private Integer quantity;
    private String photoPath;
}
