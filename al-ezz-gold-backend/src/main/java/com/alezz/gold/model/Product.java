package com.alezz.gold.model;

import jakarta.persistence.*;
import lombok.*;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "products")
public class Product {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // ── Bilingual identity ────────────────────────────────────

    @Column(nullable = false)
    private String nameAr;

    @Column(nullable = false)
    private String nameEn;

    @Column(columnDefinition = "TEXT")
    private String descriptionAr;

    @Column(columnDefinition = "TEXT")
    private String descriptionEn;

    // ── Gold attributes ───────────────────────────────────────

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private Category category;

    /** Karat purity: 14 | 18 | 21 | 22 | 24 */
    @Column(nullable = false)
    private Integer karat;

    /**
     * Fixed weight in grams.
     * NULL means the price is calculated per gram (scrap, wrought jewelry).
     */
    private Double weightG;

    /**
     * Workmanship / markup percentage added on top of the base gold price.
     * E.g. 15.00 means +15%.
     */
    @Column(precision = 6, scale = 2)
    private BigDecimal markupPercent;

    // ── Visibility ────────────────────────────────────────────

    @Builder.Default
    @Column(nullable = false)
    private Boolean active = true;

    // ── Audit ─────────────────────────────────────────────────

    @Column(nullable = false, updatable = false)
    private LocalDateTime createdAt;

    private LocalDateTime updatedAt;

    @PrePersist
    private void onCreate() {
        createdAt = LocalDateTime.now();
        updatedAt = LocalDateTime.now();
    }

    @PreUpdate
    private void onUpdate() {
        updatedAt = LocalDateTime.now();
    }

    // ── Enum ──────────────────────────────────────────────────

    public enum Category {
        JEWELRY,
        COINS,
        BARS,
        SCRAP
    }
}
