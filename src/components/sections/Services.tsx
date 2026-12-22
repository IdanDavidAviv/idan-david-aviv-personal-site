import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { BrainCircuit, Bot, Layers, Compass, ArrowUpRight } from 'lucide-react'
import Section from '@/components/ui/Section'
import { useSiteLang } from '@/contexts/AIBrainLangContext'

type ServiceAccent = 'white' | 'gold' | 'purple' | 'blue'

interface ServiceItem {
    title: string;
    description: string;
    icon: React.ReactNode;
    accent: ServiceAccent;
    badge?: string;
    link?: string;
    linkText?: string;
}

const ACCENT_STYLES: Record<ServiceAccent, {
    cardBorder: string;
    iconBox: string;
    badge: string;
    titleHover: string;
    link: string;
}> = {
    white: {
        cardBorder: 'border-white/35 hover:border-white/75 hover:shadow-[0_0_40px_-10px_rgba(255,255,255,0.3)]',
        iconBox: 'bg-white/10 group-hover:bg-white/20',
        badge: 'bg-white/10 text-white border-white/35',
        titleHover: 'group-hover:text-white',
        link: 'text-white/90 hover:text-white',
    },
    gold: {
        cardBorder: 'border-idan-david-aviv-gold/35 hover:border-idan-david-aviv-gold/70 hover:shadow-[0_0_40px_-10px_rgba(251,191,36,0.28)]',
        iconBox: 'bg-idan-david-aviv-gold/10 group-hover:bg-idan-david-aviv-gold/20',
        badge: 'bg-idan-david-aviv-gold/10 text-idan-david-aviv-gold border-idan-david-aviv-gold/35',
        titleHover: 'group-hover:text-idan-david-aviv-gold',
        link: 'text-idan-david-aviv-gold hover:text-white',
    },
    purple: {
        cardBorder: 'border-idan-david-aviv-purple/30 hover:border-idan-david-aviv-purple/65 hover:shadow-[0_0_40px_-10px_rgba(168,85,247,0.28)]',
        iconBox: 'bg-idan-david-aviv-purple/10 group-hover:bg-idan-david-aviv-purple/20',
        badge: 'bg-idan-david-aviv-purple/10 text-purple-300 border-idan-david-aviv-purple/30',
        titleHover: 'group-hover:text-purple-300',
        link: 'text-purple-300 hover:text-white',
    },
    blue: {
        cardBorder: 'border-[#1d4ed8]/35 hover:border-[#60a5fa]/65 hover:shadow-[0_0_40px_-10px_rgba(29,78,216,0.35)]',
        iconBox: 'bg-[#1d4ed8]/15 group-hover:bg-[#1d4ed8]/25',
        badge: 'bg-[#1d4ed8]/15 text-[#60a5fa] border-[#1d4ed8]/40',
        titleHover: 'group-hover:text-[#60a5fa]',
        link: 'text-[#60a5fa] hover:text-white',
    },
}

const SERVICES: ServiceItem[] = [
    {
        title: "Business AI Brain",
        badge: "Flagship Architecture",
        description: "Sovereign enterprise AI infrastructure connecting your files, CRM, and team knowledge into a dedicated reasoning engine with deterministic truth data.",
        icon: <BrainCircuit className="w-6 h-6 text-white -scale-x-100" />,
        accent: "white",
        link: "/ai-brain",
        linkText: "Explore AI Brain",
    },
    {
        title: "Autonomous AI Agents",
        description: "Custom multi-agent workflows and background agentic systems designed to execute complex, multi-step operations without manual intervention.",
        icon: <Bot className="w-6 h-6 text-idan-david-aviv-gold" />,
        accent: "gold",
    },
    {
        title: "AI Architecture & Systems Integration",
        description: "Practical, secure integration of LLMs with your existing operational stack — Monday, Priority, CRM, APIs, and proprietary databases.",
        icon: <Layers className="w-6 h-6 text-purple-300" />,
        accent: "purple",
        link: "/spirit-research-lab",
        linkText: "See Live Platform Case Study",
    },
    {
        title: "Strategic AI Consulting",
        description: "Direct, 1-on-1 technical guidance for founders and leadership teams. We map bottlenecks, eliminate noise, and design your AI roadmap.",
        icon: <Compass className="w-6 h-6 text-[#60a5fa]" />,
        accent: "blue",
    }
]

const SERVICES_HE: ServiceItem[] = [
    {
        title: "מוח AI לעסק",
        badge: "ארכיטקטורת דגל",
        description: "תשתית AI ריבונית לעסק המחברת קבצים, CRM וידע צוותי למנוע הסקה ייעודי המבוסס על נתוני אמת ובאישור שלכם.",
        icon: <BrainCircuit className="w-6 h-6 text-white -scale-x-100" />,
        accent: "white",
        link: "/ai-brain",
        linkText: "לעמוד Business AI Brain",
    },
    {
        title: "סוכני AI אוטונומיים",
        description: "תכנון והטמעה של תהליכי מולטי-סוכנים ומערכות רקע חכמות שמבצעות משימות רב-שלביות מורכבות במינימום התערבות ידנית.",
        icon: <Bot className="w-6 h-6 text-idan-david-aviv-gold" />,
        accent: "gold",
    },
    {
        title: "ארכיטקטורת AI ואינטגרציית מערכות",
        description: "חיבור מעשי ומאובטח של מודלי AI ופלטפורמות מותאמות אישית למערכות הקיימות שלכם — CRM, APIs, בסיסי נתונים ותשתיות ענן.",
        icon: <Layers className="w-6 h-6 text-purple-300" />,
        accent: "purple",
        link: "/spirit-research-lab",
        linkText: "ל-Case Study החי של פלטפורמה מלאה",
    },
    {
        title: "ייעוץ AI אסטרטגי",
        description: "ליווי טכנולוגי ישיר 1 על 1 ליזמים, מנכ\"לים ומנהלים טכנולוגיים. ממפים צווארי בקבוק, מנקים רעש ובונים מפת דרכים ברורה.",
        icon: <Compass className="w-6 h-6 text-[#60a5fa]" />,
        accent: "blue",
    }
]

export default function Services() {
    const { isHe } = useSiteLang()
    const items = isHe ? SERVICES_HE : SERVICES

    return (
        <Section id="services" className="pb-16 md:pb-24">
            <div className="text-center mb-16 pt-12 md:pt-16 px-4">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 'some' }}
                    transition={{ delay: 0.1 }}
                    className={`text-4xl md:text-6xl font-bold text-white mb-6 ${isHe ? 'tracking-tight' : 'uppercase tracking-tighter'}`}
                >
                    {isHe ? (
                        <>שירותים <span className="text-idan-david-aviv-gold">שאני מציע</span></>
                    ) : (
                        <>Services <span className="text-idan-david-aviv-gold">I Offer</span></>
                    )}
                </motion.h2>
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 'some' }}
                    transition={{ delay: 0.2 }}
                    className="max-w-2xl mx-auto text-idan-david-aviv-gold/80 text-lg md:text-xl font-light"
                >
                    {isHe
                        ? 'מערכות AI ריבוניות, ארכיטקטורות סוכנים וייעוץ טכנולוגי אסטרטגי.'
                        : 'Sovereign AI systems, agentic architectures, and strategic technical consulting.'}
                </motion.p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto px-4 md:px-8">
                {items.map((service, index) => (
                    <ServiceCard key={index} {...service} index={index} />
                ))}
            </div>
        </Section>
    )
}

function ServiceCard({ title, description, icon, accent, badge, link, linkText, index }: ServiceItem & { index: number }) {
    const styles = ACCENT_STYLES[accent]

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ delay: 0.1 + index * 0.1 }}
            className={`flex flex-col p-8 rounded-[2rem] bg-white/[0.02] backdrop-blur-3xl border transition-all duration-500 group relative overflow-hidden ${styles.cardBorder}`}
        >
            <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

            <div className="flex items-center justify-between mb-6">
                <div
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-all duration-500 shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)] ${styles.iconBox}`}
                >
                    {icon}
                </div>

                {badge && (
                    <span className={`text-[10px] uppercase tracking-wider px-3 py-1 rounded-full border font-mono font-medium ${styles.badge}`}>
                        {badge}
                    </span>
                )}
            </div>

            <h3
                className={`text-2xl font-bold text-white mb-3 tracking-tight transition-colors duration-500 ${styles.titleHover}`}
            >
                {title}
            </h3>

            <p className="text-white/50 text-sm md:text-base leading-relaxed group-hover:text-white/70 transition-colors duration-500 font-light flex-grow">
                {description}
            </p>

            {link && (
                <div className="pt-4 mt-auto">
                    <Link
                        to={link}
                        className={`inline-flex items-center gap-2 text-sm font-medium transition-colors duration-300 group/link ${styles.link}`}
                    >
                        <span>{linkText}</span>
                        <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                    </Link>
                </div>
            )}
        </motion.div>
    )
}
