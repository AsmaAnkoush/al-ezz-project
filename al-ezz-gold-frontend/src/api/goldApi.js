async function get(path) {
  const res = await fetch(path)
  if (!res.ok) throw new Error(`${path} → ${res.status}`)
  return res.json()
}

/** Per-gram prices by karat: { 24: { ILS, USD, JOD }, 21: {...}, ... } */
export const fetchPrices = () => get('/api/prices')

/** Active products from the database. Returns [] when none are configured. */
export const fetchProducts = () => get('/api/products')

/** Currency exchange rates: { "USD_ILS": 3.72, "USD_JOD": 0.71, ... } */
export const fetchCurrency = () => get('/api/currency')
