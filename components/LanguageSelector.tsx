import React, { useState } from 'react';
import { Check } from 'lucide-react';
import { LanguageConfig } from '../types';

export const LANGUAGES: LanguageConfig[] = [
  {
    code: 'US',
    label: 'English',
    nativeLabel: 'English',
    theme: { primary: '#2563EB', primaryLight: '#60A5FA', primaryDark: '#1E40AF', secondary: '#F97316', secondaryLight: '#FDBA74' }
  },
  {
    code: 'CN',
    label: 'Chinese',
    nativeLabel: '中文',
    theme: { primary: '#E11D48', primaryLight: '#FB7185', primaryDark: '#9F1239', secondary: '#F59E0B', secondaryLight: '#FCD34D' }
  },
  {
    code: 'ES',
    label: 'Spanish',
    nativeLabel: 'Español',
    theme: { primary: '#EA580C', primaryLight: '#FB923C', primaryDark: '#9A3412', secondary: '#EAB308', secondaryLight: '#FDE047' }
  },
  {
    code: 'FR',
    label: 'French',
    nativeLabel: 'Français',
    theme: { primary: '#3B82F6', primaryLight: '#60A5FA', primaryDark: '#1D4ED8', secondary: '#EF4444', secondaryLight: '#FCA5A5' }
  },
  {
    code: 'DE',
    label: 'German',
    nativeLabel: 'Deutsch',
    theme: { primary: '#1F2937', primaryLight: '#4B5563', primaryDark: '#111827', secondary: '#F59E0B', secondaryLight: '#FCD34D' }
  },
  {
    code: 'JP',
    label: 'Japanese',
    nativeLabel: '日本語',
    theme: { primary: '#BE123C', primaryLight: '#F43F5E', primaryDark: '#881337', secondary: '#F472B6', secondaryLight: '#FBCFE8' }
  },
  {
    code: 'KR',
    label: 'Korean',
    nativeLabel: '한국어',
    theme: { primary: '#0284C7', primaryLight: '#38BDF8', primaryDark: '#075985', secondary: '#EF4444', secondaryLight: '#FCA5A5' }
  },
  {
    code: 'RU',
    label: 'Russian',
    nativeLabel: 'Русский',
    theme: { primary: '#DC2626', primaryLight: '#F87171', primaryDark: '#991B1B', secondary: '#1D4ED8', secondaryLight: '#93C5FD' }
  },
  {
    code: 'PT',
    label: 'Portuguese',
    nativeLabel: 'Português',
    theme: { primary: '#16A34A', primaryLight: '#4ADE80', primaryDark: '#14532D', secondary: '#DC2626', secondaryLight: '#F87171' }
  },
  {
    code: 'IN',
    label: 'Hindi',
    nativeLabel: 'हिन्दी',
    theme: { primary: '#EA580C', primaryLight: '#FB923C', primaryDark: '#9A3412', secondary: '#16A34A', secondaryLight: '#4ADE80' }
  },
  {
    code: 'IT',
    label: 'Italian',
    nativeLabel: 'Italiano',
    theme: { primary: '#059669', primaryLight: '#34D399', primaryDark: '#065F46', secondary: '#DC2626', secondaryLight: '#F87171' }
  },
  {
    code: 'SA',
    label: 'Arabic',
    nativeLabel: 'العربية',
    theme: { primary: '#047857', primaryLight: '#34D399', primaryDark: '#064E3B', secondary: '#F59E0B', secondaryLight: '#FCD34D' }
  },
];

interface LanguageSelectorProps {
  onSelect: (lang: LanguageConfig) => void;
}

export const LanguageSelector: React.FC<LanguageSelectorProps> = ({ onSelect }) => {
  const [selectedCode, setSelectedCode] = useState<string | null>(null);

  const handleConfirm = () => {
    const lang = LANGUAGES.find(l => l.code === selectedCode);
    if (lang) {
      onSelect(lang);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-6">
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-extrabold text-gray-900 mb-2">Select Your Language</h1>
          <p className="text-lg text-gray-500 font-medium">选择您的语言</p>
        </div>

        <div className="grid grid-cols-3 gap-4 mb-8">
          {LANGUAGES.map((lang) => {
            const isSelected = selectedCode === lang.code;
            return (
              <button
                key={lang.code}
                onClick={() => setSelectedCode(lang.code)}
                className={`relative flex flex-col items-center justify-center p-4 rounded-2xl border-2 transition-all duration-200 aspect-square ${
                  isSelected 
                    ? 'border-[var(--color-primary)] bg-blue-50 shadow-md transform scale-105 z-10' 
                    : 'border-gray-200 bg-white hover:border-blue-200 hover:shadow-sm'
                }`}
                // In onboarding mode, we might not have the dynamic primary color set yet, 
                // so we use inline style for the border when selected to give immediate feedback based on the target theme
                style={isSelected ? { borderColor: lang.theme.primary, backgroundColor: `${lang.theme.primary}10` } : {}}
              >
                <span className="text-2xl font-bold text-gray-800 mb-2">{lang.code}</span>
                <span className="text-sm font-bold text-gray-900 leading-tight">{lang.nativeLabel}</span>
                <span className="text-xs text-gray-400 mt-1">{lang.label}</span>
                
                {isSelected && (
                  <div 
                    className="absolute top-2 right-2 rounded-full p-0.5 text-white"
                    style={{ backgroundColor: lang.theme.primary }}
                  >
                    <Check size={12} strokeWidth={3} />
                  </div>
                )}
              </button>
            );
          })}
        </div>

        <button
          onClick={handleConfirm}
          disabled={!selectedCode}
          className="w-full py-4 rounded-xl font-bold text-white text-lg shadow-lg transition-all disabled:opacity-50 disabled:shadow-none flex items-center justify-center gap-2"
          style={{ 
            backgroundColor: selectedCode 
              ? LANGUAGES.find(l => l.code === selectedCode)?.theme.primary 
              : '#94a3b8' // Slate-400 for disabled state
          }}
        >
          <span>Confirm</span>
          <span>•</span>
          <span>确认</span>
        </button>
      </div>
    </div>
  );
};