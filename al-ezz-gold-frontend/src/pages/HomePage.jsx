/* ══════════════════════════════════════════════════════════════
   HomePage — Al-Ezz Gold (مجوهرات العز)
══════════════════════════════════════════════════════════════ */

import { useGoldPrices } from '../hooks/useGoldPrices'

// ── Catalogue (exact items, no additions) ──────────────────────
const JEWELRY = {
  id: 'jewelry',
  nameAr: 'الذهب المشغول',
  karat: 21,
  type: 'sell',
  category: 'jewelry',
  noteAr: 'عيار 21 للبيع (من غير مصنعية) — المصنعية تختلف حسب نوع القطعة',
}

const SCRAP = [
  { id: 's21', nameAr: 'الكسر عيار 21', karat: 21, type: 'buy', category: 'scrap' },
  { id: 's18', nameAr: 'الكسر عيار 18', karat: 18, type: 'buy', category: 'scrap' },
  { id: 's14', nameAr: 'الكسر عيار 14', karat: 14, type: 'buy', category: 'scrap' },
]

const COINS = [
  { id: 'c1', nameAr: 'ليرة رشادي ختم سلطة',    karat: 22, type: 'both', category: 'coins', weightG: 7.216 },
  { id: 'c2', nameAr: 'ليرة إنجليزي أصلي',       karat: 22, type: 'both', category: 'coins', weightG: 7.988 },
  { id: 'c3', nameAr: 'ليرة إنجليزي ختم سلطة',  karat: 22, type: 'both', category: 'coins', weightG: 7.988 },
  { id: 'c4', nameAr: 'ليرة إنجليزي ختم سلطة',  karat: 21, type: 'both', category: 'coins', weightG: 7.988 },
]

const SWISS_BARS = [
  { id: 'sw1', nameAr: 'أونصة سويسري باركود عيار 24 وزن 31.1', karat: 24, type: 'both', category: 'bars', weightG: 31.1 },
  { id: 'sw2', nameAr: 'أونصة سويسري 10 غرام سورة الكرسي',    karat: 24, type: 'both', category: 'bars', weightG: 10 },
]

const LOCAL_BARS = [
  { id: 'lb1', nameAr: '31.1 غرام', karat: 24, type: 'both', category: 'bars', weightG: 31.1 },
  { id: 'lb2', nameAr: '20 غرام',   karat: 24, type: 'both', category: 'bars', weightG: 20 },
  { id: 'lb3', nameAr: '5 غرام',    karat: 24, type: 'both', category: 'bars', weightG: 5 },
  { id: 'lb4', nameAr: '1 غرام',    karat: 24, type: 'both', category: 'bars', weightG: 1 },
]

// ── Price formatter ────────────────────────────────────────────
function fmt(v) {
  if (v == null) return null
  return v >= 100
    ? v.toLocaleString('en-US', { maximumFractionDigits: 0 })
    : v.toFixed(2)
}

const CURRENCIES = [
  { code: 'ILS', symbol: '₪' },
  { code: 'USD', symbol: '$'  },
  { code: 'JOD', symbol: 'JD' },
]

// ── Image placeholder ──────────────────────────────────────────
function ImagePlaceholder({ large = false }) {
  return (
    <div
      className={`w-full ${large ? 'aspect-video md:aspect-square' : 'aspect-square'} rounded-lg flex items-center justify-center relative overflow-hidden bg-gray-800`}
      style={{ border: '1px solid rgba(212,175,55,0.10)' }}
    >
      {/* subtle repeating grid */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            'linear-gradient(rgba(212,175,55,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(212,175,55,0.04) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />
      {/* center glyph */}
      <span
        className="relative text-4xl leading-none select-none"
        style={{ color: 'rgba(212,175,55,0.12)' }}
        aria-hidden
      >
        ✦
      </span>
    </div>
  )
}

// ── Price row ──────────────────────────────────────────────────
function PriceRow({ code, symbol, value }) {
  const display = fmt(value)
  return (
    <div className="flex items-center justify-between gap-2">
      <span
        className="text-[11px] font-bold tracking-widest shrink-0"
        style={{ color: 'rgba(156,163,175,0.55)', minWidth: '2.4rem' }}
      >
        {code}
      </span>
      <span className="font-bold tabular-nums text-sm">
        <span className="text-gold text-xs">{symbol}</span>
        {display != null
          ? <span className="ms-1 text-white">{display}</span>
          : <span className="ms-1" style={{ color: 'rgba(255,255,255,0.25)' }}>—</span>
        }
      </span>
    </div>
  )
}

// ── Type badge (شراء / بيع / both) ────────────────────────────
function TypeBadge({ type }) {
  const buy = (
    <span
      key="buy"
      className="text-[10px] font-bold px-2 py-0.5 rounded-md"
      style={{
        background: 'rgba(52,211,153,0.09)',
        border: '1px solid rgba(52,211,153,0.22)',
        color: '#34D399',
      }}
    >شراء</span>
  )
  const sell = (
    <span
      key="sell"
      className="text-[10px] font-bold px-2 py-0.5 rounded-md"
      style={{
        background: 'rgba(212,175,55,0.09)',
        border: '1px solid rgba(212,175,55,0.22)',
        color: '#D4AF37',
      }}
    >بيع</span>
  )
  if (type === 'buy')  return buy
  if (type === 'sell') return sell
  return <div className="flex items-center gap-1">{buy}{sell}</div>
}

// ── Karat badge ────────────────────────────────────────────────
function KaratBadge({ karat }) {
  return <span className="badge-gold">عيار {karat}</span>
}

// ── Gold shimmer line (top of every card) ─────────────────────
function ShimmerLine({ bright = false }) {
  return (
    <div
      className="absolute top-0 inset-x-0 h-[2px]"
      style={{
        background: bright
          ? 'linear-gradient(90deg, transparent, #9C7E1A 20%, #D4AF37 40%, #F1D27A 50%, #D4AF37 60%, #9C7E1A 80%, transparent)'
          : 'linear-gradient(90deg, transparent, #D4AF37 50%, transparent)',
      }}
    />
  )
}

// ── Standard item card ─────────────────────────────────────────
function ItemCard({ item, priceFor }) {
  const p = priceFor ? priceFor(item) : null
  return (
    <div
      className="rounded-xl overflow-hidden flex flex-col transition-all duration-300 hover:scale-105 relative"
      style={{
        background: '#111111',
        border: '1px solid rgba(212,175,55,0.22)',
        boxShadow: '0 0 20px rgba(212,175,55,0.08)',
      }}
    >
      <ShimmerLine />

      {/* image */}
      <div className="p-3 pb-0">
        <ImagePlaceholder />
      </div>

      {/* body */}
      <div className="flex flex-col flex-1 p-4 gap-3">
        {/* karat + type */}
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <KaratBadge karat={item.karat} />
          <TypeBadge type={item.type} />
        </div>

        {/* name */}
        <div className="flex-1">
          <h3
            className="font-bold text-sm leading-snug"
            style={{ color: '#D4AF37' }}
          >
            {item.nameAr}
          </h3>
          {item.noteAr && (
            <p
              className="text-[11px] mt-2 leading-relaxed"
              style={{ color: 'rgba(156,163,175,0.6)' }}
            >
              {item.noteAr}
            </p>
          )}
        </div>

        {/* gold rule */}
        <div
          className="h-px"
          style={{
            background:
              'linear-gradient(90deg, transparent, rgba(212,175,55,0.22), transparent)',
          }}
        />

        {/* prices */}
        <div className="space-y-2">
          <p
            className="text-[9px] font-bold tracking-[0.2em] uppercase mb-1"
            style={{ color: 'rgba(212,175,55,0.3)' }}
          >
            {item.weightG ? 'سعر القطعة' : 'سعر الجرام'}
          </p>
          {CURRENCIES.map(({ code, symbol }) => (
            <PriceRow key={code} code={code} symbol={symbol} value={p?.[code] ?? null} />
          ))}
        </div>
      </div>
    </div>
  )
}

// ── Jewelry hero card (wide, single item) ─────────────────────
function JewelryHeroCard({ item, priceFor }) {
  const p = priceFor ? priceFor(item) : null
  return (
    <div
      className="rounded-xl overflow-hidden transition-all duration-300 hover:scale-[1.015] relative"
      style={{
        background: 'linear-gradient(135deg, #0F0C00 0%, #111 45%, #0F0C00 100%)',
        border: '1px solid rgba(212,175,55,0.30)',
        boxShadow: '0 0 40px rgba(212,175,55,0.12), 0 8px 48px rgba(0,0,0,0.6)',
      }}
    >
      <ShimmerLine bright />

      {/* corner glyph */}
      <span
        className="absolute top-5 end-5 text-6xl leading-none select-none pointer-events-none"
        style={{ color: 'rgba(212,175,55,0.06)' }}
        aria-hidden
      >✦</span>

      <div className="flex flex-col md:flex-row">

        {/* image side */}
        <div className="md:w-72 lg:w-80 shrink-0 p-6 md:pe-0">
          <ImagePlaceholder large />
        </div>

        {/* vertical separator (desktop) */}
        <div
          className="hidden md:block w-px my-8 mx-0 self-stretch"
          style={{ background: 'rgba(212,175,55,0.12)' }}
        />

        {/* horizontal separator (mobile) */}
        <div
          className="md:hidden mx-6 h-px"
          style={{
            background:
              'linear-gradient(90deg, transparent, rgba(212,175,55,0.2), transparent)',
          }}
        />

        {/* content side */}
        <div className="flex-1 p-6 md:px-10 flex flex-col gap-6">

          {/* badges */}
          <div className="flex items-center gap-3 flex-wrap">
            <span className="badge-gold text-sm px-4 py-1.5">عيار {item.karat}</span>
            <TypeBadge type={item.type} />
          </div>

          {/* title */}
          <div>
            <h2
              className="font-bold leading-tight"
              style={{
                fontSize: 'clamp(1.6rem, 4vw, 2.6rem)',
                background:
                  'linear-gradient(135deg, #D4AF37 0%, #F1D27A 50%, #D4AF37 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              {item.nameAr}
            </h2>
            {item.noteAr && (
              <p
                className="text-sm mt-4 leading-loose"
                style={{ color: 'rgba(156,163,175,0.7)', maxWidth: '38ch' }}
              >
                {item.noteAr}
              </p>
            )}
          </div>

          {/* price grid */}
          <div
            className="mt-auto pt-5"
            style={{
              borderTop: '1px solid rgba(212,175,55,0.14)',
            }}
          >
            <p
              className="text-[10px] font-bold tracking-[0.22em] uppercase mb-4"
              style={{ color: 'rgba(212,175,55,0.45)' }}
            >
              الأسعار الحالية — سعر الجرام
            </p>
            <div className="grid grid-cols-3 gap-6">
              {CURRENCIES.map(({ code, symbol }) => {
                const display = fmt(p?.[code] ?? null)
                return (
                  <div key={code}>
                    <p
                      className="text-[10px] font-bold tracking-widest mb-1.5"
                      style={{ color: 'rgba(156,163,175,0.5)' }}
                    >
                      {code}
                    </p>
                    <p className="font-bold text-xl tabular-nums">
                      <span className="text-gold text-sm me-0.5">{symbol}</span>
                      {display != null
                        ? <span className="text-white">{display}</span>
                        : <span style={{ color: 'rgba(255,255,255,0.25)' }}>—</span>
                      }
                    </p>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// ── Section header ─────────────────────────────────────────────
function SectionHeader({ ar, hint }) {
  return (
    <div className="mb-8">
      <div className="flex items-end justify-between gap-4">
        <h2 className="section-title">{ar}</h2>
        {hint && (
          <p
            className="text-xs pb-1 shrink-0"
            style={{ color: 'rgba(156,163,175,0.45)' }}
          >
            {hint}
          </p>
        )}
      </div>
      <div
        className="mt-4 h-px"
        style={{
          background:
            'linear-gradient(to right, rgba(212,175,55,0.55), rgba(212,175,55,0.08) 55%, transparent)',
        }}
      />
    </div>
  )
}

// ── Sub-label (Swiss / Local within Bars) ─────────────────────
function SubLabel({ label }) {
  return (
    <div className="flex items-center gap-3 mb-5">
      <div
        className="h-px flex-1"
        style={{ background: 'rgba(212,175,55,0.10)' }}
      />
      <span
        className="text-[10px] font-bold tracking-[0.22em] uppercase shrink-0"
        style={{ color: 'rgba(212,175,55,0.48)' }}
      >
        {label}
      </span>
      <div
        className="h-px flex-1"
        style={{ background: 'rgba(212,175,55,0.10)' }}
      />
    </div>
  )
}

// ── Section divider ────────────────────────────────────────────
function SectionDivider() {
  return (
    <div className="flex items-center gap-5" aria-hidden>
      <div
        className="flex-1 h-px"
        style={{ background: 'rgba(212,175,55,0.07)' }}
      />
      <span
        style={{
          color: 'rgba(212,175,55,0.18)',
          fontSize: '0.5rem',
          letterSpacing: '0.6em',
        }}
      >
        ✦ ✦ ✦
      </span>
      <div
        className="flex-1 h-px"
        style={{ background: 'rgba(212,175,55,0.07)' }}
      />
    </div>
  )
}

// ══ HomePage ══════════════════════════════════════════════════
export default function HomePage() {
  const { priceFor, loading, error } = useGoldPrices()

  return (
    <div className="min-h-screen bg-background">

      {/* ── Hero ─────────────────────────────────────────────── */}
      <section
        className="relative py-16 md:py-24 text-center overflow-hidden"
        style={{
          background:
            'radial-gradient(ellipse 85% 55% at 50% -15%, rgba(212,175,55,0.13) 0%, transparent 65%), #0B0B0B',
        }}
      >
        <span
          className="absolute top-6 start-6 text-4xl leading-none select-none pointer-events-none"
          style={{ color: 'rgba(212,175,55,0.07)' }}
          aria-hidden
        >✦</span>
        <span
          className="absolute top-6 end-6 text-4xl leading-none select-none pointer-events-none"
          style={{ color: 'rgba(212,175,55,0.07)' }}
          aria-hidden
        >✦</span>

        {/* live badge */}
        <div
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-7"
          style={{
            background: 'rgba(212,175,55,0.07)',
            border: '1px solid rgba(212,175,55,0.2)',
          }}
        >
          <span
            className={`w-1.5 h-1.5 rounded-full animate-pulse ${loading ? 'bg-yellow-400' : error ? 'bg-red-400' : 'bg-emerald-400'}`}
          />
          <span
            className="text-xs font-bold tracking-[0.18em]"
            style={{ color: 'rgba(212,175,55,0.75)' }}
          >
            {loading ? 'جاري التحميل…' : error ? 'خطأ في التحميل' : 'مباشر · LIVE'}
          </span>
        </div>

        {/* title */}
        <h1
          className="font-bold leading-tight px-4"
          style={{
            fontSize: 'clamp(2rem, 6vw, 4.25rem)',
            background:
              'linear-gradient(135deg, #9C7E1A 0%, #D4AF37 35%, #F1D27A 65%, #D4AF37 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}
        >
          أسعار الذهب المباشرة
        </h1>

        {/* brand */}
        <p
          className="mt-3 font-semibold tracking-[0.32em]"
          style={{
            fontSize: 'clamp(0.8rem, 2vw, 1rem)',
            color: 'rgba(212,175,55,0.38)',
          }}
        >
          مجوهرات العز
        </p>

        <div
          className="absolute bottom-0 inset-x-0 h-px"
          style={{
            background:
              'linear-gradient(90deg, transparent, rgba(212,175,55,0.22), transparent)',
          }}
        />
      </section>

      {/* ── Main content ───────────────────────────────────────── */}
      <div className="max-w-6xl mx-auto px-4 md:px-8 pt-12 pb-24 space-y-20">

        {/* ═══ 1. المشغول ════════════════════════════════════════ */}
        <section>
          <SectionHeader ar="المشغولات الذهبية" hint="عيار 21" />
          <JewelryHeroCard item={JEWELRY} priceFor={priceFor} />
        </section>

        <SectionDivider />

        {/* ═══ 2. الكسر ══════════════════════════════════════════ */}
        <section>
          <SectionHeader ar="الذهب الكسر" hint="شراء فقط" />
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {SCRAP.map(item => <ItemCard key={item.id} item={item} priceFor={priceFor} />)}
          </div>
        </section>

        <SectionDivider />

        {/* ═══ 3. الليرات ════════════════════════════════════════ */}
        <section>
          <SectionHeader ar="الليرات الذهبية" hint="شراء وبيع" />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
            {COINS.map(item => <ItemCard key={item.id} item={item} priceFor={priceFor} />)}
          </div>
        </section>

        <SectionDivider />

        {/* ═══ 4. الأونصات ═══════════════════════════════════════ */}
        <section>
          <SectionHeader ar="الأونصات الذهبية" hint="عيار 24 — شراء وبيع" />

          {/* Swiss */}
          <SubLabel label="أونصات سويسري" />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-10">
            {SWISS_BARS.map(item => <ItemCard key={item.id} item={item} priceFor={priceFor} />)}
          </div>

          {/* Local */}
          <SubLabel label="أونصات محلية" />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
            {LOCAL_BARS.map(item => <ItemCard key={item.id} item={item} priceFor={priceFor} />)}
          </div>
        </section>

      </div>

      {/* ── Footer ─────────────────────────────────────────────── */}
      <footer
        className="py-8 text-center"
        style={{ borderTop: '1px solid rgba(212,175,55,0.08)' }}
      >
        <div className="flex items-center justify-center gap-2.5 mb-1.5">
          <span
            className="w-1.5 h-1.5 rotate-45 inline-block"
            style={{ background: '#D4AF37', opacity: 0.3 }}
          />
          <p
            className="text-xs tracking-widest"
            style={{ color: 'rgba(255,255,255,0.18)' }}
          >
            © {new Date().getFullYear()} مجوهرات العز
          </p>
          <span
            className="w-1.5 h-1.5 rotate-45 inline-block"
            style={{ background: '#D4AF37', opacity: 0.3 }}
          />
        </div>
        <p
          className="text-[10px]"
          style={{ color: 'rgba(255,255,255,0.1)' }}
        >
          الأسعار تقديرية — يرجى التواصل للتأكيد
        </p>
      </footer>

    </div>
  )
}
