package com.amorinhacake.site.amorinhacake.DTO.Adm;

import lombok.Data;
import org.springframework.web.multipart.MultipartFile;

import java.math.BigDecimal;

@Data
public class CakeDTO {

    private String name;
    private BigDecimal price;
    private String category;
    private String description;
    private String ingredients;
    private String validity;
    private String allergens;
    private String weight;
    private MultipartFile photo;
}
