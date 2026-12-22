import { createContext, useContext, useState, useEffect, type ReactNode } from 'react'

export type AIBrainLang = 'he' | 'en'

interface AIBrainLangContextValue {
  lang: AIBrainLang
  setLang: (lang: AIBrainLang) => void
  toggleLang: () => void
  isEn: boolean
}

const STORAGE_KEY = 'ai-brain-lang'

const AIBrainLangContext = createContext<AIBrainLangContextValue>({
  lang: 'he',
  setLang: () => {},
  toggleLang: () => {},
  isEn: false,
})

export function AIBrainLangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<AIBrainLang>(() => {
    if (typeof window === 'undefined') return 'he'
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY)
      return saved === 'en' ? 'en' : 'he'
    } catch {
      return 'he'
    }
  })

  const setLang = (next: AIBrainLang) => {
    setLangState(next)
    try {
      window.localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // ignore storage quota / privacy mode errors
    }
  }

  const toggleLang = () => setLang(lang === 'he' ? 'en' : 'he')

  useEffect(() => {
    // keep context value in sync across tabs if needed
    const handleStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY && (e.newValue === 'he' || e.newValue === 'en')) {
        setLangState(e.newValue)
      }
    }
    window.addEventListener('storage', handleStorage)
    return () => window.removeEventListener('storage', handleStorage)
  }, [])

  return (
    <AIBrainLangContext.Provider value={{ lang, setLang, toggleLang, isEn: lang === 'en' }}>
      {children}
    </AIBrainLangContext.Provider>
  )
}

export function useAIBrainLang() {
  return useContext(AIBrainLangContext)
}
