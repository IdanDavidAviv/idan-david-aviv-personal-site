import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, Brain, Dna, Sparkles, Activity } from 'lucide-react'
import Section from '@/components/ui/Section'
import { cn } from '@/lib/utils'
import { useSiteLang } from '@/contexts/AIBrainLangContext'

const KNOWLEDGE_STRUCTURE_HE = [
    {
        title: "הליבה הביולוגית וההתנהגותית",
        supTitle: "המקור",
        icon: Activity,
        color: "text-idan-david-aviv-blue",
        bg: "bg-idan-david-aviv-blue/10",
        border: "border-idan-david-aviv-blue/20",
        items: ["טבע ואנשים", "מדעי הטבע", "המוח האנושי והחוויה האנושית"]
    },
    {
        title: "הליבה המבנית והמערכתית",
        supTitle: "המבנה",
        icon: Dna,
        color: "text-idan-david-aviv-cyan",
        bg: "bg-idan-david-aviv-cyan/10",
        border: "border-idan-david-aviv-cyan/20",
        items: ["בינה מלאכותית (AI)", "מדעי הנתונים, למידת מכונה ולמידה עמוקה", "ארכיטקטורת תוכנה ומערכות", "מדעים מדויקים והנדסה"]
    },
    {
        title: "ליבת ההקשר והמחקר האישי",
        supTitle: "ההקשר",
        icon: Sparkles,
        color: "text-idan-david-aviv-purple",
        bg: "bg-idan-david-aviv-purple/10",
        border: "border-idan-david-aviv-purple/20",
        items: ["עבודה רגשית ואינטואיציה", "קבלה קלאסית ומעשית", "אסטרולוגיה ונומרולוגיה"]
    }
]

const KNOWLEDGE_STRUCTURE = [
    {
        title: "The Biological & Behavioral Core",
        supTitle: "The Source",
        icon: Activity,
        color: "text-idan-david-aviv-blue",
        bg: "bg-idan-david-aviv-blue/10",
        border: "border-idan-david-aviv-blue/20",
        items: [
            "Nature and people",
            "Natural Sciences",
            "The Human Mind & Human Experience",

        ]
    },
    {
        title: "The Structural & Systems Core",
        supTitle: "The Body",
        icon: Dna,
        color: "text-idan-david-aviv-cyan",
        bg: "bg-idan-david-aviv-cyan/10",
        border: "border-idan-david-aviv-cyan/20",
        items: [
            "Artificial Intelligence (AI)",
            "Data Science, Machine & Deep Learning",
            "Software & System Architectures",
            "Exact Sciences & Engineering"
        ]
    },
    {
        title: "The Metaphysical & Diagnostic Core",
        supTitle: "The Context",
        icon: Sparkles,
        color: "text-idan-david-aviv-purple",
        bg: "bg-idan-david-aviv-purple/10",
        border: "border-idan-david-aviv-purple/20",
        items: [
            "Emotional Work & Intuition",
            "Classical & Practical Kabbalah",
            "Astrology & Numerology"
        ]
    }
]

export default function WorldOfInterests() {
    const { isHe } = useSiteLang();
    const [isOpen, setIsOpen] = useState(false);
    const structure = isHe ? KNOWLEDGE_STRUCTURE_HE : KNOWLEDGE_STRUCTURE;

    return (
        <Section id="world-of-interests" className="pb-16 px-6">
            <div className="w-full max-w-5xl mx-auto flex flex-col items-center">

                <div className="w-full rounded-2xl border border-white/5 bg-white/[0.02] overflow-hidden transition-all duration-500">
                    {/* The Single Collapsible Header */}
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className={cn(
                            "w-full flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 p-6 md:p-8 cursor-pointer hover:bg-white/[0.04] transition-colors text-left",
                            isOpen && "bg-white/[0.04]"
                        )}
                    >
                        <div className="flex flex-col sm:flex-row sm:items-center gap-4 w-full">
                            <div className="flex items-center justify-between sm:justify-start gap-3 w-full sm:w-auto">
                                <div className="flex items-center gap-3">
                                    <div className="p-3 rounded-xl bg-white/5 border border-white/10 shrink-0">
                                        <Brain className="w-6 h-6 text-white/80" />
                                    </div>
                                    <h3 className="sm:hidden text-xl font-medium text-white/90">
                                        {isHe ? 'מקורות השראה' : 'Sources of inspiration'}
                                    </h3>
                                </div>
                                <motion.div
                                    animate={{ rotate: isOpen ? 180 : 0 }}
                                    transition={{ duration: 0.3 }}
                                    className="p-2 sm:hidden shrink-0"
                                >
                                    <ChevronDown className="w-6 h-6 text-white/40" />
                                </motion.div>
                            </div>
                            <div className="text-start w-full">
                                <h3 className="hidden sm:block text-xl md:text-2xl font-medium text-white/90">
                                    {isHe ? 'מקורות השראה' : 'Sources of inspiration'}
                                </h3>
                                <p className="text-white/50 text-sm md:text-base font-light mt-1 leading-relaxed">
                                    {isHe ? (
                                        <>
                                            לאורך הדרך אספתי מגוון רחב של תחומי עניין — מבינה מלאכותית והנדסה ועד עומקי התודעה האנושית. <br className="hidden sm:inline" />
                                            {' '}אני אוהב לראות איך העולמות השונים האלה מתחברים בצורות מפתיעות ועוזרים להבין את התמונה הגדולה.
                                            <br className="hidden sm:inline" />
                                            {' '}מוזמנים להציץ בתחומים שמעוררים בי השראה — אולי תמצאו משהו שידליק גם את הסקרנות שלכם.
                                        </>
                                    ) : (
                                        <>
                                            On my journey, I&apos;ve collected a wide range of interests—from artificial intelligence to the depths of human consciousness. <br className="hidden sm:inline" />
                                            {' '}I love seeing how these seemingly different worlds connect in unexpected ways to help make sense of the bigger picture.
                                            <br className="hidden sm:inline" />
                                            {' '}I invite you to explore the fields that inspire me. Maybe you&apos;ll find something that sparks your curiosity too.
                                        </>
                                    )}
                                </p>
                            </div>
                        </div>
                        <motion.div
                            animate={{ rotate: isOpen ? 180 : 0 }}
                            transition={{ duration: 0.3 }}
                            className="p-2 hidden sm:block shrink-0"
                        >
                            <ChevronDown className="w-6 h-6 text-white/40" />
                        </motion.div>
                    </button>

                    {/* The Expanded Content Area */}
                    <AnimatePresence>
                        {isOpen && (
                            <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }} // smooth spring-like ease
                            >
                                <div className="p-6 md:p-8 pt-0 mt-4">
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
                                        {structure.map((group, idx) => (
                                            <div key={idx} className="flex flex-col space-y-4">
                                                {/* Group Header */}
                                                <div className="flex flex-col space-y-3 mb-2">
                                                    <span className={cn("text-[11px] font-bold tracking-[0.2em] uppercase opacity-80", group.color)}>
                                                        {group.supTitle}
                                                    </span>
                                                    <div className="flex items-center gap-3">
                                                        <div className={cn("p-2 rounded-lg", group.bg, group.border, "border")}>
                                                            <group.icon className={cn("w-4 h-4", group.color)} />
                                                        </div>
                                                        <h4 className="text-white/90 font-medium text-[13px] tracking-wide uppercase">
                                                            {group.title}
                                                        </h4>
                                                    </div>
                                                </div>

                                                {/* Items List */}
                                                <ul className="flex flex-col space-y-2">
                                                    {group.items.map((item, i) => (
                                                        <li key={i} className="flex items-start gap-2 text-white/60 text-sm leading-relaxed font-light">
                                                            <span className="text-white/20 mt-1">•</span>
                                                            {item}
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </Section>
    )
}
