package com.alezz.gold.service;

import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.math.RoundingMode;

import static com.alezz.gold.service.GoldConstants.*;

/**
 * Pure gold price calculation logic.
 *
 * This class is intentionally free of database access and Spring dependencies
 * beyond the @Component marker — keeping it fast and easily unit-testable.
 *
 * All methods accept BigDecimal prices-per-gram and return BigDecimal results.
 * The caller (GoldPriceService) is responsible for supplying live base rates.
 *
 * ── Core formula ────────────────────────────────────────────────────────────
 *
 *   purity   = karat / 24
 *   ppg(k)   = basePerGram24k × purity(k)
 *   rawPrice = ppg(k) × weightG
 *   final    = rawPrice × (1 + markupPct / 100)          [with markup]
 *   final    = rawPrice × scrapBuyFactor                  [scrap]
 *   final    = 37.5g   × basePerGram24k                  [Mexican Peso]
 */
@Component
public class GoldPriceCalculator {

    // ── Core building blocks ──────────────────────────────────────────────

    /**
     * Gold purity fraction for the given karat.
     * Examples: karat=21 → 0.87500000, karat=18 → 0.75000000
     */
    public BigDecimal karatFactor(int karat) {
        return BigDecimal.valueOf(karat)
                .divide(BigDecimal.valueOf(24), CALC_SCALE, RoundingMode.HALF_UP);
    }

    /**
     * Price per gram for a given karat, derived from the 24K base rate.
     *
     * ppg(k) = basePerGram24k × (k / 24)
     */
    public BigDecimal pricePerGram(int karat, BigDecimal basePerGram24k) {
        return basePerGram24k
                .multiply(karatFactor(karat))
                .setScale(CALC_SCALE, RoundingMode.HALF_UP);
    }

    /**
     * Raw item price = pricePerGram × weightG.
     */
    public BigDecimal rawPrice(BigDecimal pricePerGram, BigDecimal weightG) {
        return pricePerGram
                .multiply(weightG)
                .setScale(RESULT_SCALE, RoundingMode.HALF_UP);
    }

    /**
     * Markup factor = 1 + (markupPercent / 100).
     * Example: markupPercent = 12 → factor = 1.12
     */
    public BigDecimal markupFactor(BigDecimal markupPercent) {
        return BigDecimal.ONE.add(
                markupPercent.divide(BigDecimal.valueOf(100), CALC_SCALE, RoundingMode.HALF_UP));
    }

    // ── Product-specific formulas ─────────────────────────────────────────

    /**
     * Jewelry 21K with workmanship markup.
     *
     * price = weightG × (21/24) × basePerGram24k × (1 + markupPct/100)
     */
    public BigDecimal jewelry21(BigDecimal weightG,
                                BigDecimal basePerGram24k,
                                BigDecimal markupPercent) {
        BigDecimal ppg = pricePerGram(21, basePerGram24k);
        return ppg
                .multiply(weightG)
                .multiply(markupFactor(markupPercent))
                .setScale(RESULT_SCALE, RoundingMode.HALF_UP);
    }

    /**
     * Scrap gold (buying price) — 21K, 18K, or 14K.
     *
     * price = weightG × (karat/24) × basePerGram24k × SCRAP_BUY_FACTOR
     */
    public BigDecimal scrap(int karat, BigDecimal weightG, BigDecimal basePerGram24k) {
        BigDecimal ppg = pricePerGram(karat, basePerGram24k);
        return ppg
                .multiply(weightG)
                .multiply(SCRAP_BUY_FACTOR)
                .setScale(RESULT_SCALE, RoundingMode.HALF_UP);
    }

    /**
     * Mexican 50 Peso gold coin.
     *
     * The coin contains exactly 37.5 g of pure (24K) gold:
     *   41.6667 g total × 0.900 fineness = 37.5 g
     *
     * price = 37.5 × basePerGram24k
     */
    public BigDecimal mexicanPeso(BigDecimal basePerGram24k) {
        return MEXICAN_PESO_PURE_GOLD_G
                .multiply(basePerGram24k)
                .setScale(RESULT_SCALE, RoundingMode.HALF_UP);
    }

    /**
     * Local gold bar — always 24K, no markup.
     *
     * price = weightG × basePerGram24k
     */
    public BigDecimal localBar(BigDecimal weightG, BigDecimal basePerGram24k) {
        return rawPrice(basePerGram24k, weightG);
    }

    /**
     * Generic product price — works for any karat and optional markup.
     * Use this for coins or any item not covered by a specific method above.
     *
     * price = weightG × (karat/24) × basePerGram24k × (1 + markupPct/100)
     */
    public BigDecimal generic(int karat, BigDecimal weightG,
                              BigDecimal basePerGram24k,
                              BigDecimal markupPercent) {
        BigDecimal ppg = pricePerGram(karat, basePerGram24k);
        return ppg
                .multiply(weightG)
                .multiply(markupFactor(markupPercent))
                .setScale(RESULT_SCALE, RoundingMode.HALF_UP);
    }
}
