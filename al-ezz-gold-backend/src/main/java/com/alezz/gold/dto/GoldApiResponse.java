package com.alezz.gold.dto;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import lombok.Data;

/**
 * Maps the response from https://api.gold-api.com/price/XAU
 *
 * Example response:
 * {
 *   "currency": "USD",
 *   "currencySymbol": "$",
 *   "exchangeRate": 1.0,
 *   "name": "Gold",
 *   "price": 4738.89,      ← USD per troy ounce (XAU)
 *   "symbol": "XAU",
 *   "updatedAt": "2026-04-22T17:59:36Z",
 *   "updatedAtReadable": "a few seconds ago"
 * }
 */
@Data
@JsonIgnoreProperties(ignoreUnknown = true)
public class GoldApiResponse {

    /** Always "USD" — the API quotes in US dollars. */
    private String currency;

    private String currencySymbol;

    private Double exchangeRate;

    /** Human-readable metal name (e.g. "Gold"). */
    private String name;

    /** Spot price in USD per troy ounce. This is the key field. */
    private Double price;

    /** ISO metal code — always "XAU" for gold. */
    private String symbol;

    /** ISO 8601 timestamp of the last quote update. */
    private String updatedAt;

    private String updatedAtReadable;

    // ── Derived helpers ───────────────────────────────────────────────────

    /** Returns true when the response contains a usable, positive price. */
    public boolean isValid() {
        return price != null && price > 0;
    }
}
