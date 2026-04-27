import { useTranslation } from 'react-i18next'

const CURRENCIES = ['ILS', 'USD', 'JOD']

const CAT_ICONS = {
  jewelry: '💍',
  coins:   '🪙',
  bars:    '🏅',
  scrap:   '⚖️',
}

/* ── Image placeholder ──────────────────────────────────── */
function ProductImage({ category }) {
  return (
    <div
      className="w-full aspect-[4/3] relative overflow-hidden flex items-center justify-center shrink-0"
      style={{ background: 'linear-gradient(145deg, #0A0A0A 0%, #161616 50%, #0A0A0A 100%)' }}
    >
      {/* Radial glow */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 55% 55% at 50% 50%, rgba(212,175,55,0.08) 0%, transparent 70%)',
        }}
      />
      {/* Subtle dot grid */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(circle, rgba(212,175,55,0.12) 1px, transparent 1px)',
          backgroundSize: '22px 22px',
          opacity: 0.35,
        }}
      />
      {/* Icon */}
      <span
        className="text-5xl relative z-10"
        style={{ filter: 'drop-shadow(0 0 10px rgba(212,175,55,0.35))' }}
      >
        {CAT_ICONS[category] ?? '✦'}
      </span>
    </div>
  )
}

/* ── ProductCard ────────────────────────────────────────── */
export default function ProductCard({ product }) {
  const { t, i18n } = useTranslation()
  const isAr = i18n.language === 'ar'

  const name     = isAr ? product.nameAr : product.nameEn
  const desc     = isAr ? product.descAr : product.descEn
  const karatKey = `k${product.karat}`
  const isPerGram = product.weightG === null

  const catLabel = {
    jewelry: t('shop.catJewelry'),
    coins:   t('shop.catCoins'),
    bars:    t('shop.catBars'),
    scrap:   t('shop.catScrap'),
  }[product.category]

  return (
    <article className="card card-hover flex flex-col h-full overflow-hidden">

      {/* Top shimmer line */}
      <div
        className="h-[2px] shrink-0"
        style={{
          background:
            'linear-gradient(90deg, transparent, #D4AF37 50%, transparent)',
        }}
      />

      {/* Product image */}
      <ProductImage category={product.category} />

      {/* Content */}
      <div className="flex flex-col flex-1 p-4 gap-3">

        {/* Badges row */}
        <div className="flex items-center gap-2 flex-wrap">
          <span className="badge-gold">{t(`gold.karat.${karatKey}`)}</span>
          <span className="border border-gold/18 text-text-muted/60 text-xs rounded-full px-2 py-0.5">
            {catLabel}
          </span>
          {product.weightG != null && (
            <span className="text-text-muted/45 text-xs ms-auto">
              {product.weightG}g
            </span>
          )}
        </div>

        {/* Name */}
        <h3 className="text-gold font-bold text-sm leading-snug">{name}</h3>

        {/* Description — 2-line clamp */}
        <p
          className="text-text-muted text-xs leading-relaxed overflow-hidden"
          style={{
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
          }}
        >
          {desc}
        </p>

        {/* Push prices to bottom */}
        <div className="mt-auto space-y-1.5 pt-3 border-t border-gold/10">
          {isPerGram && (
            <p className="text-gold/40 text-xs mb-2">{t('gold.perGram')}</p>
          )}
          {CURRENCIES.map((code) => {
            const symbol = t(`currency.symbol.${code}`)
            const value  = product.prices?.[code]
            return (
              <div key={code} className="flex items-center justify-between">
                <span className="text-text-muted/60 text-xs tracking-widest font-medium">
                  {code}
                </span>
                <span className="text-sm font-bold tabular-nums">
                  <span className="text-gold">{symbol}</span>
                  <span className="text-text ms-1">
                    {value != null ? value.toLocaleString() : '—'}
                  </span>
                </span>
              </div>
            )
          })}
        </div>
      </div>
    </article>
  )
}
