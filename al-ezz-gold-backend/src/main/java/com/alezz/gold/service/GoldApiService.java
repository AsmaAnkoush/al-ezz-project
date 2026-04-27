package com.alezz.gold.service;

import com.alezz.gold.dto.GoldApiResponse;
import com.alezz.gold.repository.GoldPriceRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClientException;
import org.springframework.web.client.RestTemplate;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.LinkedHashMap;
import java.util.Map;
import java.util.Optional;
import java.util.concurrent.atomic.AtomicReference;

/**
 * Fetches the live gold spot price from api.gold-api.com/price/XAU.
 *
 * The API returns USD per troy ounce. This service converts that value
 * to USD per gram for any karat using:
 *
 *   perGram24k = pricePerOz / TROY_OZ_GRAMS
 *   perGram(k) = perGram24k × (k / 24)
 *
 * Fallback chain (in order):
 *   1. Live API call
 *   2. In-memory cache (last successful API response)
 *   3. Database (last admin-set price from gold_prices table)
 *   4. Hardcoded constant (safe floor value)
 */
@Slf4j
@Service
@RequiredArgsConstructor
public class GoldApiService {

    // ── Constants ─────────────────────────────────────────────────────────

    private static final String API_URL = "https://api.gold-api.com/price/XAU";

    /** Grams in one troy ounce. */
    private static final BigDecimal TROY_OZ_GRAMS = new BigDecimal("31.1035");

    /**
     * Hard floor: USD per gram of 24K gold.
     * Used only when every other source fails.
     * Calculated as ~$4 500/oz ÷ 31.1035 ≈ $144.68/g.
     * Review and update periodically.
     */
    private static final BigDecimal FALLBACK_GRAM_24K_USD = new BigDecimal("144.68");

    private static final int SCALE = 4;

    // ── Dependencies ──────────────────────────────────────────────────────

    private final RestTemplate        restTemplate;
    private final GoldPriceRepository goldPriceRepository;

    /** Thread-safe holder for the last successful API response. */
    private final AtomicReference<GoldApiResponse> cache = new AtomicReference<>();

    // ── Public API ────────────────────────────────────────────────────────

    /**
     * Fetch the raw response from the gold API.
     *
     * On success → updates the in-memory cache and returns the response.
     * On failure → returns whatever is in the in-memory cache (may be empty).
     *
     * @return Optional containing the API response, or empty if all calls failed
     *         and the cache is cold.
     */
    public Optional<GoldApiResponse> fetchRaw() {
        try {
            GoldApiResponse response = restTemplate.getForObject(API_URL, GoldApiResponse.class);

            if (response != null && response.isValid()) {
                cache.set(response);
                log.info("Gold API ▸ ${} / troy oz  (updatedAt: {})",
                        response.getPrice(), response.getUpdatedAt());
                return Optional.of(response);
            }

            log.warn("Gold API returned an invalid or empty response.");

        } catch (RestClientException e) {
            log.warn("Gold API unreachable — {}", e.getMessage());
        } catch (Exception e) {
            log.error("Unexpected error contacting Gold API", e);
        }

        GoldApiResponse cached = cache.get();
        if (cached != null) {
            log.info("Using in-memory cached gold price (${} / oz)", cached.getPrice());
            return Optional.of(cached);
        }

        return Optional.empty();
    }

    /**
     * Price per gram for 24K gold in USD.
     * Applies the full fallback chain.
     */
    public BigDecimal getPricePerGram24kUSD() {
        return getPricePerGramUSD(24);
    }

    /**
     * Price per gram for the given karat in USD, with full fallback.
     *
     * @param karat any karat value (14, 18, 21, 22, 24 …)
     */
    public BigDecimal getPricePerGramUSD(int karat) {
        BigDecimal base24k = resolveBase24kUSD();
        return applyKaratFactor(karat, base24k);
    }

    /**
     * Prices per gram in USD for all standard karats (24 / 22 / 21 / 18 / 14),
     * keyed by karat value.
     */
    public Map<Integer, BigDecimal> getAllKaratPricesPerGramUSD() {
        BigDecimal base24k = resolveBase24kUSD();
        Map<Integer, BigDecimal> result = new LinkedHashMap<>();
        for (int karat : new int[]{24, 22, 21, 18, 14}) {
            result.put(karat, applyKaratFactor(karat, base24k));
        }
        return result;
    }

    // ── Fallback resolution ───────────────────────────────────────────────

    /**
     * Resolve the USD price per gram of 24K gold using the fallback chain:
     *
     *   API response → in-memory cache → database → hardcoded constant
     */
    private BigDecimal resolveBase24kUSD() {

        // 1. Live API (also populates cache on success)
        Optional<GoldApiResponse> response = fetchRaw();
        if (response.isPresent()) {
            return troyOzToGram(BigDecimal.valueOf(response.get().getPrice()));
        }

        // 2. Database (last price saved by admin or a scheduled job)
        Optional<BigDecimal> dbPrice = goldPriceRepository
                .findByKarat(24)
                .map(gp -> gp.getPricePerGramUSD());

        if (dbPrice.isPresent() && dbPrice.get().compareTo(BigDecimal.ZERO) > 0) {
            log.warn("Falling back to DB gold price: ${}/g (24K)", dbPrice.get());
            return dbPrice.get();
        }

        // 3. Hardcoded constant — absolute last resort
        log.error("All gold price sources failed. Using hardcoded fallback: ${}/g (24K)",
                FALLBACK_GRAM_24K_USD);
        return FALLBACK_GRAM_24K_USD;
    }

    // ── Conversion helpers ────────────────────────────────────────────────

    /** Convert USD price per troy ounce → USD price per gram. */
    private BigDecimal troyOzToGram(BigDecimal pricePerOz) {
        return pricePerOz.divide(TROY_OZ_GRAMS, SCALE, RoundingMode.HALF_UP);
    }

    /** Scale a 24K per-gram price down to any karat. */
    private BigDecimal applyKaratFactor(int karat, BigDecimal base24k) {
        return base24k
                .multiply(BigDecimal.valueOf(karat))
                .divide(BigDecimal.valueOf(24), SCALE, RoundingMode.HALF_UP);
    }
}
