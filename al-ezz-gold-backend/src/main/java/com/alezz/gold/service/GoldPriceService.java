package com.alezz.gold.service;

import com.alezz.gold.dto.PriceResult;
import com.alezz.gold.model.GoldPrice;
import com.alezz.gold.repository.GoldPriceRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.LinkedHashMap;
import java.util.Map;

import static com.alezz.gold.service.GoldConstants.*;

/**
 * High-level gold price service.
 *
 * Responsibility split:
 *   GoldPriceService    → fetches live base rates from DB, orchestrates results
 *   GoldPriceCalculator → pure math, no DB access
 *
 * All public methods return a {@link PriceResult} with ILS, USD, and JOD.
 * Base rates (24K per gram) are always read from the {@code gold_prices} table.
 */
@Service
@RequiredArgsConstructor
public class GoldPriceService {

    private final GoldPriceRepository  goldPriceRepository;
    private final GoldPriceCalculator  calculator;

    // ── Internal helpers ──────────────────────────────────────────────────

    /** Load the GoldPrice row for the given karat, or throw if not configured. */
    private GoldPrice requireBasePrice(int karat) {
        return goldPriceRepository.findByKarat(karat)
                .orElseThrow(() -> new IllegalStateException(
                        "Gold base price not configured for karat " + karat
                        + ". Add a row to the gold_prices table."));
    }

    /** Wrap three separate currency values into a scaled PriceResult. */
    private PriceResult result(BigDecimal ils, BigDecimal usd, BigDecimal jod) {
        return new PriceResult(ils, usd, jod).scaled(RESULT_SCALE);
    }

    /** Apply {@code calculator} method to each currency of the 24K base price. */
    private PriceResult applyToAllCurrencies(GoldPrice base,
                                             CurrencyMapper mapper) {
        return result(
                mapper.apply(base.getPricePerGramILS()),
                mapper.apply(base.getPricePerGramUSD()),
                mapper.apply(base.getPricePerGramJOD())
        );
    }

    @FunctionalInterface
    private interface CurrencyMapper {
        BigDecimal apply(BigDecimal basePerGram24k);
    }

    // ── 1. Jewelry 21K ───────────────────────────────────────────────────

    /**
     * Price for 21K jewelry using the default workmanship markup.
     *
     * @param weightG piece weight in grams
     */
    public PriceResult calculateJewelry21(BigDecimal weightG) {
        return calculateJewelry21(weightG, DEFAULT_JEWELRY_MARKUP);
    }

    /**
     * Price for 21K jewelry with a custom markup percentage.
     *
     * @param weightG       piece weight in grams
     * @param markupPercent workmanship fee, e.g. {@code 12} for +12%
     */
    public PriceResult calculateJewelry21(BigDecimal weightG, BigDecimal markupPercent) {
        GoldPrice base = requireBasePrice(24);
        return applyToAllCurrencies(base,
                ppg -> calculator.jewelry21(weightG, ppg, markupPercent));
    }

    // ── 2. Scrap (21K / 18K / 14K) ───────────────────────────────────────

    /**
     * Buying price for scrap gold at the given karat.
     * Applies {@link GoldConstants#SCRAP_BUY_FACTOR} to the market rate.
     *
     * @param karat   21, 18, or 14
     * @param weightG weight in grams
     */
    public PriceResult calculateScrap(int karat, BigDecimal weightG) {
        validateScrapKarat(karat);
        GoldPrice base = requireBasePrice(24);
        return applyToAllCurrencies(base,
                ppg -> calculator.scrap(karat, weightG, ppg));
    }

    /** Convenience: calculate scrap prices for karats 21, 18, and 14. */
    public Map<Integer, PriceResult> calculateAllScrap(BigDecimal weightG) {
        GoldPrice base = requireBasePrice(24);
        Map<Integer, PriceResult> results = new LinkedHashMap<>();
        for (int karat : SCRAP_KARATS) {
            results.put(karat, applyToAllCurrencies(base,
                    ppg -> calculator.scrap(karat, weightG, ppg)));
        }
        return results;
    }

    // ── 3. Mexican Peso ───────────────────────────────────────────────────

    /**
     * Price of the Mexican 50 Peso gold coin (37.5 g of pure gold).
     * No weight input — the coin weight is a fixed physical constant.
     */
    public PriceResult calculateMexicanPeso() {
        GoldPrice base = requireBasePrice(24);
        return applyToAllCurrencies(base, calculator::mexicanPeso);
    }

    // ── 4. Local bars ─────────────────────────────────────────────────────

    /**
     * Price of a 24K local gold bar at the given weight.
     *
     * @param weightG bar weight in grams (e.g. 31.1, 20, 5, 1)
     */
    public PriceResult calculateLocalBar(BigDecimal weightG) {
        GoldPrice base = requireBasePrice(24);
        return applyToAllCurrencies(base,
                ppg -> calculator.localBar(weightG, ppg));
    }

    /**
     * Prices for all standard local bar sizes: 31.1g, 20g, 5g, 1g.
     * Returned as a weight-keyed map.
     */
    public Map<Double, PriceResult> calculateAllLocalBars() {
        GoldPrice base = requireBasePrice(24);
        Map<Double, PriceResult> results = new LinkedHashMap<>();
        for (double w : LOCAL_BAR_WEIGHTS_G) {
            BigDecimal weightBD = BigDecimal.valueOf(w);
            results.put(w, applyToAllCurrencies(base,
                    ppg -> calculator.localBar(weightBD, ppg)));
        }
        return results;
    }

    // ── 5. Generic (coins, custom items) ──────────────────────────────────

    /**
     * Generic price calculator for any karat + weight + markup combination.
     * Useful for coins or special items not covered by the methods above.
     *
     * @param karat         gold purity (14, 18, 21, 22, 24)
     * @param weightG       weight in grams
     * @param markupPercent additional markup, e.g. {@code 0} for no markup
     */
    public PriceResult calculateGeneric(int karat, BigDecimal weightG,
                                        BigDecimal markupPercent) {
        GoldPrice base = requireBasePrice(24);
        return applyToAllCurrencies(base,
                ppg -> calculator.generic(karat, weightG, ppg, markupPercent));
    }

    // ── Validation ────────────────────────────────────────────────────────

    private void validateScrapKarat(int karat) {
        for (int valid : SCRAP_KARATS) {
            if (karat == valid) return;
        }
        throw new IllegalArgumentException(
                "Scrap karat must be 14, 18, or 21. Received: " + karat);
    }
}
