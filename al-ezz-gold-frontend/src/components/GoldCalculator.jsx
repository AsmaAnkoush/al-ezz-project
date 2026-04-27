import { useState, useMemo } from 'react'
import { useTranslation } from 'react-i18next'

/*
 * Dummy base rates per gram of 24K gold.
 * Replace these with live values from the backend API when ready.
 */
const BASE_24K = { ILS: 357, USD: 96, JOD: 68 }

const KARATS = [14, 18, 21, 22, 24]

const CURRENCIES = [
  { code: 'ILS', symbolKey: 'ILS' },
  { code: 'USD', symbolKey: 'USD' },
  { code: 'JOD', symbolKey: 'JOD' },
]

/* ── KaratButton ────────────────────────────────────────── */
function KaratButton({ value, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`
        flex-1 py-2 rounded-lg text-sm font-bold border transition-all duration-200
        ${active
          ? 'bg-gold text-background border-gold shadow-[0_0_14px_rgba(212,175,55,0.35)]'
          : 'bg-transparent text-text-muted border-gold/20 hover:border-gold/50 hover:text-gold'
        }
      `}
    >
      {value}K
    </button>
  )
}

/* ── GoldCalculator ─────────────────────────────────────── */
export default function GoldCalculator() {
  const { t } = useTranslation()

  const [weight, setWeight] = useState('')
  const [karat,  setKarat ] = useState(21)

  const prices = useMemo(() => {
    const w = parseFloat(weight)
    if (!w || w <= 0) return null
    const factor = karat / 24
    return {
      ILS: Math.round(w * factor * BASE_24K.ILS),
      USD: Math.round(w * factor * BASE_24K.USD),
      JOD: Math.round(w * factor * BASE_24K.JOD),
    }
  }, [weight, karat])

  return (
    <div className="card relative overflow-hidden">

      {/* Gold shimmer line */}
      <div
        className="absolute top-0 inset-x-0 h-[2px]"
        style={{
          background:
            'linear-gradient(90deg, transparent, #D4AF37 40%, #F1D27A 60%, transparent)',
        }}
      />

      <div className="p-6 md:p-8 pt-8">

        {/* Title */}
        <div className="flex items-center gap-3 mb-7">
          <span
            className="w-2 h-2 bg-gold rotate-45 shrink-0"
            style={{ boxShadow: '0 0 8px rgba(212,175,55,0.7)' }}
          />
          <h2 className="text-gold font-bold text-xl tracking-wide">
            {t('calc.title')}
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8">

          {/* ── Left: inputs ──────────────────────────── */}
          <div className="space-y-6">

            {/* Weight */}
            <div className="space-y-2">
              <label className="text-text-muted text-xs font-semibold tracking-widest uppercase">
                {t('calc.weight')}
              </label>
              <div className="relative">
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                  placeholder={t('calc.weightPlaceholder')}
                  className="input-gold w-full pe-16 text-lg font-semibold"
                />
                <span className="absolute end-4 top-1/2 -translate-y-1/2 text-gold/50 text-sm font-medium pointer-events-none">
                  {t('calc.weightUnit')}
                </span>
              </div>
            </div>

            {/* Karat */}
            <div className="space-y-2">
              <label className="text-text-muted text-xs font-semibold tracking-widest uppercase">
                {t('calc.karat')}
              </label>
              <div className="flex gap-2">
                {KARATS.map((k) => (
                  <KaratButton
                    key={k}
                    value={k}
                    active={karat === k}
                    onClick={() => setKarat(k)}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* ── Right: result ─────────────────────────── */}
          <div className="flex flex-col">
            <span className="text-text-muted text-xs font-semibold tracking-widest uppercase mb-3">
              {t('calc.result')}
            </span>

            <div
              className="flex-1 rounded-xl p-5 flex flex-col justify-center gap-4"
              style={{
                background: prices
                  ? 'linear-gradient(135deg, #141000 0%, #1A1A1A 100%)'
                  : 'rgba(255,255,255,0.02)',
                border: prices
                  ? '1px solid rgba(212,175,55,0.35)'
                  : '1px solid rgba(255,255,255,0.05)',
                boxShadow: prices
                  ? '0 0 24px rgba(212,175,55,0.1), inset 0 1px 0 rgba(212,175,55,0.08)'
                  : 'none',
                transition: 'all 0.3s ease',
              }}
            >
              {prices ? (
                CURRENCIES.map(({ code }) => {
                  const symbol = { ILS: '₪', USD: '$', JOD: 'JD' }[code]
                  return (
                    <div key={code} className="flex items-center justify-between">
                      <span className="text-text-muted/70 text-xs font-bold tracking-widest">
                        {code}
                      </span>
                      <span className="text-xl font-bold tabular-nums">
                        <span className="text-gold">{symbol}</span>
                        <span className="text-text ms-1.5">
                          {prices[code].toLocaleString()}
                        </span>
                      </span>
                    </div>
                  )
                })
              ) : (
                <p className="text-text-muted/40 text-sm text-center">
                  {t('calc.enterWeight')}
                </p>
              )}
            </div>

            <p className="text-text-muted/35 text-xs mt-3 leading-relaxed">
              {t('calc.hint')}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
