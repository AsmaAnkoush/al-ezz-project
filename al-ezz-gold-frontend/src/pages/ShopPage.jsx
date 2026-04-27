import { useState, useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import ProductCard from '../components/ProductCard'
import { useProducts } from '../hooks/useProducts'
import { KARATS, PRODUCT_CATEGORIES, WEIGHT_RANGES } from '../data/shopProducts'

/* ── Skeleton card ──────────────────────────────────────── */
function SkeletonCard() {
  return (
    <div className="card overflow-hidden animate-pulse">
      <div className="w-full aspect-[4/3] bg-gold/5" />
      <div className="p-4 space-y-3">
        <div className="flex gap-2">
          <div className="h-5 bg-gold/10 rounded-full w-12" />
          <div className="h-5 bg-gold/10 rounded-full w-16" />
        </div>
        <div className="h-4 bg-gold/10 rounded w-3/4" />
        <div className="h-3 bg-gold/10 rounded w-full" />
        <div className="h-3 bg-gold/10 rounded w-4/5" />
        <div className="pt-2 border-t border-gold/5 space-y-2">
          {[1, 2, 3].map(i => (
            <div key={i} className="flex justify-between">
              <div className="h-3 bg-gold/10 rounded w-8" />
              <div className="h-3 bg-gold/10 rounded w-16" />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

/* ── Filter chip ────────────────────────────────────────── */
function FilterChip({ label, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`
        px-3 py-1.5 rounded-full text-xs font-semibold border
        transition-all duration-200 cursor-pointer
        ${active
          ? 'bg-gold text-background border-gold'
          : 'bg-transparent text-text-muted border-gold/20 hover:border-gold/50 hover:text-gold'
        }
      `}
    >
      {label}
    </button>
  )
}

function FilterSection({ title, children }) {
  return (
    <div className="space-y-3">
      <h3 className="text-gold/55 text-xs font-bold tracking-[0.12em] uppercase">{title}</h3>
      {children}
    </div>
  )
}

function SearchIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  )
}

/* ── ShopPage ───────────────────────────────────────────── */
export default function ShopPage() {
  const { t, i18n } = useTranslation()
  const isAr = i18n.language === 'ar'

  const { products, loading, error } = useProducts()

  const [query,         setQuery        ] = useState('')
  const [selKarats,     setSelKarats    ] = useState([])
  const [selCategories, setSelCategories] = useState([])
  const [selWeight,     setSelWeight    ] = useState('all')
  const [filtersOpen,   setFiltersOpen  ] = useState(false)

  const toggleKarat    = (k) => setSelKarats(prev =>
    prev.includes(k) ? prev.filter(x => x !== k) : [...prev, k])
  const toggleCategory = (c) => setSelCategories(prev =>
    prev.includes(c) ? prev.filter(x => x !== c) : [...prev, c])

  const hasFilters  = selKarats.length > 0 || selCategories.length > 0 || selWeight !== 'all'
  const activeCount = selKarats.length + selCategories.length + (selWeight !== 'all' ? 1 : 0)

  const clearAll = () => {
    setSelKarats([])
    setSelCategories([])
    setSelWeight('all')
    setQuery('')
  }

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return products.filter(item => {
      if (q) {
        const hit = item.nameAr?.includes(query.trim()) ||
          item.nameEn?.toLowerCase().includes(q) ||
          item.descAr?.includes(query.trim()) ||
          item.descEn?.toLowerCase().includes(q)
        if (!hit) return false
      }
      if (selKarats.length     > 0 && !selKarats.includes(item.karat))        return false
      if (selCategories.length > 0 && !selCategories.includes(item.category)) return false
      if (selWeight !== 'all' && item.weightG != null) {
        const range = WEIGHT_RANGES.find(r => r.key === selWeight)
        if (range && (item.weightG < range.min || item.weightG >= range.max)) return false
      }
      return true
    })
  }, [products, query, selKarats, selCategories, selWeight])

  const filterPanel = (
    <div className="space-y-7">
      <FilterSection title={t('shop.karat')}>
        <div className="flex flex-wrap gap-2">
          {KARATS.map(k => (
            <FilterChip key={k} label={`${k}K`} active={selKarats.includes(k)}
              onClick={() => toggleKarat(k)} />
          ))}
        </div>
      </FilterSection>

      <FilterSection title={t('shop.category')}>
        <div className="flex flex-wrap gap-2">
          {PRODUCT_CATEGORIES.map(cat => (
            <FilterChip key={cat.key}
              label={isAr ? cat.labelAr : cat.labelEn}
              active={selCategories.includes(cat.key)}
              onClick={() => toggleCategory(cat.key)} />
          ))}
        </div>
      </FilterSection>

      <FilterSection title={t('shop.weight')}>
        <div className="flex flex-wrap gap-2">
          {WEIGHT_RANGES.map(r => (
            <FilterChip key={r.key}
              label={isAr ? r.labelAr : r.labelEn}
              active={selWeight === r.key}
              onClick={() => setSelWeight(r.key)} />
          ))}
        </div>
      </FilterSection>

      {(hasFilters || query) && (
        <button onClick={clearAll} className="btn-gold-outline text-xs w-full">
          {t('shop.clearFilters')}
        </button>
      )}
    </div>
  )

  return (
    <div className="min-h-screen bg-background">

      <div
        className="relative py-10 text-center border-b border-gold/10 overflow-hidden"
        style={{
          background: 'radial-gradient(ellipse 50% 80% at 50% -20%, rgba(212,175,55,0.06) 0%, transparent 70%)',
        }}
      >
        <h1 className="section-title text-4xl">{t('shop.title')}</h1>
        {error && (
          <p className="text-amber-500/70 text-xs mt-1">{t('common.offlineNote')}</p>
        )}
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 py-8">

        {/* Search */}
        <div className="relative mb-5">
          <span className="absolute start-4 top-1/2 -translate-y-1/2 text-gold/40 pointer-events-none">
            <SearchIcon />
          </span>
          <input type="text" value={query} onChange={e => setQuery(e.target.value)}
            placeholder={t('shop.search')} className="input-gold ps-11 pe-10 text-sm w-full" />
          {query && (
            <button onClick={() => setQuery('')} aria-label="Clear search"
              className="absolute end-4 top-1/2 -translate-y-1/2 text-text-muted hover:text-gold text-lg leading-none transition-colors">
              ×
            </button>
          )}
        </div>

        {/* Mobile filter toggle */}
        <div className="flex items-center gap-3 mb-5 lg:hidden">
          <button onClick={() => setFiltersOpen(v => !v)}
            className="btn-gold-outline text-xs flex items-center gap-2">
            <span>{filtersOpen ? t('shop.hideFilters') : t('shop.showFilters')}</span>
            {activeCount > 0 && <span className="badge-gold">{activeCount}</span>}
          </button>
          <span className="text-text-muted/50 text-xs">{filtered.length} {t('shop.results')}</span>
        </div>

        {filtersOpen && (
          <div className="lg:hidden card p-5 mb-6">{filterPanel}</div>
        )}

        <div className="flex gap-8 items-start">
          {/* Sidebar */}
          <aside className="hidden lg:block w-56 shrink-0">
            <div className="sticky card p-5" style={{ top: '5rem' }}>{filterPanel}</div>
          </aside>

          {/* Products */}
          <div className="flex-1 min-w-0">
            <p className="hidden lg:block text-text-muted/60 text-xs mb-5">
              {loading ? '…' : `${filtered.length} ${t('shop.results')}`}
            </p>

            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                {Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)}
              </div>
            ) : filtered.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-28 gap-4 text-center">
                <span className="text-5xl opacity-30">🔍</span>
                <p className="text-text-muted font-semibold">{t('shop.noResults')}</p>
                <p className="text-text-muted/50 text-sm">{t('shop.noResultsHint')}</p>
                {(hasFilters || query) && (
                  <button onClick={clearAll} className="btn-gold-outline text-xs mt-2">
                    {t('shop.clearFilters')}
                  </button>
                )}
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                {filtered.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
