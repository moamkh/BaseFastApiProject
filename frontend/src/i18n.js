import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

// Import translation files
import en from './locales/en.json';
import fa from './locales/fa.json';

// the translations
const resources = {
  en: {
    translation: en
  },
  fa: {
    translation: fa
  }
};

i18n
  .use(initReactI18next) // passes i18n down to react-i18next
  .init({
    resources,
    lng: 'en', // language to use
    fallbackLng: 'en', // use en if detected lng is not available

    interpolation: {
      escapeValue: false // react already escapes by default
    }
  });

export default i18n;