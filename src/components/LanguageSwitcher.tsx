'use client';

import { useLanguage } from '@/contexts/LanguageContext';
import { Language } from '@/lib/translations';

export default function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="flex items-center gap-2">
      <button
        onClick={() => setLanguage('es')}
        className={`px-3 py-1.5 rounded-lg text-sm font-semibold transition-colors ${
          language === 'es'
            ? 'bg-primary text-white'
            : 'text-gray-700 hover:text-primary hover:bg-gray-100'
        }`}
      >
        ES
      </button>
      <button
        onClick={() => setLanguage('en')}
        className={`px-3 py-1.5 rounded-lg text-sm font-semibold transition-colors ${
          language === 'en'
            ? 'bg-primary text-white'
            : 'text-gray-700 hover:text-primary hover:bg-gray-100'
        }`}
      >
        EN
      </button>
    </div>
  );
}

