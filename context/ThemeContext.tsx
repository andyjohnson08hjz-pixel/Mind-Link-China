import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { LanguageConfig } from '../types';
import { LANGUAGES } from '../components/LanguageSelector';
import { translations } from '../constants/translations';

interface ThemeContextType {
  currentLanguage: LanguageConfig | null;
  setLanguage: (lang: LanguageConfig) => void;
  clearLanguage: () => void;
  isLoading: boolean;
  t: (key: string) => any;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider = ({ children }: { children?: ReactNode }) => {
  const [currentLanguage, setCurrentLanguage] = useState<LanguageConfig | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check local storage for existing preference on mount
    const savedCode = localStorage.getItem('chinaease_lang');
    if (savedCode) {
      const lang = LANGUAGES.find(l => l.code === savedCode);
      if (lang) {
        applyTheme(lang);
        setCurrentLanguage(lang);
      }
    }
    setIsLoading(false);
  }, []);

  const applyTheme = (lang: LanguageConfig) => {
    const root = document.documentElement;
    root.style.setProperty('--color-primary', lang.theme.primary);
    root.style.setProperty('--color-primary-light', lang.theme.primaryLight);
    root.style.setProperty('--color-primary-dark', lang.theme.primaryDark);
    root.style.setProperty('--color-secondary', lang.theme.secondary);
    root.style.setProperty('--color-secondary-light', lang.theme.secondaryLight);
  };

  const handleSetLanguage = (lang: LanguageConfig) => {
    setCurrentLanguage(lang);
    localStorage.setItem('chinaease_lang', lang.code);
    applyTheme(lang);
  };

  const clearLanguage = () => {
    setCurrentLanguage(null);
    localStorage.removeItem('chinaease_lang');
  };

  const t = (key: string) => {
    const langCode = currentLanguage?.code || 'US';
    const dict = translations[langCode] || translations['US'];
    
    // Simple deep access: "home.welcome"
    const keys = key.split('.');
    let value = dict;
    for (const k of keys) {
      if (value && value[k] !== undefined) {
        value = value[k];
      } else {
        return key; // Fallback to key if not found
      }
    }
    return value;
  };

  return (
    <ThemeContext.Provider value={{ currentLanguage, setLanguage: handleSetLanguage, clearLanguage, isLoading, t }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useTheme must be used within a ThemeProvider');
  return context;
};
