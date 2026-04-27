import { useState, useEffect } from 'react'
import { fetchProducts, fetchPrices } from '../api/goldApi'
import { SHOP_PRODUCTS } from '../data/shopProducts'

const SCRAP_FACTOR = 0.97

/**
 * Compute { ILS, USD, JOD } for one product given per-gram price map.
 * Returns null if the karat isn't in the price map yet.
 */
function calcPrice(product, prices) {
  if (!prices) return null
  const pg = prices[product.karat]
  if (!pg)    return null

  const cat    = (product.category ?? '').toLowerCase()
  const markup = product.markupPercent != null
    ? 1 + Number(product.markupPercent) / 100
    : 1

  const scale = (factor) => ({
    ILS: +(pg.ILS * factor).toFixed(2),
    USD: +(pg.USD * factor).toFixed(2),
    JOD: +(pg.JOD * factor).toFixed(2),
  })

  if (cat === 'scrap')          return scale(SCRAP_FACTOR)
  if (product.weightG != null)  return scale(product.weightG * markup)
  return scale(markup)
}

/**
 * Merges API products with live prices.
 *
 * Resolution order:
 *   1. DB products + live prices            (API has products)
 *   2. Static catalogue + live prices       (DB empty, prices available)
 *   3. Static catalogue + mock prices       (API unreachable — full fallback)
 */
export function useProducts() {
  const [products, setProducts] = useState([])
  const [loading,  setLoading]  = useState(true)
  const [error,    setError]    = useState(null)

  useEffect(() => {
    Promise.all([
      fetchProducts().catch(() => []),
      fetchPrices().catch(() => null),
    ]).then(([apiProducts, prices]) => {
      if (apiProducts.length > 0) {
        // Case 1: DB products — map to ProductCard shape, calculate live prices
        setProducts(apiProducts.map(p => ({
          id:       String(p.id),
          category: p.category,          // already lowercased in DTO
          karat:    p.karat,
          weightG:  p.weightG,
          markupPercent: p.markupPercent,
          nameAr:   p.nameAr,
          nameEn:   p.nameEn,
          descAr:   p.descriptionAr ?? '',
          descEn:   p.descriptionEn ?? '',
          prices:   calcPrice(p, prices),
        })))
      } else {
        // Case 2: static catalogue with live prices (or mock prices if fetch failed)
        setProducts(SHOP_PRODUCTS.map(p => ({
          ...p,
          prices: calcPrice(p, prices) ?? p.prices,
        })))
      }
    }).catch(() => {
      // Case 3: full fallback — static data with embedded mock prices
      setError(true)
      setProducts(SHOP_PRODUCTS)
    }).finally(() => setLoading(false))
  }, [])

  return { products, loading, error }
}
