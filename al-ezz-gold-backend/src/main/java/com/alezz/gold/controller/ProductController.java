package com.alezz.gold.controller;

import com.alezz.gold.dto.ProductDTO;
import com.alezz.gold.repository.ProductRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

/**
 * GET /api/products → all active products from the database.
 * Returns an empty list when no products are configured; the frontend
 * falls back to the static catalogue in that case.
 */
@RestController
@RequestMapping("/api/products")
@RequiredArgsConstructor
public class ProductController {

    private final ProductRepository productRepository;

    @GetMapping
    public List<ProductDTO> getProducts() {
        return productRepository.findByActiveTrue()
                .stream()
                .map(ProductDTO::from)
                .toList();
    }
}
