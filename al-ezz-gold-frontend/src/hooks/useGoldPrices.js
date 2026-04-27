import { useState, useEffect } from 'react'
import { fetchPrices } from '../api/goldApi'

const SCRAP_FACTOR = 0.97

/**
 * Fetches per-gram prices from /api/prices and exposes a priceFor(item) helper.
 *
 * priceFor(item) returns { ILS, USD, JOD } or null when prices aren't loaded.
 *
 * Calculation rules (matching the backend GoldPriceCalculator):
 *   scrap   → perGram × 0.97                (buy factor, no weight multiplier)
 *   jewelry → perGram (weightG is null)      (per gram, no markup applied here)
 *   coins   → perGram × weightG              (per piece, fixed weight)
 *   bars    → perGram × weightG              (per piece, fixed weight)
 */
export function useGoldPrices() {
  const [prices,  setPrices]  = useState(null)
  const [loading, setLoading] = useState(true)
  const [error,   setError]   = useState(null)

  useEffect(() => {
    fetchPrices()
      .then(setPrices)
      .catch(setError)
      .finally(() => setLoading(false))
  }, [])

  function priceFor(item) {
    if (!prices) return null
    const pg = prices[item.karat]
    if (!pg)   return null

    const scale = (factor) => ({
      ILS: +(pg.ILS * factor).toFixed(2),
      USD: +(pg.USD * factor).toFixed(2),
      JOD: +(pg.JOD * factor).toFixed(2),
    })

    if (item.category === 'scrap') return scale(SCRAP_FACTOR)
    if (item.weightG != null)      return scale(item.weightG)
    return scale(1)
  }

  return { prices, loading, error, priceFor }
}
