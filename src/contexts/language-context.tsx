'use client'

import { createContext, useContext, useEffect, useState, ReactNode } from 'react'
import { INDIAN_LANGUAGES, LanguageCode, getLanguage, isRTL } from '@/lib/languages'

interface LanguageContextType {
  currentLanguage: LanguageCode
  setLanguage: (code: LanguageCode) => void
  languages: typeof INDIAN_LANGUAGES
  isRTL: boolean
  t: (key: string) => string
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

const translations: Record<string, Record<LanguageCode, string>> = {
  en: {
    HI: 'Hindi',
    BN: 'Bengali',
    TE: 'Telugu',
    MR: 'Marathi',
    TA: 'Tamil',
    GU: 'Gujarati',
    UR: 'Urdu',
    KN: 'Kannada',
    OR: 'Odia',
    ML: 'Malayalam',
    PA: 'Punjabi',
    AS: 'Assamese',
    MAI: 'Maithili',
    SAT: 'Santali',
    KS: 'Kashmiri',
    NE: 'Nepali',
    SD: 'Sindhi',
    DOI: 'Dogri',
    MAN: 'Manipuri',
    BOD: 'Bodo',
    KOK: 'Konkani',
    SA: 'Sanskrit',
    EN: 'English',
  },
  hi: {
    HI: 'हिन्दी',
    BN: 'बंगाली',
    TE: 'तेलुगू',
    MR: 'मराठी',
    TA: 'तमिल',
    GU: 'गुजराती',
    UR: 'उर्दू',
    KN: 'कन्नड़',
    OR: 'उड़िया',
    ML: 'मलयालम',
    PA: 'पंजाबी',
    AS: 'असमिया',
    MAI: 'मैथिली',
    SAT: 'संताली',
    KS: 'कश्मीरी',
    NE: 'नेपाली',
    SD: 'सिंधी',
    DOI: 'डोगरी',
    MAN: 'मणिपुरी',
    BOD: 'बोडो',
    KOK: 'कोंकणी',
    SA: 'संस्कृत',
    EN: 'अंग्रेज़ी',
  },
  // Add more translations as needed
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [currentLanguage, setCurrentLanguage] = useState<LanguageCode>('EN')
  const [isRTL, setIsRTL] = useState(false)

  useEffect(() => {
    // Get language from localStorage or browser
    const saved = localStorage.getItem('preferred-language') as LanguageCode | null
    const browserLang = navigator.language.slice(0, 2).toUpperCase()
    const langMap: Record<string, LanguageCode> = {
      'HI': 'HI', 'BN': 'BN', 'TE': 'TE', 'MR': 'MR', 'TA': 'TA',
      'GU': 'GU', 'UR': 'UR', 'KN': 'KN', 'OR': 'OR', 'ML': 'ML',
      'PA': 'PA', 'AS': 'AS', 'EN': 'EN',
    }
    const detected = langMap[browserLang] || 'EN'
    const initial = saved || detected
    setCurrentLanguage(initial)
    setIsRTL(isRTL(initial))
    document.documentElement.dir = isRTL(initial) ? 'rtl' : 'ltr'
  }, [])

  const setLanguage = (code: LanguageCode) => {
    setCurrentLanguage(code)
    setIsRTL(isRTL(code))
    localStorage.setItem('preferred-language', code)
    document.documentElement.dir = isRTL(code) ? 'rtl' : 'ltr'
    document.documentElement.lang = code.toLowerCase()
  }

  const t = (key: string) => {
    const langTranslations = translations[currentLanguage] || translations.en
    return langTranslations[key] || key
  }

  return (
    <LanguageContext.Provider value={{
      currentLanguage,
      setLanguage,
      languages: INDIAN_LANGUAGES,
      isRTL,
      t,
    }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return context
}

export function useTranslation() {
  const { t, currentLanguage } = useLanguage()
  return { t, currentLanguage }
}