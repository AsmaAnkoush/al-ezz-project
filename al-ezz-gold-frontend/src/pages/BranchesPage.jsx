import { useTranslation } from 'react-i18next'

/* ─── Branch data ───────────────────────────────────────── */
const BRANCHES = [
  {
    id: 'jerusalem',
    nameAr: 'مجوهرات العز — القدس',
    nameEn: 'Al-Ezz Jewelry – Jerusalem',
    cityAr: 'القدس',
    cityEn: 'Jerusalem',
    addressAr: 'البلدة القديمة، القدس',
    addressEn: 'Old City, Jerusalem',
    phone: '+972 2 628 1234',
    phoneHref: 'tel:+97226281234',
    whatsapp: '+972 50 628 1234',
    whatsappHref: 'https://wa.me/972506281234',
    mapsHref: 'https://maps.google.com/?q=مجوهرات+العز+القدس',
  },
  {
    id: 'beit-jala',
    nameAr: 'مجوهرات إزمير — بيت جالا',
    nameEn: 'Izmir Jewelry – Beit Jala',
    cityAr: 'بيت جالا',
    cityEn: 'Beit Jala',
    addressAr: 'الشارع الرئيسي، بيت جالا',
    addressEn: 'Main Street, Beit Jala',
    phone: '+970 2 274 5678',
    phoneHref: 'tel:+97022745678',
    whatsapp: '+970 59 274 5678',
    whatsappHref: 'https://wa.me/970592745678',
    mapsHref: 'https://maps.google.com/?q=مجوهرات+إزمير+بيت+جالا',
  },
]

/* ── SVG Icons ──────────────────────────────────────────── */
const PhoneIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81 19.79 19.79 0 01.01 1.18 2 2 0 012 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 7.91a16 16 0 006.18 6.18l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
  </svg>
)

const WhatsAppIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884"/>
  </svg>
)

const MapPinIcon = ({ size = 15 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/>
    <circle cx="12" cy="10" r="3"/>
  </svg>
)

const ClockIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/>
    <polyline points="12 6 12 12 16 14"/>
  </svg>
)

const ExternalIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/>
    <polyline points="15 3 21 3 21 9"/>
    <line x1="10" y1="14" x2="21" y2="3"/>
  </svg>
)

/* ── Map Placeholder ────────────────────────────────────── */
function MapPlaceholder({ cityAr, cityEn, mapsHref }) {
  const { i18n } = useTranslation()
  const city = i18n.language === 'ar' ? cityAr : cityEn

  return (
    <div
      className="relative w-full overflow-hidden rounded-xl"
      style={{
        height: '220px',
        background: '#090909',
        border: '1px solid rgba(212,175,55,0.18)',
      }}
    >
      {/* Map grid lines */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `
            linear-gradient(rgba(212,175,55,0.055) 1px, transparent 1px),
            linear-gradient(90deg, rgba(212,175,55,0.055) 1px, transparent 1px)
          `,
          backgroundSize: '36px 36px',
        }}
      />

      {/* Diagonal accent lines (street-like) */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: `
            linear-gradient(45deg, transparent 45%, rgba(212,175,55,0.08) 45%, rgba(212,175,55,0.08) 55%, transparent 55%),
            linear-gradient(-45deg, transparent 45%, rgba(212,175,55,0.05) 45%, rgba(212,175,55,0.05) 55%, transparent 55%)
          `,
          backgroundSize: '72px 72px',
        }}
      />

      {/* Radial vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 70% 70% at 50% 50%, transparent 25%, rgba(9,9,9,0.85) 100%)',
        }}
      />

      {/* Pin + label */}
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 z-10">
        {/* Pulsing pin */}
        <div className="relative flex items-center justify-center">
          <div
            className="absolute w-12 h-12 rounded-full bg-gold/20 animate-ping"
            style={{ animationDuration: '2.4s' }}
          />
          <div
            className="absolute w-8 h-8 rounded-full bg-gold/15 animate-ping"
            style={{ animationDuration: '2.4s', animationDelay: '0.4s' }}
          />
          <div
            className="relative w-10 h-10 rounded-full bg-gold flex items-center justify-center z-10"
            style={{
              boxShadow: '0 0 24px rgba(212,175,55,0.6), 0 0 8px rgba(212,175,55,0.4)',
            }}
          >
            <MapPinIcon size={18} />
          </div>
        </div>

        {/* City label */}
        <span
          className="text-gold font-bold text-sm tracking-wide px-4 py-1 rounded-full"
          style={{
            background: 'rgba(9,9,9,0.75)',
            border: '1px solid rgba(212,175,55,0.3)',
            backdropFilter: 'blur(4px)',
          }}
        >
          {city}
        </span>
      </div>

      {/* Google Maps link overlay (bottom strip) */}
      <a
        href={mapsHref}
        target="_blank"
        rel="noreferrer"
        className="absolute bottom-0 inset-x-0 flex items-center justify-center gap-2 py-2.5
                   text-gold/70 text-xs font-medium hover:text-gold transition-colors duration-200"
        style={{
          background: 'linear-gradient(0deg, rgba(9,9,9,0.95) 0%, rgba(9,9,9,0.6) 100%)',
        }}
      >
        <MapPinIcon size={12} />
        <span>Google Maps</span>
        <ExternalIcon />
      </a>
    </div>
  )
}

/* ── BranchCard ─────────────────────────────────────────── */
function BranchCard({ branch }) {
  const { t, i18n } = useTranslation()
  const isAr = i18n.language === 'ar'

  const name    = isAr ? branch.nameAr    : branch.nameEn
  const address = isAr ? branch.addressAr : branch.addressEn

  return (
    <article className="card relative overflow-hidden flex flex-col">

      {/* Top shimmer */}
      <div
        className="absolute top-0 inset-x-0 h-[2px]"
        style={{
          background:
            'linear-gradient(90deg, transparent, #D4AF37 40%, #F1D27A 60%, transparent)',
        }}
      />

      <div className="flex flex-col gap-5 p-6 pt-8 flex-1">

        {/* Branch name */}
        <div>
          <h2 className="text-gold font-bold text-xl leading-snug">{name}</h2>
          <div className="flex items-center gap-1.5 mt-2">
            <span className="text-gold/50"><MapPinIcon size={13} /></span>
            <span className="text-text-muted/70 text-xs">
              {isAr ? branch.cityAr : branch.cityEn}
            </span>
          </div>
        </div>

        {/* Map placeholder */}
        <MapPlaceholder
          cityAr={branch.cityAr}
          cityEn={branch.cityEn}
          mapsHref={branch.mapsHref}
        />

        {/* Info rows */}
        <div className="space-y-3">
          {/* Address */}
          <div className="flex items-start gap-3">
            <span className="text-gold/50 mt-0.5 shrink-0"><MapPinIcon size={14} /></span>
            <span className="text-text-muted text-sm">{address}</span>
          </div>

          {/* Phone */}
          <div className="flex items-center gap-3">
            <span className="text-gold/50 shrink-0"><PhoneIcon /></span>
            <a
              href={branch.phoneHref}
              className="text-text-muted text-sm hover:text-gold transition-colors duration-200 tabular-nums"
              dir="ltr"
            >
              {branch.phone}
            </a>
          </div>

          {/* WhatsApp */}
          <div className="flex items-center gap-3">
            <span className="text-gold/50 shrink-0"><WhatsAppIcon /></span>
            <a
              href={branch.whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="text-text-muted text-sm hover:text-gold transition-colors duration-200 tabular-nums"
              dir="ltr"
            >
              {branch.whatsapp}
            </a>
          </div>

          {/* Hours */}
          <div className="flex items-center gap-3">
            <span className="text-gold/50 shrink-0"><ClockIcon /></span>
            <span className="text-text-muted text-sm">{t('branches.hoursValue')}</span>
          </div>
        </div>

        {/* Divider */}
        <div
          className="h-px opacity-20"
          style={{
            background: 'linear-gradient(90deg, transparent, #D4AF37, transparent)',
          }}
        />

        {/* Action buttons */}
        <div className="flex gap-3 mt-auto">
          <a
            href={branch.phoneHref}
            className="btn-gold-outline flex-1 flex items-center justify-center gap-2 text-sm"
          >
            <PhoneIcon />
            {t('branches.callUs')}
          </a>
          <a
            href={branch.whatsappHref}
            target="_blank"
            rel="noreferrer"
            className="btn-gold flex-1 flex items-center justify-center gap-2 text-sm"
          >
            <WhatsAppIcon />
            {t('branches.whatsapp')}
          </a>
        </div>

        <a
          href={branch.mapsHref}
          target="_blank"
          rel="noreferrer"
          className="btn-gold-outline w-full flex items-center justify-center gap-2 text-sm"
        >
          <MapPinIcon />
          {t('branches.viewMap')}
          <ExternalIcon />
        </a>

      </div>
    </article>
  )
}

/* ── BranchesPage ───────────────────────────────────────── */
export default function BranchesPage() {
  const { t } = useTranslation()

  return (
    <div className="min-h-screen bg-background">

      {/* Page header */}
      <div
        className="relative py-12 text-center border-b border-gold/10 overflow-hidden"
        style={{
          background:
            'radial-gradient(ellipse 50% 80% at 50% -10%, rgba(212,175,55,0.07) 0%, transparent 70%)',
        }}
      >
        <h1 className="section-title text-4xl">{t('branches.title')}</h1>
        <p className="text-text-muted text-sm mt-2">{t('branches.subtitle')}</p>
      </div>

      {/* Cards */}
      <div className="max-w-4xl mx-auto px-4 md:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          {BRANCHES.map((branch) => (
            <BranchCard key={branch.id} branch={branch} />
          ))}
        </div>
      </div>

    </div>
  )
}
