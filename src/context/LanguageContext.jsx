import { createContext, useContext, useEffect, useState } from 'react';
import content, { defaultLanguage } from '../data/content';

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    const saved = typeof window !== 'undefined' ? window.localStorage?.getItem('lang') : null;
    return saved && content[saved] ? saved : defaultLanguage;
  });

  const t = content[lang];

  useEffect(() => {
    document.documentElement.lang = t.htmlLang;
    document.title = t.meta.title;
    try {
      window.localStorage?.setItem('lang', lang);
    } catch (e) {
      /* ignore (e.g. private browsing) */
    }
  }, [lang, t]);

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

// Hook used by every component to access translated strings: const { t } = useLanguage();
export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used inside <LanguageProvider>');
  return ctx;
}
