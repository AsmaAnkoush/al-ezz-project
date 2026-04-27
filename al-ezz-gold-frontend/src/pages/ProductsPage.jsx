import { useTranslation } from 'react-i18next'

export default function ProductsPage() {
  const { t } = useTranslation()
  return <div>{t('nav.products')}</div>
}
