package com.alezz.gold.model;

import jakarta.persistence.*;
import lombok.*;

import java.math.BigDecimal;
import java.time.LocalDateTime;

/**
 * Exchange rate between two currencies.
 *
 * Example row: baseCurrency = "USD", targetCurrency = "ILS", rate = 3.72
 * Meaning: 1 USD = 3.72 ILS.
 *
 * Used to convert gold prices dynamically without hard-coding rates.
 */
@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(
    name = "currency_prices",
    uniqueConstraints = @UniqueConstraint(columnNames = {"base_currency", "target_currency"})
)
public class CurrencyPrice {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    /** ISO 4217 currency code — the source currency (e.g. "USD"). */
    @Column(name = "base_currency", nullable = false, length = 3)
    private String baseCurrency;

    /** ISO 4217 currency code — the destination currency (e.g. "ILS"). */
    @Column(name = "target_currency", nullable = false, length = 3)
    private String targetCurrency;

    /** How many units of targetCurrency equal one unit of baseCurrency. */
    @Column(nullable = false, precision = 15, scale = 6)
    private BigDecimal rate;

    /**
     * Source of this rate — e.g. "manual", "api:exchangerate.host".
     * Helps audit where the value came from.
     */
    @Column(length = 80)
    private String source;

    @Column(nullable = false)
    private LocalDateTime updatedAt;

    @PrePersist
    @PreUpdate
    private void onSave() {
        updatedAt = LocalDateTime.now();
    }
}
