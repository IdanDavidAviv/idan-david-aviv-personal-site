import { createContext, useContext, useState, useEffect, type ReactNode } from 'react'

export type SiteLang = 'he' | 'en'
export type AIBrainLang = SiteLang

interface SiteLangContextValue {
  lang: SiteLang
  hasExplicitChoice: boolean
  setLang: (lang: SiteLang) => void
  toggleLang: () => void
  isEn: boolean
  isHe: boolean
}

const STORAGE_KEY = 'site-lang'

const SiteLangContext = createContext<SiteLangContextValue>({
  lang: 'en',
  hasExplicitChoice: false,
  setLang: () => {},
  toggleLang: () => {},
  isEn: true,
  isHe: false,
})

function readInitialLang(): { lang: SiteLang; explicit: boolean } {
  if (typeof window === 'undefined') return { lang: 'en', explicit: false }
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (saved === 'he' || saved === 'en') {
      return { lang: saved, explicit: true }
    }
    const isAIBrain = window.location.pathname.startsWith('/ai-brain')
    return { lang: isAIBrain ? 'he' : 'en', explicit: false }
  } catch {
    return { lang: 'en', explicit: false }
  }
}

export function SiteLangProvider({ children }: { children: ReactNode }) {
  const initial = readInitialLang()
  const [lang, setLangState] = useState<SiteLang>(initial.lang)
  const [hasExplicitChoice, setHasExplicitChoice] = useState<boolean>(initial.explicit)

  const setLang = (next: SiteLang) => {
    setLangState(next)
    setHasExplicitChoice(true)
    try {
      window.localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // ignore storage errors
    }
  }

  const toggleLang = () => setLang(lang === 'he' ? 'en' : 'he')

  useEffect(() => {
    const handleStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY && (e.newValue === 'he' || e.newValue === 'en')) {
        setLangState(e.newValue)
        setHasExplicitChoice(true)
      }
    }
    window.addEventListener('storage', handleStorage)
    return () => window.removeEventListener('storage', handleStorage)
  }, [])

  return (
    <SiteLangContext.Provider
      value={{
        lang,
        hasExplicitChoice,
        setLang,
        toggleLang,
        isEn: lang === 'en',
        isHe: lang === 'he',
      }}
    >
      {children}
    </SiteLangContext.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export function useSiteLang() {
  return useContext(SiteLangContext)
}

// Backward-compatible aliases
export const AIBrainLangProvider = SiteLangProvider
// eslint-disable-next-line react-refresh/only-export-components
export const useAIBrainLang = useSiteLang
