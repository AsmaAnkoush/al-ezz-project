package com.alezz.gold.service;

import java.math.BigDecimal;

/**
 * Domain constants for gold price calculations.
 *
 * ── Mexican 50 Peso gold coin ──────────────────────────────────────────────
 *   Total weight : 41.6667 g
 *   Fineness     : 0.900  (900/1000)
 *   Pure gold    : 41.6667 × 0.900 = 37.5 g  ← used directly in formula
 *
 * ── Scrap factor ───────────────────────────────────────────────────────────
 *   Shop buys scrap at SCRAP_BUY_FACTOR × market price.
 *   0.97 = shop margin of ~3%.  Update to match actual shop policy.
 *
 * ── Jewelry markup ─────────────────────────────────────────────────────────
 *   Default workmanship/markup added on top of raw gold price.
 *   12 % is a reasonable starting value; overridden per product via DB.
 */
public final class GoldConstants {

    private GoldConstants() {}

    // ── Mexican 50 Peso coin ──────────────────────────────────────────────
    public static final BigDecimal MEXICAN_PESO_PURE_GOLD_G = new BigDecimal("37.5");

    // ── Scrap ─────────────────────────────────────────────────────────────
    /** Fraction of market price paid when buying scrap. */
    public static final BigDecimal SCRAP_BUY_FACTOR = new BigDecimal("0.97");

    /** Valid karat values for scrap. */
    public static final int[] SCRAP_KARATS = {14, 18, 21};

    // ── Jewelry ───────────────────────────────────────────────────────────
    /** Default workmanship markup in percent (e.g. 12 → +12%). */
    public static final BigDecimal DEFAULT_JEWELRY_MARKUP = new BigDecimal("12.00");

    // ── Local bars ────────────────────────────────────────────────────────
    /** Standard local bar weights in grams (24K). */
    public static final double[] LOCAL_BAR_WEIGHTS_G = {31.1, 20.0, 5.0, 1.0};

    // ── Precision ─────────────────────────────────────────────────────────
    /** Scale used during intermediate calculations to avoid rounding drift. */
    public static final int CALC_SCALE   = 8;

    /** Scale applied to final results returned to callers. */
    public static final int RESULT_SCALE = 2;
}
