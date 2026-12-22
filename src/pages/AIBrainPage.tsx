import { useEffect } from 'react'
import AIBrainHero from '@/components/ai-brain/AIBrainHero'
import AIBrainContrast from '@/components/ai-brain/AIBrainContrast'
import AIBrainBento from '@/components/ai-brain/AIBrainBento'
import AIBrainStepper from '@/components/ai-brain/AIBrainStepper'
import AIBrainRealityCheck from '@/components/ai-brain/AIBrainRealityCheck'
import AIBrainConversion from '@/components/ai-brain/AIBrainConversion'
import AIBrainFloatingCTA from '@/components/ai-brain/AIBrainFloatingCTA'
import { useAIBrainLang } from '@/contexts/AIBrainLangContext'

/**
 * AIBrainPage - Commercial Flagship Offering Page (/ai-brain)
 * Supports live HE (RTL) / EN (LTR) switching on the same route
 * while keeping the global Header locked to LTR.
 */
export default function AIBrainPage() {
  const { isEn } = useAIBrainLang()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  useEffect(() => {
    document.title = isEn
      ? 'Business AI Brain | Idan David-Aviv'
      : 'מוח AI לעסק | עידן דוד אביב'
  }, [isEn])

  return (
    <div
      dir={isEn ? 'ltr' : 'rtl'}
      className="w-full min-h-screen pt-24 sm:pt-20 pb-8 sm:pb-10 selection:bg-idan-david-aviv-cyan/30 text-white"
    >
      <AIBrainHero />
      <AIBrainContrast />
      <AIBrainBento />
      <AIBrainStepper />
      <AIBrainRealityCheck />
      <AIBrainConversion />
      <AIBrainFloatingCTA />
    </div>
  )
}
