import React from 'react';
import { useTranslation } from 'react-i18next';
import { Languages } from 'lucide-react';

const LanguageSwitcher = () => {
  const { i18n } = useTranslation();

  const toggleLanguage = () => {
    const newLang = i18n.language === 'fr' ? 'ar' : 'fr';
    i18n.changeLanguage(newLang);
    // Update HTML dir and lang attributes for RTL support
    document.documentElement.dir = newLang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = newLang;
    // Update body font family for Arabic
    if (newLang === 'ar') {
      document.body.style.fontFamily = "'Cairo', sans-serif";
    } else {
      document.body.style.fontFamily = "";
    }
  };

  return (
    <button
      onClick={toggleLanguage}
      className="group flex items-center gap-2 px-4 py-2 rounded-lg bg-warm-sage/10 hover:bg-warm-sage/20 border border-warm-sage/30 hover:border-warm-sage/50 transition-all duration-300"
      aria-label="Switch Language"
    >
      <Languages className="h-5 w-5 text-warm-sage group-hover:rotate-180 transition-transform duration-500" />
      <span className="text-sm font-medium text-charcoal">
        {i18n.language === 'fr' ? 'العربية' : 'Français'}
      </span>
    </button>
  );
};

export default LanguageSwitcher;
