import { useTranslation } from 'react-i18next'

export default function LanguageSwitcher({ className = '' }) {
  const { t, i18n } = useTranslation()
  const isArabic = i18n.language === 'ar'

  const toggle = () => {
    i18n.changeLanguage(isArabic ? 'en' : 'ar')
  }

  return (
    <button
      onClick={toggle}
      aria-label={t('lang.switch')}
      className={`
        inline-flex items-center gap-2
        px-4 py-1.5 rounded-full
        border border-gold/40
        text-gold text-sm font-semibold tracking-wide
        transition-all duration-300
        hover:border-gold hover:bg-gold/10 hover:shadow-[0_0_14px_rgba(212,175,55,0.2)]
        active:scale-95
        ${className}
      `}
    >
      <span className="text-base leading-none">{isArabic ? '🇬🇧' : '🇸🇦'}</span>
      <span>{t('lang.switch')}</span>
    </button>
  )
}
