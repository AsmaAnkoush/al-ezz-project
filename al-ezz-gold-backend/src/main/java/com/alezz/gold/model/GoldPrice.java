package com.alezz.gold.model;

import jakarta.persistence.*;
import lombok.*;

import java.math.BigDecimal;
import java.time.LocalDateTime;

/**
 * Stores the gold spot price per gram for a specific karat in all three
 * supported currencies (ILS, USD, JOD).
 *
 * One row per karat — updated manually by the admin or via an external API.
 */
@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(
    name = "gold_prices",
    uniqueConstraints = @UniqueConstraint(columnNames = "karat")
)
public class GoldPrice {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    /** Karat purity: 14 | 18 | 21 | 22 | 24 */
    @Column(nullable = false)
    private Integer karat;

    // ── Price per gram ────────────────────────────────────────

    @Column(nullable = false, precision = 15, scale = 4)
    private BigDecimal pricePerGramILS;

    @Column(nullable = false, precision = 15, scale = 4)
    private BigDecimal pricePerGramUSD;

    @Column(nullable = false, precision = 15, scale = 4)
    private BigDecimal pricePerGramJOD;

    // ── Audit ─────────────────────────────────────────────────

    @Column(nullable = false)
    private LocalDateTime updatedAt;

    /** Username of the admin who last updated this price. */
    private String updatedBy;

    @PrePersist
    @PreUpdate
    private void onSave() {
        updatedAt = LocalDateTime.now();
    }
}
