package com.alezz.gold.dto;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.LinkedHashMap;
import java.util.Map;

/**
 * Immutable price result in all three supported currencies.
 * Use {@link #toMap()} for JSON-friendly serialization.
 */
public record PriceResult(
        BigDecimal ils,
        BigDecimal usd,
        BigDecimal jod
) {

    /** Round all values to {@code scale} decimal places. */
    public PriceResult scaled(int scale) {
        return new PriceResult(
                ils.setScale(scale, RoundingMode.HALF_UP),
                usd.setScale(scale, RoundingMode.HALF_UP),
                jod.setScale(scale, RoundingMode.HALF_UP)
        );
    }

    /** Currency-code keyed map — convenient for REST responses. */
    public Map<String, BigDecimal> toMap() {
        Map<String, BigDecimal> map = new LinkedHashMap<>();
        map.put("ILS", ils);
        map.put("USD", usd);
        map.put("JOD", jod);
        return map;
    }

    /** Get price by ISO 4217 currency code. */
    public BigDecimal get(String currency) {
        return switch (currency.toUpperCase()) {
            case "ILS" -> ils;
            case "USD" -> usd;
            case "JOD" -> jod;
            default    -> throw new IllegalArgumentException("Unsupported currency: " + currency);
        };
    }
}
