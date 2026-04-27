import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

import ar from './locales/ar/translation.json';
import en from './locales/en/translation.json';

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      ar: { translation: ar },
      en: { translation: en },
    },
    fallbackLng: 'ar',
    supportedLngs: ['ar', 'en'],
    detection: {
      // Read from localStorage only — first visit defaults to fallbackLng (ar)
      order: ['localStorage'],
      caches: ['localStorage'],
      lookupLocalStorage: 'alezz-lang',
    },
    interpolation: {
      escapeValue: false,
    },
  });

// Sync <html> dir + lang on every language change
const applyDocumentDir = (lng) => {
  document.documentElement.lang = lng;
  document.documentElement.dir  = lng === 'ar' ? 'rtl' : 'ltr';
};

applyDocumentDir(i18n.language);
i18n.on('languageChanged', applyDocumentDir);

export default i18n;
