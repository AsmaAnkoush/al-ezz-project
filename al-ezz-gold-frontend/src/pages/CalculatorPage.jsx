import { useTranslation } from 'react-i18next'
import GoldCalculator from '../components/GoldCalculator'

export default function CalculatorPage() {
  const { t } = useTranslation()
  return (
    <div className="min-h-screen bg-background">
      <div
        className="py-10 text-center border-b border-gold/10"
        style={{
          background:
            'radial-gradient(ellipse 50% 80% at 50% -20%, rgba(212,175,55,0.06) 0%, transparent 70%)',
        }}
      >
        <h1 className="section-title text-4xl">{t('calc.title')}</h1>
      </div>
      <div className="max-w-2xl mx-auto px-4 py-10">
        <GoldCalculator />
      </div>
    </div>
  )
}
