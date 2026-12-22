import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
    ArrowLeft,
    ArrowRight,
    Blocks,
    ChevronLeft,
    ChevronRight,
    CreditCard,
    Database,
    ExternalLink,
    Server,
    ShieldCheck,
    Sparkles
} from 'lucide-react'
import Section from '@/components/ui/Section'
import { cn } from '@/lib/utils'
import { useSiteLang } from '@/contexts/AIBrainLangContext'

const PRODUCT_SCREENS_EN = [
    {
        id: 'ai-chat',
        label: 'AI Chat',
        title: 'AI-Powered Chart Analysis Gate',
        caption: 'Authenticated AI workspace where users ask natural-language questions grounded in their own calculated data.',
        src: '/assets/srl/ai_chat_gate.png'
    },
    {
        id: 'knowledge-graph',
        label: 'Knowledge Graph',
        title: 'Interactive 3D Celestial Network',
        caption: 'Custom interactive node-link data visualization with live filtering across elements, signs, and relationships.',
        src: '/assets/srl/knowledge_graph.png'
    },
    {
        id: 'sky-state',
        label: 'Live Sky State',
        title: 'Real-Time Planetary Dashboard',
        caption: 'High-precision live astronomical engine (Swiss Ephemeris) showing exact degrees, ingresses, and retrogrades.',
        src: '/assets/srl/sky_state.png'
    },
    {
        id: 'name-simulator',
        label: 'Name Simulator',
        title: 'Interactive Name-Addition Simulator',
        caption: 'Real-time what-if simulation engine computing structural shifts instantaneously as users explore options.',
        src: '/assets/srl/name_simulator.png'
    },
    {
        id: 'astrology',
        label: 'Astrology',
        title: 'Western Birth Chart Engine',
        caption: 'Complex multi-layered calculations translated into a clean, readable personal research interface.',
        src: '/assets/srl/astrology_preview.png'
    },
    {
        id: 'saved-maps',
        label: 'Saved Maps',
        title: 'Personal Research Database (RLS)',
        caption: 'Authenticated user accounts storing saved profiles securely with database-level Supabase RLS isolation.',
        src: '/assets/srl/saved_maps_showcase.png'
    }
]

const PRODUCT_SCREENS_HE = [
    {
        id: 'ai-chat',
        label: 'צ\'אט AI',
        title: 'שער צ\'אט ניתוח מפה בעזרת AI',
        caption: 'סביבת AI מאומתת שבה משתמשים שואלים שאלות בשפה חופשית ומקבלים ניתוח מעוגן ישירות בנתונים שלהם.',
        src: '/assets/srl/ai_chat_gate.png'
    },
    {
        id: 'knowledge-graph',
        label: 'רשת הקשרים',
        title: 'רשת קשרים שמימיים אינטראקטיבית',
        caption: 'ויזואליזציית נתונים תלת-ממדית מותאמת אישית עם סינון חי בין יסודות, מזלות וקשרים.',
        src: '/assets/srl/knowledge_graph.png'
    },
    {
        id: 'sky-state',
        label: 'מצב השמיים',
        title: 'דשבורד מצב שמיים בזמן אמת',
        caption: 'מנוע אסטרונומי מדויק (Swiss Ephemeris) המציג מעלות מדויקות, מעברי מזל ונסיגות לפי מיקום וזמן.',
        src: '/assets/srl/sky_state.png'
    },
    {
        id: 'name-simulator',
        label: 'סימולטור שמות',
        title: 'סימולטור תוספת שם אינטראקטיבי',
        caption: 'מנוע סימולציה בזמן אמת שמחשב וממחיש שינויים מבניים מיידית תוך כדי בחינת אפשרויות.',
        src: '/assets/srl/name_simulator.png'
    },
    {
        id: 'astrology',
        label: 'אסטרולוגיה',
        title: 'מנוע מפת לידה אסטרולוגית',
        caption: 'חישובים מורכבים רב-שכבתיים המתורגמים לממשק מחקר אישי נקי וקריא.',
        src: '/assets/srl/astrology_preview.png'
    },
    {
        id: 'saved-maps',
        label: 'מפות שמורות',
        title: 'מאגר מחקר אישי (RLS)',
        caption: 'חשבונות משתמשים מאומתים השומרים פרופילים בצורה מאובטחת עם בידוד ברמת מסד הנתונים (Supabase RLS).',
        src: '/assets/srl/saved_maps_showcase.png'
    }
]

const PROOF_PILLARS_EN = [
    'Swiss Ephemeris Engine',
    '3 Calculation Systems',
    'Supabase RLS Isolation',
    'Credit-Based AI Analysis',
    'Bilingual RTL / LTR'
]

const PROOF_PILLARS_HE = [
    'מנוע Swiss Ephemeris',
    '3 מערכות חישוב',
    'בידוד Supabase RLS',
    'ניתוח AI מבוסס קרדיטים',
    'דו-לשוני RTL / LTR'
]

const CAPABILITIES_EN = [
    {
        title: 'Large-Scale Data & Storage',
        tag: 'Data Architecture',
        icon: Database,
        description:
            'Structured data modeling, fast querying, and secure cloud persistence designed to store and serve complex, high-volume records reliably.',
        accent: 'text-gold-300',
        border: 'hover:border-gold-400/40'
    },
    {
        title: 'Users, Auth & Permissions',
        tag: 'Identity & Security',
        icon: ShieldCheck,
        description:
            'Seamless sign-in flows, personal profiles, role-based access control, and database-level isolation so every user sees only their own data.',
        accent: 'text-mystic-200',
        border: 'hover:border-mystic-300/40'
    },
    {
        title: 'Billing & Business Model',
        tag: 'Monetization',
        icon: CreditCard,
        description:
            'Subscriptions, credit balances, one-time payments, and commercial access gates engineered cleanly for real revenue and simple management.',
        accent: 'text-gold-300',
        border: 'hover:border-gold-400/40'
    },
    {
        title: 'Backend Services & Integrations',
        tag: 'Infrastructure & APIs',
        icon: Server,
        description:
            'Reliable backend logic, third-party API integrations, automated pipelines, and production-grade hosting built for uptime and clarity.',
        accent: 'text-mystic-200',
        border: 'hover:border-mystic-300/40'
    },
    {
        title: 'AI Services & Product Design',
        tag: 'AI-Native UX',
        icon: Sparkles,
        description:
            'End-to-end design and integration of AI capabilities directly inside the product—delivering grounded, helpful intelligence to your end users.',
        accent: 'text-gold-300',
        border: 'hover:border-gold-400/40'
    },
    {
        title: 'Modular Integration & Upgrades',
        tag: 'Plug-In or Full Build',
        icon: Blocks,
        description:
            'Add any single capability as a standalone module inside an existing website, or upgrade an entire live system without starting from scratch.',
        accent: 'text-mystic-200',
        border: 'hover:border-mystic-300/40'
    }
]

const CAPABILITIES_HE = [
    {
        title: 'אחסון וניהול נתוני עתק',
        tag: 'ארכיטקטורת נתונים',
        icon: Database,
        description:
            'מידול נתונים מובנה, שליפה מהירה ושמירה מאובטחת בענן שנועדו לנהל רשומות מורכבות וגדולות באמינות מלאה.',
        accent: 'text-gold-300',
        border: 'hover:border-gold-400/40'
    },
    {
        title: 'משתמשים, התחברות והרשאות',
        tag: 'זהות ואבטחה',
        icon: ShieldCheck,
        description:
            'תהליכי התחברות חלקים, פרופילים אישיים, ניהול תפקידים ובידוד ברמת מסד הנתונים כך שכל משתמש רואה רק את המידע שלו.',
        accent: 'text-mystic-200',
        border: 'hover:border-mystic-300/40'
    },
    {
        title: 'סליקה ומודל עסקי',
        tag: 'מונטיזציה',
        icon: CreditCard,
        description:
            'מנויים, יתרות קרדיטים, תשלומים חד-פעמיים ושערי גישה מסחריים הבנויים נקי להכנסה אמיתית ולניהול פשוט.',
        accent: 'text-gold-300',
        border: 'hover:border-gold-400/40'
    },
    {
        title: 'תשתיות Backend ואינטגרציות',
        tag: 'תשתיות ו-APIs',
        icon: Server,
        description:
            'לוגיקת צד-שרת יציבה, חיבור לשירותים חיצוניים, פייפליינים אוטומטיים ואחסון ברמת פרודקשן לזמינות גבוהה וראש שקט.',
        accent: 'text-mystic-200',
        border: 'hover:border-mystic-300/40'
    },
    {
        title: 'שירותי AI ועיצוב חוויית מוצר',
        tag: 'AI-Native UX',
        icon: Sparkles,
        description:
            'אפיון, עיצוב והטמעה מקצה לקצה של יכולות AI בתוך המוצר עצמו — כדי לספק ערך חכם, מדויק ושימושי למשתמשי הקצה.',
        accent: 'text-gold-300',
        border: 'hover:border-gold-400/40'
    },
    {
        title: 'הטמעה מודולרית ושדרוג מערכות',
        tag: 'מודול או מערכת שלמה',
        icon: Blocks,
        description:
            'אפשרות להטמיע כל יכולת בנפרד כמערכת עצמאית בתוך אתר קיים, או לשדרג מערכת שלמה שכבר פועלת בלי להתחיל מאפס.',
        accent: 'text-mystic-200',
        border: 'hover:border-mystic-300/40'
    }
]

const SYSTEM_FLOW_EN = [
    { step: '01', label: 'User & Entry', detail: 'Fast, clear interface' },
    { step: '02', label: 'Auth & Access', detail: 'Identity & permissions' },
    { step: '03', label: 'Billing & Backend', detail: 'Credits, payments & APIs' },
    { step: '04', label: 'Data at Scale', detail: 'Structured RLS storage' },
    { step: '05', label: 'AI Experience', detail: 'Value for end users' }
]

const SYSTEM_FLOW_HE = [
    { step: '01', label: 'משתמש וכניסה', detail: 'ממשק מהיר וברור' },
    { step: '02', label: 'זהות והרשאות', detail: 'התחברות וגישה מאובטחת' },
    { step: '03', label: 'סליקה ו-Backend', detail: 'קרדיטים, תשלומים ו-APIs' },
    { step: '04', label: 'נתונים בקנה מידה', detail: 'אחסון RLS מובנה' },
    { step: '05', label: 'חוויית AI', detail: 'ערך אמיתי למשתמש הקצה' }
]

const TECH_CLUSTER = [
    { name: 'React', logo: 'https://svgl.app/library/react_light.svg', link: 'https://react.dev' },
    { name: 'TypeScript', logo: 'https://svgl.app/library/typescript.svg', link: 'https://www.typescriptlang.org' },
    { name: 'Tailwind CSS', logo: 'https://svgl.app/library/tailwindcss.svg', link: 'https://tailwindcss.com' },
    { name: 'Vite', logo: 'https://svgl.app/library/vite.svg', link: 'https://vitejs.dev' },
    { name: 'Node.js', logo: 'https://svgl.app/library/nodejs.svg', link: 'https://nodejs.org' },
    { name: 'npm', logo: 'https://svgl.app/library/npm.svg', link: 'https://www.npmjs.com' },
    { name: 'Supabase', logo: 'https://svgl.app/library/supabase.svg', link: 'https://supabase.com' },
    { name: 'Firebase', logo: 'https://svgl.app/library/firebase.svg', link: 'https://firebase.google.com' },
    { name: 'Google', logo: 'https://fonts.gstatic.com/s/i/productlogos/googleg/v6/24px.svg', link: 'https://google.com' },
    { name: 'Meta', logo: 'https://svgl.app/library/meta.svg', link: 'https://facebook.com' },
    { name: 'GitHub', logo: 'https://svgl.app/library/github_dark.svg', link: 'https://github.com' },
    { name: 'Antigravity', logo: 'https://svgl.app/library/antigravity.svg', link: 'https://antigravity.google' }
]

/**
 * Spirit Research Lab Showcase Page
 * Live production case study demonstrating end-to-end custom platform capabilities (HE / EN).
 */
export default function SpiritResearchLabShowcase() {
    const { isHe } = useSiteLang()
    const screens = isHe ? PRODUCT_SCREENS_HE : PRODUCT_SCREENS_EN
    const proofPillars = isHe ? PROOF_PILLARS_HE : PROOF_PILLARS_EN
    const capabilities = isHe ? CAPABILITIES_HE : CAPABILITIES_EN
    const systemFlow = isHe ? SYSTEM_FLOW_HE : SYSTEM_FLOW_EN

    const [activeScreenId, setActiveScreenId] = useState(PRODUCT_SCREENS_EN[0].id)
    const activeScreen = screens.find((s) => s.id === activeScreenId) ?? screens[0]

    const FlowArrow = isHe ? ArrowLeft : ArrowRight
    const ChevronIcon = isHe ? ChevronLeft : ChevronRight

    useEffect(() => {
        document.title = isHe
            ? 'Spirit Research Lab — Case Study לפלטפורמה מותאמת אישית | עידן דוד אביב'
            : 'Spirit Research Lab — Live Platform Case Study | Idan David-Aviv'
    }, [isHe])

    return (
        <main
            dir={isHe ? 'rtl' : 'ltr'}
            className="min-h-screen w-full bg-spirit-themed pt-20 sm:pt-24 pb-16 sm:pb-20 px-0 sm:px-6 md:px-8 lg:px-12 flex flex-col items-center"
        >
            <div className="w-full max-w-7xl mystical-bg rounded-none sm:rounded-[2.5rem] overflow-hidden border-y sm:border border-white/10 shadow-[0_0_80px_rgba(0,0,0,0.6)] relative">
                {/* Subtle static radial wash for depth (compositor-clean, zero flicker) */}
                <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                        background:
                            'radial-gradient(ellipse 70% 40% at 50% 0%, rgba(124, 58, 237, 0.22), transparent 70%), radial-gradient(ellipse 60% 35% at 50% 100%, rgba(217, 119, 6, 0.14), transparent 70%)'
                    }}
                />

                {/* 1. Hero — Live Product Case Study */}
                <Section
                    id="showcase-hero"
                    fullWidth
                    className="relative flex flex-col items-center justify-center pt-10 pb-10 sm:py-14 px-5 sm:px-6"
                >
                    <div
                        className="relative z-10 text-center space-y-5 sm:space-y-6 max-w-4xl rounded-3xl px-4 py-6 sm:px-8 sm:py-8"
                        style={{
                            background: 'radial-gradient(ellipse at center, rgba(16, 6, 32, 0.78) 0%, rgba(16, 6, 32, 0.35) 65%, transparent 100%)'
                        }}
                    >
                        <div className="flex flex-col items-center space-y-3.5 sm:space-y-4">
                            <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-gold-500/15 border border-gold-400/35 text-[11px] font-mono uppercase tracking-[0.15em] text-gold-300">
                                {isHe ? 'Case Study חי · פלטפורמה מותאמת אישית' : 'Live Case Study · Custom Platform'}
                            </span>
                            <img
                                src="/assets/flask-only-no-bg.png"
                                alt="Spirit Research Lab Flask"
                                className="w-20 h-20 sm:w-24 sm:h-24 object-contain drop-shadow-[0_0_32px_rgba(255,215,0,0.4)]"
                            />
                            <div className="space-y-2.5">
                                <img
                                    src="/assets/spirit-research-lab-fulltext-no-bg.png"
                                    alt="Spirit Research Lab"
                                    className="h-11 sm:h-16 md:h-20 object-contain opacity-95 mx-auto"
                                />
                                <div className="h-0.5 w-20 bg-gold-500/50 mx-auto rounded-full" />
                            </div>
                        </div>

                        <div className="space-y-3">
                            <h1 className="text-2xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white font-rubik leading-tight">
                                {isHe ? (
                                    <>
                                        <span className="block">דוגמה חיה לבניית</span>
                                        <span className="block mt-1 text-transparent bg-clip-text bg-gradient-to-l from-amber-200 via-gold-300 to-idan-david-aviv-gold">
                                            פלטפורמה מותאמת אישית.
                                        </span>
                                    </>
                                ) : (
                                    <>
                                        <span className="block">Built to Prove What a</span>
                                        <span className="block mt-1 text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-gold-300 to-idan-david-aviv-gold">
                                            Custom Platform Can Do.
                                        </span>
                                    </>
                                )}
                            </h1>
                            <p className="text-sm sm:text-base md:text-xl text-mystic-100/90 font-light leading-relaxed max-w-3xl mx-auto">
                                {isHe
                                    ? 'Spirit Research Lab היא מערכת עצמאית וחיה למחקר אישי באסטרולוגיה, נומרולוגיה וקבלה — ודוגמה מוחשית לפלטפורמות הווב מקצה לקצה שאני מתכנן ובונה לעסקים.'
                                    : 'Spirit Research Lab is a live, standalone system for astrological, numerological, and Kabbalistic personal research—and a practical example of the end-to-end platforms I architect and build for businesses.'}
                            </p>
                        </div>

                        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 pt-1">
                            <a
                                href="https://spirit-research-lab.com/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-full sm:w-auto bg-[#e08000] hover:bg-[#f5a623] text-[#1e1b4b] px-8 py-3.5 rounded-[1.25rem] font-bold text-base shadow-[0_6px_24px_rgba(224,128,0,0.3)] transition-all flex items-center justify-center gap-2 cursor-pointer"
                                aria-label={isHe ? 'לצפייה במעבדה החיה' : 'Go see Spirit Research Lab'}
                            >
                                {isHe ? 'לצפייה במעבדה החיה' : 'Go see the lab'}
                                <ExternalLink className="w-4 h-4" />
                            </a>
                            <Link
                                to="/#contact"
                                className="w-full sm:w-auto px-7 py-3.5 rounded-[1.25rem] border border-white/25 bg-[#160a2a]/85 hover:bg-[#231042] hover:border-gold-400/50 text-white font-semibold text-base transition-all flex items-center justify-center gap-2"
                            >
                                {isHe ? 'בוא נבנה מערכת דומה' : 'Build something similar'}
                                <ChevronIcon className="w-4 h-4" />
                            </Link>
                        </div>

                        {/* Proof Pillars */}
                        <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
                            {proofPillars.map((pillar) => (
                                <span
                                    key={pillar}
                                    className="px-3 py-1 rounded-full bg-[#120624]/85 border border-white/10 text-[10px] sm:text-[11px] font-mono text-mystic-200 tracking-wide"
                                >
                                    {pillar}
                                </span>
                            ))}
                        </div>
                    </div>
                </Section>

                {/* 2. Interactive Real Product Preview Showcase */}
                <Section
                    id="product-preview"
                    className="py-12 sm:py-16 px-4 sm:px-6 border-t border-white/10 bg-[#0d041a]/65"
                >
                    <div className="max-w-5xl mx-auto space-y-6">
                        <div className="text-center space-y-2 max-w-2xl mx-auto">
                            <h2 className="text-xs uppercase tracking-[0.25em] text-gold-400 font-bold">
                                {isHe ? 'מתוך המוצר החי' : 'Inside the Live Product'}
                            </h2>
                            <h3 className="text-2xl sm:text-3xl font-bold text-white font-rubik">
                                {isHe ? 'מסכים אמיתיים מהמערכת הפעילה.' : 'Real Screens From the Running Platform.'}
                            </h3>
                        </div>

                        {/* Switcher Tabs */}
                        <div className="flex flex-wrap items-center justify-center gap-2 pb-1 px-1">
                            {screens.map((screen) => {
                                const isActive = screen.id === activeScreenId
                                return (
                                    <button
                                        key={screen.id}
                                        type="button"
                                        onClick={() => setActiveScreenId(screen.id)}
                                        className={cn(
                                            'px-4 py-2 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap transition-all border cursor-pointer shrink-0',
                                            isActive
                                                ? 'bg-gold-500/20 border-gold-400/70 text-gold-200 shadow-[0_0_20px_-6px_rgba(251,191,36,0.5)]'
                                                : 'bg-[#160a2a]/85 border-white/10 text-white/65 hover:text-white hover:border-white/25'
                                        )}
                                    >
                                        {screen.label}
                                    </button>
                                )
                            })}
                        </div>

                        {/* Browser Frame Preview */}
                        <div className="rounded-2xl sm:rounded-3xl border border-white/15 bg-[#0a0414] overflow-hidden shadow-[0_24px_60px_-20px_rgba(0,0,0,0.85)]">
                            {/* Top Window Bar */}
                            <div dir="ltr" className="flex items-center justify-between px-4 py-2.5 border-b border-white/10 bg-[#120722]">
                                <div className="flex items-center gap-1.5">
                                    <span className="w-2.5 h-2.5 rounded-full bg-rose-400/70" />
                                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400/70" />
                                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/70" />
                                </div>
                                <span className="text-[11px] font-mono text-white/45 truncate px-2">
                                    spirit-research-lab.com · {activeScreen.title}
                                </span>
                                <a
                                    href="https://spirit-research-lab.com/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={isHe ? 'פתיחת Spirit Research Lab' : 'Open live Spirit Research Lab'}
                                    className="text-gold-300/80 hover:text-gold-200 transition-colors"
                                >
                                    <ExternalLink className="w-3.5 h-3.5" />
                                </a>
                            </div>

                            {/* Screenshot Canvas */}
                            <div className="relative w-full bg-[#090312] overflow-hidden">
                                <AnimatePresence mode="wait">
                                    <motion.img
                                        key={activeScreen.id}
                                        src={activeScreen.src}
                                        alt={activeScreen.title}
                                        initial={{ opacity: 0, scale: 1.01 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0 }}
                                        transition={{ duration: 0.25 }}
                                        className="w-full h-auto block"
                                    />
                                </AnimatePresence>
                            </div>

                            {/* Caption Strip */}
                            <div className="px-5 py-3.5 border-t border-white/10 bg-[#120722] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-start">
                                <div>
                                    <p className="text-sm font-semibold text-white">{activeScreen.title}</p>
                                    <p className="text-xs sm:text-sm text-mystic-200/80 font-light">{activeScreen.caption}</p>
                                </div>
                                <a
                                    href="https://spirit-research-lab.com/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-xs font-mono text-gold-300 hover:text-gold-200 whitespace-nowrap inline-flex items-center gap-1"
                                >
                                    {isHe ? 'פתיחת האפליקציה החיה' : 'Open live app'}
                                    <ExternalLink className="w-3 h-3" />
                                </a>
                            </div>
                        </div>
                    </div>
                </Section>

                {/* 3. Six End-to-End Capabilities (Symmetric 3x2 / 2x3 / 1-col) */}
                <Section
                    id="capabilities"
                    className="py-16 sm:py-24 px-5 sm:px-6 border-t border-white/10 bg-[#0d041a]/55"
                >
                    <div className="max-w-6xl mx-auto space-y-12">
                        <div className="text-center space-y-3 max-w-3xl mx-auto">
                            <h2 className="text-xs sm:text-sm uppercase tracking-[0.25em] text-gold-400 font-bold">
                                {isHe ? 'השירותים שבאים לידי ביטוי כאן' : 'Services Demonstrated Here'}
                            </h2>
                            <h3 className="text-2xl sm:text-4xl md:text-5xl font-bold text-white font-rubik">
                                {isHe
                                    ? 'קח את הפלטפורמה המלאה — או רק את מה שצריך.'
                                    : 'Take the Full Platform—or Just What You Need.'}
                            </h3>
                            <p className="text-mystic-200/85 text-sm sm:text-base md:text-lg font-light leading-relaxed">
                                {isHe
                                    ? 'כל שכבה שמפעילה את Spirit Research Lab זמינה כשירות עבור האתר או הפלטפורמה העסקית שלך — כבנייה מלאה מאפס או כהטמעה נקייה בתוך מערכת קיימת.'
                                    : 'Every layer powering Spirit Research Lab is available as a service for your own website or business platform—built together from zero or integrated cleanly into what you already run.'}
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
                            {capabilities.map((cap, index) => (
                                <motion.div
                                    key={cap.title}
                                    initial={{ opacity: 0, y: 14 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, amount: 'some' }}
                                    transition={{ duration: 0.35, delay: index * 0.04 }}
                                    className={`glass-card p-6 sm:p-7 group ${cap.border} transition-colors duration-200 flex flex-col justify-between space-y-4`}
                                >
                                    <div className="flex items-center justify-between">
                                        <div className="w-11 h-11 rounded-2xl bg-white/[0.06] border border-white/10 flex items-center justify-center">
                                            <cap.icon className={`w-5 h-5 ${cap.accent}`} />
                                        </div>
                                        <span className="text-[10px] font-mono uppercase tracking-[0.14em] text-mystic-300/80">
                                            {cap.tag}
                                        </span>
                                    </div>
                                    <div className="space-y-2 text-start">
                                        <h4 className="text-lg sm:text-xl font-bold text-white leading-snug">
                                            {cap.title}
                                        </h4>
                                        <p className="text-mystic-200/85 text-sm font-light leading-relaxed">
                                            {cap.description}
                                        </p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </Section>

                {/* 4. How the System Connects (Clean Flow) */}
                <Section id="architecture-flow" className="py-14 sm:py-20 px-5 sm:px-6 border-t border-white/10 bg-[#0d041a]/45">
                    <div className="max-w-6xl mx-auto space-y-10">
                        <div className="text-center space-y-2 max-w-2xl mx-auto">
                            <h2 className="text-xs sm:text-sm uppercase tracking-[0.25em] text-mystic-300 font-bold">
                                {isHe ? 'איך הכול מתחבר' : 'How It Works Together'}
                            </h2>
                            <h3 className="text-2xl sm:text-4xl font-bold text-white font-rubik">
                                {isHe ? 'צינור אחד קוהרנטי, מהכניסה ועד ה-AI.' : 'One Coherent Pipeline, Start to Finish.'}
                            </h3>
                        </div>

                        <div className="flex flex-col lg:flex-row items-stretch justify-between gap-3 lg:gap-2">
                            {systemFlow.map((item, idx) => (
                                <div key={item.step} className="flex flex-col lg:flex-row items-center flex-1 gap-3 lg:gap-2">
                                    <div className="w-full rounded-2xl border border-white/10 bg-[#160a2a]/90 px-5 py-5 text-center space-y-1 flex flex-col justify-center min-h-[98px]">
                                        <span className="text-[11px] font-mono text-gold-400 tracking-widest">
                                            {item.step}
                                        </span>
                                        <p className="text-sm sm:text-base font-semibold text-white">
                                            {item.label}
                                        </p>
                                        <p className="text-xs text-mystic-200/80 font-light">
                                            {item.detail}
                                        </p>
                                    </div>
                                    {idx < systemFlow.length - 1 && (
                                        <FlowArrow
                                            className={`w-4 h-4 text-gold-400/80 shrink-0 ${isHe ? '-rotate-90 lg:rotate-0' : 'rotate-90 lg:rotate-0'}`}
                                            aria-hidden="true"
                                        />
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                </Section>

                {/* 5. Compact Unified Tech Logo Cluster (Asymmetrical flex-wrap kept as requested) */}
                <Section id="tech-stack" className="py-14 sm:py-18 px-5 sm:px-6 border-t border-white/10 bg-[#0d041a]/55">
                    <div className="max-w-4xl mx-auto space-y-7 text-center">
                        <div className="space-y-1.5">
                            <h2 className="text-xs uppercase tracking-[0.25em] text-mystic-300 font-bold">
                                {isHe ? 'מתחת למכסה המנוע' : 'Under the Hood'}
                            </h2>
                            <p className="text-sm sm:text-base text-mystic-200/85 font-light">
                                {isHe
                                    ? 'טכנולוגיות מוכחות בפרודקשן שמפעילות את המערכת החיה.'
                                    : 'Production-tested technologies powering the live system.'}
                            </p>
                        </div>

                        <div dir="ltr" className="glass-card px-6 py-7 sm:px-10 sm:py-8 flex flex-wrap items-center justify-center gap-6 sm:gap-8">
                            {TECH_CLUSTER.map((tech) => (
                                <a
                                    key={tech.name}
                                    href={tech.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={`Visit ${tech.name}`}
                                    title={tech.name}
                                    className="group flex flex-col items-center gap-2 transition-transform hover:scale-110"
                                >
                                    <div className="w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center">
                                        <img
                                            src={tech.logo}
                                            alt={tech.name}
                                            className="w-full h-full object-contain opacity-75 grayscale group-hover:opacity-100 group-hover:grayscale-0 transition-all duration-200"
                                        />
                                    </div>
                                    <span className="text-[10px] font-mono text-white/55 group-hover:text-gold-300 transition-colors">
                                        {tech.name}
                                    </span>
                                </a>
                            ))}
                        </div>
                    </div>
                </Section>

                {/* 6. Unified First-Person Closing CTA */}
                <Section id="cta" className="py-16 sm:py-24 px-5 sm:px-6 text-center border-t border-white/10 bg-[#0d041a]/70">
                    <div className="max-w-3xl mx-auto space-y-7">
                        {/* Subtle Cross-Link Bridge to Business AI Brain */}
                        <div className="rounded-2xl border border-idan-david-aviv-cyan/25 bg-[#091224]/85 px-5 py-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-start">
                            <p className="text-xs sm:text-sm text-white/80 font-light text-center sm:text-start">
                                {isHe
                                    ? 'כבר יש לך עסק עם מערכות קיימות ורוצה להוסיף עליהן שכבת AI חכמה?'
                                    : 'Already running a business with existing tools and want to add an AI layer on top?'}
                            </p>
                            <Link
                                to="/ai-brain"
                                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-idan-david-aviv-cyan hover:text-white transition-colors whitespace-nowrap shrink-0"
                            >
                                {isHe ? 'לעמוד Business AI Brain' : 'Explore Business AI Brain'}
                                <ChevronIcon className="w-4 h-4" />
                            </Link>
                        </div>

                        <h3 className="text-3xl sm:text-5xl md:text-6xl font-black text-white leading-tight">
                            {isHe ? (
                                <>
                                    מאפס לפרודקשן <br /> <span className="text-gold-400">בקצב שלך.</span>
                                </>
                            ) : (
                                <>
                                    From 0 to Production <br /> <span className="text-gold-400">At your own pace.</span>
                                </>
                            )}
                        </h3>
                        <p className="text-base sm:text-xl text-mystic-200/90 font-light max-w-2xl mx-auto leading-relaxed">
                            {isHe
                                ? 'בין אם צריך פלטפורמה מותאמת אישית מאפס או יכולת אחת שמצטרפת לאתר קיים, אני מתכנן אותה נקי סביב המטרות העסקיות שלך — כדי שתוכל לעלות לאוויר מהר ולהישאר בשליטה.'
                                : 'Whether you need a complete custom platform built from the ground up or a single capability plugged into an existing website, I architect it cleanly around your real business goals—so you can launch fast and stay in control.'}
                        </p>

                        <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
                            <span className="px-3.5 py-1.5 rounded-full bg-[#160a2a]/90 border border-white/10 text-[10px] sm:text-xs text-mystic-200 uppercase tracking-widest font-semibold">
                                {isHe ? 'עיצוב מותאם RTL' : 'RTL-Safe Design'}
                            </span>
                            <span className="px-3.5 py-1.5 rounded-full bg-[#160a2a]/90 border border-white/10 text-[10px] sm:text-xs text-mystic-200 uppercase tracking-widest font-semibold">
                                {isHe ? 'ארכיטקטורה מודולרית' : 'Modular Architecture'}
                            </span>
                            <span className="px-3.5 py-1.5 rounded-full bg-[#160a2a]/90 border border-white/10 text-[10px] sm:text-xs text-mystic-200 uppercase tracking-widest font-semibold">
                                {isHe ? 'מערכות מוכנות ל-AI' : 'AI-Ready Systems'}
                            </span>
                        </div>

                        <div className="pt-2">
                            <Link
                                to="/#contact"
                                className="amber-glass px-9 sm:px-12 py-4 rounded-full text-gold-50 font-black text-lg sm:text-xl shadow-[0_0_36px_rgba(217,119,6,0.28)] transition-transform hover:scale-[1.03] inline-flex items-center whitespace-nowrap group cursor-pointer"
                            >
                                {isHe ? 'בוא נמפה את הפלטפורמה שלך' : "Let's map your platform"}
                                <ChevronIcon className={`inline-block ms-2 transition-transform ${isHe ? 'group-hover:-translate-x-1' : 'group-hover:translate-x-1'}`} />
                            </Link>
                        </div>
                        <p className="text-mystic-300/80 uppercase tracking-widest text-[11px] font-semibold">
                            {isHe
                                ? 'זמין לבניית פלטפורמות מותאמות אישית, שדרוגים מודולריים וליווי ארכיטקטוני'
                                : 'Available for Custom Platforms, Modular Upgrades & Strategic Architecture'}
                        </p>
                    </div>
                </Section>
            </div>
        </main>
    )
}
