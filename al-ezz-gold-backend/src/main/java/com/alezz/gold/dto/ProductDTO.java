package com.alezz.gold.dto;

import com.alezz.gold.model.Product;

import java.math.BigDecimal;

public record ProductDTO(
        Long       id,
        String     nameAr,
        String     nameEn,
        String     descriptionAr,
        String     descriptionEn,
        String     category,
        Integer    karat,
        Double     weightG,
        BigDecimal markupPercent
) {
    public static ProductDTO from(Product p) {
        return new ProductDTO(
                p.getId(),
                p.getNameAr(),
                p.getNameEn(),
                p.getDescriptionAr(),
                p.getDescriptionEn(),
                p.getCategory().name().toLowerCase(),
                p.getKarat(),
                p.getWeightG(),
                p.getMarkupPercent()
        );
    }
}
