import { useTranslation } from 'react-i18next'

const BRANCHES = [
  {
    nameAr:    'مجوهرات العز — القدس',
    nameEn:    'Al-Ezz Jewelry — Jerusalem',
    phone:     '+972 2 628 1234',
    whatsapp:  '+972526281234',
    hoursAr:   'السبت — الخميس: 9:00 ص — 8:00 م',
    hoursEn:   'Sat — Thu: 9:00 AM — 8:00 PM',
  },
  {
    nameAr:    'مجوهرات إزمير — بيت جالا',
    nameEn:    'Izmir Jewelry — Beit Jala',
    phone:     '+970 2 274 5678',
    whatsapp:  '+970592745678',
    hoursAr:   'السبت — الخميس: 9:00 ص — 8:00 م',
    hoursEn:   'Sat — Thu: 9:00 AM — 8:00 PM',
  },
]

function PhoneIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.72A2 2 0 012 0h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 14h0v2.92z" />
    </svg>
  )
}

function WhatsAppIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  )
}

function ClockIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.75" strokeLinecap="round">
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  )
}

export default function ContactPage() {
  const { t, i18n } = useTranslation()
  const isAr = i18n.language === 'ar'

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
        <h1 className="section-title text-4xl">{t('nav.contact')}</h1>
        <p className="text-text-muted text-sm mt-2">{t('branches.subtitle')}</p>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-10 space-y-5">
        {BRANCHES.map((b, i) => (
          <div key={i} className="card p-6">
            {/* Branch name */}
            <h2 className="gold-text text-xl font-bold mb-5">
              {isAr ? b.nameAr : b.nameEn}
            </h2>

            {/* Actions */}
            <div className="space-y-3">
              <a
                href={`tel:${b.phone}`}
                className="flex items-center gap-3 text-text-muted hover:text-white transition-colors group"
              >
                <span className="w-9 h-9 rounded-lg bg-gold/10 flex items-center justify-center text-gold group-hover:bg-gold/20 transition-colors shrink-0">
                  <PhoneIcon />
                </span>
                <span className="text-sm font-medium">{b.phone}</span>
              </a>

              <a
                href={`https://wa.me/${b.whatsapp}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 text-text-muted hover:text-white transition-colors group"
              >
                <span className="w-9 h-9 rounded-lg bg-[#25D366]/10 flex items-center justify-center text-[#25D366] group-hover:bg-[#25D366]/20 transition-colors shrink-0">
                  <WhatsAppIcon />
                </span>
                <span className="text-sm font-medium">{t('branches.whatsapp')}</span>
              </a>

              <div className="flex items-center gap-3 text-text-muted">
                <span className="w-9 h-9 rounded-lg bg-gold/5 flex items-center justify-center text-gold/50 shrink-0">
                  <ClockIcon />
                </span>
                <span className="text-sm">{isAr ? b.hoursAr : b.hoursEn}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
