/**
 * Mock prices — swap this with a real API call when the backend is ready.
 *
 * Scrap & jewelry  → price per gram
 * Coins & bars     → price per unit (piece)
 *
 * Rates basis (approximate, early 2025):
 *   24K/g ≈ USD 96  |  1 USD ≈ ILS 3.72  |  1 USD ≈ JOD 0.71
 */

export const MOCK_PRICES = {
  /* ── Jewelry (per gram, 21K) ─────────────────────────── */
  'jewelry-wrought-gold':        { ILS: 322, USD: 87,   JOD: 62  },

  /* ── Scrap (per gram) ────────────────────────────────── */
  'scrap-21':                    { ILS: 308, USD: 83,   JOD: 59  },
  'scrap-18':                    { ILS: 264, USD: 71,   JOD: 50  },
  'scrap-14':                    { ILS: 205, USD: 55,   JOD: 39  },

  /* ── Coins (per coin) ────────────────────────────────── */
  'coin-rashadi-sultan-22':      { ILS: 2100, USD: 565, JOD: 401 },
  'coin-english-original-22':    { ILS: 2380, USD: 640, JOD: 454 },
  'coin-english-sultan-22':      { ILS: 2290, USD: 616, JOD: 437 },
  'coin-english-sultan-21':      { ILS: 2185, USD: 588, JOD: 417 },

  /* ── Swiss Bars (per bar) ────────────────────────────── */
  'bar-swiss-barcode-24-31g':    { ILS: 11100, USD: 2985, JOD: 2120 },
  'bar-swiss-10g-ayat-alkursi':  { ILS: 3570,  USD: 960,  JOD: 682  },

  /* ── Local Bars (per bar) ────────────────────────────── */
  'bar-local-31g':               { ILS: 10850, USD: 2918, JOD: 2072 },
  'bar-local-20g':               { ILS: 6980,  USD: 1878, JOD: 1334 },
  'bar-local-5g':                { ILS: 1745,  USD: 470,  JOD: 334  },
  'bar-local-1g':                { ILS: 352,   USD: 95,   JOD: 67   },
}

export const getPrices = (id) => MOCK_PRICES[id] ?? null
