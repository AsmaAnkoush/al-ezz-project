import { useTranslation } from 'react-i18next'
import { useGoldPrices } from '../hooks/useGoldPrices'

const KARATS     = [24, 22, 21, 18, 14]
const CURRENCIES = ['ILS', 'USD', 'JOD']

function SkeletonRow() {
  return (
    <div className="grid grid-cols-4 px-5 py-4 border-b border-gold/8 animate-pulse">
      <div className="h-5 bg-gold/10 rounded-full w-16" />
      {[1, 2, 3].map(i => <div key={i} className="h-5 bg-gold/10 rounded w-20 mx-auto" />)}
    </div>
  )
}

export default function PricesPage() {
  const { t }                      = useTranslation()
  const { prices, loading, error } = useGoldPrices()

  return (
    <div className="min-h-screen bg-background">

      {/* Header */}
      <div
        className="py-10 text-center border-b border-gold/10"
        style={{
          background:
            'radial-gradient(ellipse 50% 80% at 50% -20%, rgba(212,175,55,0.06) 0%, transparent 70%)',
        }}
      >
        <h1 className="section-title text-4xl">{t('gold.pricesTitle')}</h1>
        {error && (
          <p className="text-amber-500/60 text-xs mt-2">{t('common.offlineNote')}</p>
        )}
      </div>

      <div className="max-w-3xl mx-auto px-4 py-10">

        {/* Per-gram price table */}
        <div className="card overflow-hidden">

          {/* Column headers */}
          <div className="grid grid-cols-4 px-5 py-3 bg-gold/5 border-b border-gold/15">
            <span className="text-gold/55 text-xs font-bold tracking-widest uppercase">
              {t('gold.karat.label')}
            </span>
            {CURRENCIES.map(c => (
              <span key={c} className="text-gold/55 text-xs font-bold tracking-widest uppercase text-center">
                {c}
              </span>
            ))}
          </div>

          {/* Rows */}
          {loading
            ? KARATS.map(k => <SkeletonRow key={k} />)
            : KARATS.map((k, idx) => {
                const pg = prices?.[k]
                return (
                  <div
                    key={k}
                    className={`grid grid-cols-4 items-center px-5 py-4 transition-colors hover:bg-gold/3 ${
                      idx < KARATS.length - 1 ? 'border-b border-gold/8' : ''
                    }`}
                  >
                    {/* Karat */}
                    <span className="badge-gold w-fit">{t(`gold.karat.k${k}`)}</span>

                    {/* Prices */}
                    {CURRENCIES.map(c => (
                      <div key={c} className="text-center">
                        {pg ? (
                          <>
                            <p className="text-text font-bold tabular-nums text-sm">
                              <span className="text-gold">{t(`currency.symbol.${c}`)}</span>
                              {' '}
                              {Number(pg[c]).toLocaleString(undefined, {
                                minimumFractionDigits: 2,
                                maximumFractionDigits: 2,
                              })}
                            </p>
                            <p className="text-text-muted/50 text-[10px] mt-0.5">
                              {t('gold.perGram')}
                            </p>
                          </>
                        ) : (
                          <span className="text-text-muted/40">—</span>
                        )}
                      </div>
                    ))}
                  </div>
                )
              })
          }
        </div>

        {/* Note */}
        <p className="text-text-muted/40 text-xs text-center mt-6">
          {t('calc.hint')}
        </p>
      </div>
    </div>
  )
}
