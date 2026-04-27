import { useTranslation } from 'react-i18next'

const CURRENCIES = [
  { code: 'ILS' },
  { code: 'USD' },
  { code: 'JOD' },
]

/* ── Price Row ──────────────────────────────────────────── */
function PriceRow({ code, value, isLarge }) {
  const { t } = useTranslation()
  const symbol = t(`currency.symbol.${code}`)
  const label  = t(`currency.${code}`)

  return (
    <div className="flex items-center justify-between gap-4">
      <div className="flex items-center gap-2">
        <span
          className="text-xs font-bold tracking-widest text-text-muted"
          style={{ minWidth: '2.8rem' }}
        >
          {code}
        </span>
        <span className="text-text-muted/40 text-xs hidden sm:inline">{label}</span>
      </div>
      <span className={`font-bold tabular-nums tracking-tight ${isLarge ? 'text-xl' : 'text-base'}`}>
        <span className="text-gold">{symbol}</span>
        <span className="text-text ms-1">
          {value != null ? value.toLocaleString() : '—'}
        </span>
      </span>
    </div>
  )
}

/* ── GoldCard (default) ─────────────────────────────────── */
function DefaultCard({ item, prices }) {
  const { t, i18n } = useTranslation()
  const isAr = i18n.language === 'ar'

  const name     = isAr ? item.nameAr : item.nameEn
  const note     = isAr ? item.noteAr : item.noteEn
  const isPerGram = item.weightG === null
  const karatKey  = `k${item.karat}`

  return (
    <div className="card card-hover relative overflow-hidden flex flex-col h-full">
      {/* Gold shimmer line */}
      <div
        className="absolute top-0 inset-x-0 h-[2px]"
        style={{ background: 'linear-gradient(90deg, transparent, #D4AF37 50%, transparent)' }}
      />

      <div className="flex flex-col flex-1 p-5 gap-4 pt-6">
        {/* Header: karat badge + unit label */}
        <div className="flex items-center justify-between">
          <span className="badge-gold">{t(`gold.karat.${karatKey}`)}</span>
          <span className="text-text-muted text-xs">
            {isPerGram ? t('gold.perGram') : t('gold.perPiece')}
          </span>
        </div>

        {/* Name & note */}
        <div className="flex-1">
          <h3 className="text-gold font-bold text-base leading-snug">{name}</h3>
          {note && (
            <p className="text-text-muted text-xs mt-2 leading-relaxed">{note}</p>
          )}
        </div>

        {/* Divider */}
        <div
          className="h-px opacity-30"
          style={{ background: 'linear-gradient(90deg, transparent, #D4AF37, transparent)' }}
        />

        {/* Prices */}
        <div className="space-y-2.5">
          {CURRENCIES.map(({ code }) => (
            <PriceRow key={code} code={code} value={prices?.[code]} isLarge={false} />
          ))}
        </div>
      </div>
    </div>
  )
}

/* ── GoldCard (large — jewelry hero) ───────────────────── */
function LargeCard({ item, prices }) {
  const { t, i18n } = useTranslation()
  const isAr = i18n.language === 'ar'

  const name     = isAr ? item.nameAr : item.nameEn
  const note     = isAr ? item.noteAr : item.noteEn
  const karatKey = `k${item.karat}`

  return (
    <div className="card card-hover relative overflow-hidden">
      {/* Gold shimmer line */}
      <div
        className="absolute top-0 inset-x-0 h-[2px]"
        style={{ background: 'linear-gradient(90deg, transparent, #D4AF37 40%, #F1D27A 60%, transparent)' }}
      />

      {/* Subtle corner ornament */}
      <div
        className="absolute top-4 end-4 text-gold/15 text-5xl leading-none select-none pointer-events-none"
        aria-hidden
      >
        ✦
      </div>

      <div className="p-8 pt-10 flex flex-col md:flex-row gap-8">
        {/* Left: identity */}
        <div className="flex-1 flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <span className="badge-gold text-sm px-4 py-1">{t(`gold.karat.${karatKey}`)}</span>
            <span className="text-gold/60 text-sm">{t('gold.perGram')}</span>
          </div>
          <div>
            <h2 className="text-gold font-bold text-3xl leading-snug">{name}</h2>
            {note && (
              <p className="text-text-muted text-sm mt-3 leading-relaxed max-w-md">{note}</p>
            )}
          </div>
          <p className="text-text-muted/50 text-xs mt-auto">{t('gold.perGramNote')}</p>
        </div>

        {/* Right: prices */}
        <div className="md:min-w-64 flex flex-col gap-4 md:border-s md:border-gold/15 md:ps-8">
          <p className="text-text-muted text-xs tracking-widest uppercase">
            {t('gold.pricesTitle')}
          </p>
          <div className="space-y-4">
            {CURRENCIES.map(({ code }) => (
              <PriceRow key={code} code={code} value={prices?.[code]} isLarge />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

/* ── Public export ──────────────────────────────────────── */
export default function GoldCard({ item, prices, size = 'default', className = '' }) {
  if (size === 'large') return <LargeCard item={item} prices={prices} />
  return (
    <div className={className}>
      <DefaultCard item={item} prices={prices} />
    </div>
  )
}
