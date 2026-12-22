import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { Brain, BrainCircuit, FlaskConical } from 'lucide-react'
import { useAIBrainLang } from '@/contexts/AIBrainLangContext'

/**
 * Global Header - Minimalist, floating navigation.
 * Always locked to dir="ltr" so tab positions never jump across language switches.
 */
export default function Header() {
    const location = useLocation()
    const { lang, setLang } = useAIBrainLang()
    const isHome = location.pathname === '/'
    const isAIBrain = location.pathname.startsWith('/ai-brain')
    const isSRL = location.pathname.startsWith('/spirit-research-lab')
    return (
        <motion.header
            dir="ltr"
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            className="fixed top-0 left-0 right-0 z-[500] h-20 flex items-center justify-between gap-2 px-3 sm:px-6 md:px-12 pointer-events-none bg-gradient-to-b from-[#060913]/90 via-[#060913]/55 to-transparent backdrop-blur-[3px]"
        >

            <nav className="flex items-center gap-2 sm:gap-3 md:gap-8 pointer-events-auto overflow-x-auto hide-scrollbar snap-x min-w-0 max-w-full px-1 sm:px-2 py-4 -my-4">
                <Link
                    to="/"
                    className={cn(
                        "px-2.5 sm:px-4 py-1.5 sm:py-2 rounded-full border transition-all",
                        "text-xs sm:text-sm font-medium text-white backdrop-blur-md flex items-center gap-1.5 sm:gap-2 group",
                        "whitespace-nowrap snap-center active:scale-95 touch-manipulation",
                        isHome
                            ? "border-[#1d4ed8]/80 bg-[#1d4ed8]/25 shadow-[0_0_22px_-2px_rgba(29,78,216,0.9)]"
                            : "border-[#1d4ed8]/30 bg-[#1d4ed8]/10 hover:bg-[#1d4ed8]/20 hover:border-[#1d4ed8]/60"
                    )}>
                    <Brain className="w-4 h-4 sm:w-5 sm:h-5 text-[#60a5fa] group-hover:rotate-12 transition-transform" />
                    Me
                </Link>
                <Link
                    to="/ai-brain"
                    className={cn(
                        "px-2.5 sm:px-4 py-1.5 sm:py-2 rounded-full border transition-all",
                        "text-xs sm:text-sm font-semibold text-white backdrop-blur-md flex items-center gap-1.5 sm:gap-2 group",
                        "whitespace-nowrap snap-center active:scale-95 touch-manipulation",
                        isAIBrain
                            ? "border-white/85 bg-white/20 shadow-[0_0_24px_rgba(255,255,255,0.5)]"
                            : "border-white/30 bg-white/10 hover:bg-white/20 hover:border-white/60 shadow-[0_0_12px_rgba(255,255,255,0.18)]"
                    )}
                >
                    <BrainCircuit className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white -scale-x-100 group-hover:rotate-12 transition-transform" />
                    AI Brain
                </Link>
                {!isAIBrain && (
                    <>
                        <Link
                            to="/spirit-research-lab"
                            className={cn(
                                "px-2.5 sm:px-4 py-1.5 sm:py-2 rounded-full border transition-all",
                                "text-xs sm:text-sm font-medium text-white backdrop-blur-md flex items-center gap-1.5 sm:gap-2 group",
                                "whitespace-nowrap snap-center active:scale-95 touch-manipulation",
                                isSRL
                                    ? "border-idan-david-aviv-purple/75 bg-idan-david-aviv-purple/25 shadow-[0_0_20px_-2px_rgba(122,43,189,0.9)]"
                                    : "border-idan-david-aviv-purple/25 bg-idan-david-aviv-purple/10 hover:bg-idan-david-aviv-purple/20 shadow-[0_0_12px_-3px_rgba(122,43,189,0.55)]"
                            )}
                        >
                            <FlaskConical className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-idan-david-aviv-purple/70 group-hover:rotate-12 transition-transform" />
                            Spirit Research Lab
                        </Link>
                        {import.meta.env.DEV && (
                            <Link
                                to="/design-lab"
                                className={cn(
                                    "px-4 py-2 rounded-full border border-white/10 bg-white/5",
                                    "text-sm font-medium text-white/90 hover:bg-white/10 transition-all",
                                    "backdrop-blur-md",
                                    "whitespace-nowrap snap-center active:scale-95 touch-manipulation"
                                )}
                            >
                                Design Lab
                            </Link>
                        )}
                    </>
                )}
            </nav>

            {isAIBrain && (
                <div
                    role="group"
                    aria-label="Language switcher"
                    className="pointer-events-auto shrink-0 inline-flex items-center p-0.5 rounded-full border border-white/20 bg-[#070a14]/80 backdrop-blur-md shadow-[0_0_16px_rgba(0,0,0,0.45)]"
                >
                    <button
                        type="button"
                        onClick={() => setLang('he')}
                        aria-pressed={lang === 'he'}
                        className={cn(
                            "px-2.5 sm:px-3 py-1 rounded-full text-[11px] sm:text-xs font-semibold transition-all cursor-pointer",
                            lang === 'he'
                                ? "bg-white/20 text-white shadow-sm"
                                : "text-white/55 hover:text-white"
                        )}
                    >
                        HE
                    </button>
                    <button
                        type="button"
                        onClick={() => setLang('en')}
                        aria-pressed={lang === 'en'}
                        className={cn(
                            "px-2.5 sm:px-3 py-1 rounded-full text-[11px] sm:text-xs font-semibold transition-all cursor-pointer",
                            lang === 'en'
                                ? "bg-white/20 text-white shadow-sm"
                                : "text-white/55 hover:text-white"
                        )}
                    >
                        EN
                    </button>
                </div>
            )}
        </motion.header>
    )
}
