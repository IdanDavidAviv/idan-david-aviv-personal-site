import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
    ArrowRight,
    Blocks,
    ChevronRight,
    CreditCard,
    Database,
    Server,
    ShieldCheck,
    Sparkles
} from 'lucide-react'
import Section from '@/components/ui/Section'

const CAPABILITIES = [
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
            'Subscriptions, one-time payments, checkout flows, and commercial access gates engineered cleanly for real revenue and simple management.',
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

const SYSTEM_FLOW = [
    { step: '01', label: 'User & Entry', detail: 'Fast, clear interface' },
    { step: '02', label: 'Auth & Access', detail: 'Identity & permissions' },
    { step: '03', label: 'Billing & Backend', detail: 'Payments & API logic' },
    { step: '04', label: 'Data at Scale', detail: 'Structured storage' },
    { step: '05', label: 'AI Experience', detail: 'Value for end users' }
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
 * Framed as a live production case study demonstrating end-to-end custom platform capabilities.
 */
export default function SpiritResearchLabShowcase() {
    useEffect(() => {
        document.title = 'Spirit Research Lab — Live Platform Case Study | Idan David-Aviv'
    }, [])

    return (
        <main className="min-h-screen w-full bg-spirit-themed pt-24 pb-20 px-4 md:px-8 lg:px-12 flex flex-col items-center">
            <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
                className="w-full max-w-7xl mystical-bg rounded-[2.5rem] overflow-hidden border border-white/10 shadow-[0_0_100px_rgba(0,0,0,0.6)] relative"
            >
                {/* Internal Glow Accents */}
                <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-40">
                    <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-purple-600/20 blur-[120px] rounded-full" />
                    <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-gold-600/10 blur-[120px] rounded-full" />
                </div>

                {/* 1. Hero — Live Product Case Study */}
                <Section
                    id="showcase-hero"
                    fullWidth
                    className="relative min-h-[calc(100vh-7rem)] flex flex-col items-center justify-center py-8 md:py-12 px-6"
                >
                    <div className="relative z-10 text-center space-y-6 md:space-y-7 max-w-4xl">
                        <motion.div
                            initial={{ opacity: 0, y: 24 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.1 }}
                            className="flex flex-col items-center space-y-4 md:space-y-5"
                        >
                            <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-gold-500/10 border border-gold-400/30 text-[11px] font-mono uppercase tracking-[0.2em] text-gold-300">
                                Live Case Study · Custom Platform
                            </span>
                            <motion.img
                                initial={{ scale: 0.85, rotate: -6 }}
                                animate={{ scale: 1, rotate: 0 }}
                                transition={{ duration: 1.2, type: 'spring', bounce: 0.35 }}
                                src="/assets/flask-only-no-bg.png"
                                alt="Spirit Research Lab Flask"
                                className="w-24 h-24 md:w-28 md:h-28 object-contain drop-shadow-[0_0_50px_rgba(255,215,0,0.45)]"
                            />
                            <div className="space-y-3">
                                <img
                                    src="/assets/spirit-research-lab-fulltext-no-bg.png"
                                    alt="Spirit Research Lab"
                                    className="h-12 md:h-20 lg:h-22 object-contain opacity-95 drop-shadow-[0_0_30px_rgba(255,255,255,0.15)] mx-auto"
                                />
                                <div className="h-1 w-24 bg-gold-500/40 mx-auto rounded-full blur-[1px]" />
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.45, duration: 0.9 }}
                            className="space-y-4"
                        >
                            <h1 className="text-2xl sm:text-3xl md:text-5xl font-bold tracking-tight text-white/95 font-rubik">
                                Built to Prove What a <span className="text-idan-david-aviv-gold">Custom Platform</span> Can Do.
                            </h1>
                            <p className="text-base md:text-xl text-mystic-200 font-light leading-relaxed max-w-3xl mx-auto">
                                Spirit Research Lab is a live, standalone system for astrological, numerological, and Kabbalistic personal research—and a practical example of the end-to-end web platforms I architect and build for businesses.
                            </p>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 16 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.75, duration: 0.7 }}
                            className="flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-5 pt-2"
                        >
                            <motion.a
                                href="https://spirit-research-lab.com/"
                                target="_blank"
                                rel="noopener noreferrer"
                                whileHover={{
                                    scale: 1.04,
                                    backgroundColor: '#f5a623',
                                    boxShadow: '0 20px 40px rgba(224, 128, 0, 0.3)'
                                }}
                                whileTap={{ scale: 0.98 }}
                                transition={{ type: 'spring', stiffness: 400, damping: 14 }}
                                className="w-full sm:w-auto bg-[#e08000] text-[#1e1b4b] px-9 py-4 rounded-[1.5rem] font-bold text-base md:text-lg shadow-[0_4px_20px_rgba(224,128,0,0.3)] flex items-center justify-center cursor-pointer select-none"
                                aria-label="Go see Spirit Research Lab"
                            >
                                Go see the lab
                            </motion.a>
                            <Link
                                to="/#contact"
                                className="w-full sm:w-auto px-8 py-4 rounded-[1.5rem] border border-white/20 bg-white/[0.05] hover:bg-white/[0.1] hover:border-gold-400/40 text-white/90 font-semibold text-base md:text-lg transition-all flex items-center justify-center gap-2 backdrop-blur-md"
                            >
                                Build something similar
                                <ChevronRight className="w-5 h-5" />
                            </Link>
                        </motion.div>
                    </div>
                </Section>

                {/* 2. Six End-to-End Capabilities (Symmetric 3x2 / 2x3 / 1-col) */}
                <Section
                    id="capabilities"
                    className="py-20 md:py-28 px-6 border-t border-white/5 bg-gradient-to-b from-transparent to-mystic-500/[0.05]"
                >
                    <div className="max-w-6xl mx-auto space-y-14">
                        <div className="text-center space-y-4 max-w-3xl mx-auto">
                            <h2 className="text-xs md:text-sm uppercase tracking-[0.35em] text-gold-400 font-bold">
                                Services Demonstrated Here
                            </h2>
                            <h3 className="text-3xl md:text-5xl font-bold text-white/95 font-rubik">
                                Take the Full Platform—or Just What You Need.
                            </h3>
                            <p className="text-mystic-300 text-base md:text-lg font-light leading-relaxed">
                                Every layer powering Spirit Research Lab is available as a service for your own website or business platform—either built together from zero or integrated cleanly into what you already run.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-7">
                            {CAPABILITIES.map((cap, index) => (
                                <motion.div
                                    key={cap.title}
                                    initial={{ opacity: 0, y: 18 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, amount: 'some' }}
                                    transition={{ duration: 0.45, delay: index * 0.05 }}
                                    whileHover={{ y: -4 }}
                                    className={`glass-card p-7 md:p-8 group border-white/10 ${cap.border} transition-all duration-300 flex flex-col justify-between space-y-5`}
                                >
                                    <div className="flex items-center justify-between">
                                        <div className="w-12 h-12 rounded-2xl bg-white/[0.05] border border-white/10 flex items-center justify-center group-hover:bg-white/[0.09] transition-colors">
                                            <cap.icon className={`w-6 h-6 ${cap.accent}`} />
                                        </div>
                                        <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-mystic-400">
                                            {cap.tag}
                                        </span>
                                    </div>
                                    <div className="space-y-2.5 text-left">
                                        <h4 className="text-xl font-bold text-white/95 leading-snug">
                                            {cap.title}
                                        </h4>
                                        <p className="text-mystic-300/90 text-sm md:text-[15px] font-light leading-relaxed">
                                            {cap.description}
                                        </p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </Section>

                {/* 3. How the System Connects (Clean Flow) */}
                <Section id="architecture-flow" className="py-16 md:py-24 px-6 border-t border-white/5 bg-white/[0.01]">
                    <div className="max-w-6xl mx-auto space-y-12">
                        <div className="text-center space-y-3 max-w-2xl mx-auto">
                            <h2 className="text-xs md:text-sm uppercase tracking-[0.35em] text-mystic-400 font-bold">
                                How It Works Together
                            </h2>
                            <h3 className="text-2xl md:text-4xl font-bold text-white/95 font-rubik">
                                One Coherent Pipeline, Start to Finish.
                            </h3>
                        </div>

                        <div className="flex flex-col lg:flex-row items-stretch justify-between gap-3 lg:gap-2">
                            {SYSTEM_FLOW.map((item, idx) => (
                                <div key={item.step} className="flex flex-col lg:flex-row items-center flex-1 gap-3 lg:gap-2">
                                    <div className="w-full rounded-2xl border border-white/10 bg-[#140826]/70 backdrop-blur-md px-5 py-5 text-center space-y-1.5 flex flex-col justify-center min-h-[104px]">
                                        <span className="text-[11px] font-mono text-gold-400/90 tracking-widest">
                                            {item.step}
                                        </span>
                                        <p className="text-sm md:text-base font-semibold text-white/95">
                                            {item.label}
                                        </p>
                                        <p className="text-xs text-mystic-300/80 font-light">
                                            {item.detail}
                                        </p>
                                    </div>
                                    {idx < SYSTEM_FLOW.length - 1 && (
                                        <ArrowRight className="w-4 h-4 text-gold-400/70 shrink-0 rotate-90 lg:rotate-0" aria-hidden="true" />
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                </Section>

                {/* 4. Compact Unified Tech Logo Cluster */}
                <Section id="tech-stack" className="py-16 md:py-20 px-6 border-t border-white/5">
                    <div className="max-w-4xl mx-auto space-y-8 text-center">
                        <div className="space-y-2">
                            <h2 className="text-xs uppercase tracking-[0.35em] text-mystic-400 font-bold">
                                Under the Hood
                            </h2>
                            <p className="text-sm md:text-base text-mystic-300/90 font-light">
                                Reliable, production-tested technologies powering the live system.
                            </p>
                        </div>

                        <div className="glass-card px-6 py-7 md:px-10 md:py-8 border-white/10 flex flex-wrap items-center justify-center gap-6 md:gap-8">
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
                                    <div className="w-9 h-9 md:w-10 md:h-10 flex items-center justify-center">
                                        <img
                                            src={tech.logo}
                                            alt={tech.name}
                                            className="w-full h-full object-contain opacity-70 grayscale group-hover:opacity-100 group-hover:grayscale-0 transition-all duration-300"
                                        />
                                    </div>
                                    <span className="text-[10px] font-mono text-white/45 group-hover:text-gold-300 transition-colors">
                                        {tech.name}
                                    </span>
                                </a>
                            ))}
                        </div>
                    </div>
                </Section>

                {/* 5. Design Synthesis & CTA */}
                <Section id="cta" className="py-20 md:py-28 px-6 text-center relative overflow-hidden border-t border-white/5">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-gold-600/5 blur-[120px] rounded-full pointer-events-none" />
                    <div className="max-w-4xl mx-auto space-y-10 relative z-10">
                        <h3 className="text-4xl md:text-6xl font-black text-white/95 leading-tight">
                            From 0 to Production <br /> <span className="text-gold-400">At your own pace.</span>
                        </h3>
                        <p className="text-lg md:text-2xl text-mystic-300 font-light max-w-2xl mx-auto leading-relaxed">
                            Whether you need a complete custom platform or a single capability plugged into an existing website, let&apos;s map out the cleanest path forward.
                        </p>

                        <motion.div
                            initial={{ opacity: 0, y: 24 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 'some' }}
                            className="glass-card p-8 md:p-12 border-gold-500/20 bg-gradient-to-br from-gold-500/[0.02] to-transparent overflow-hidden relative"
                        >
                            <div className="absolute top-0 left-0 w-1 h-full bg-gold-500/20" />
                            <div className="space-y-6 text-left max-w-2xl">
                                <h4 className="text-xs md:text-sm uppercase tracking-[0.3em] text-gold-500 font-bold">
                                    The Design Synthesis
                                </h4>
                                <h5 className="text-2xl md:text-3xl font-bold text-white/90 leading-snug">
                                    Bridging the gap between <span className="text-gold-300 italic">Myth</span> and <span className="text-gold-300 italic">Method</span>.
                                </h5>
                                <p className="text-mystic-300/90 leading-relaxed font-light text-base md:text-lg">
                                    My approach is rooted in <strong className="font-semibold text-white/95">Structural Immersion</strong>. We don&apos;t just build interfaces; we architect environments. By fusing high-fidelity Glassmorphism with RTL-first Hebrew compliance and strictly governed Type systems, we create digital spaces that feel alive, stable, and deeply purposeful.
                                </p>
                                <div className="flex flex-wrap gap-3 pt-2">
                                    <div className="px-4 py-2 rounded-full bg-white/[0.03] border border-white/5 text-[10px] text-mystic-300 uppercase tracking-widest font-bold">
                                        RTL-Safe Design
                                    </div>
                                    <div className="px-4 py-2 rounded-full bg-white/[0.03] border border-white/5 text-[10px] text-mystic-300 uppercase tracking-widest font-bold">
                                        Modular Architecture
                                    </div>
                                    <div className="px-4 py-2 rounded-full bg-white/[0.03] border border-white/5 text-[10px] text-mystic-300 uppercase tracking-widest font-bold">
                                        AI-Ready Systems
                                    </div>
                                </div>
                            </div>
                            <img
                                src="/assets/flask-only-no-bg.png"
                                alt=""
                                className="absolute -bottom-10 -right-10 w-48 h-48 object-contain opacity-[0.03] rotate-12 pointer-events-none"
                            />
                        </motion.div>

                        <Link
                            to="/#contact"
                            className="amber-glass premium-glow px-9 sm:px-14 py-4 sm:py-5 rounded-full text-gold-50 font-black text-lg sm:text-2xl shadow-[0_0_50px_rgba(217,119,6,0.3)] transition-all inline-flex items-center whitespace-nowrap group cursor-pointer"
                        >
                            Contact for Calibration
                            <ChevronRight className="inline-block ml-2 sm:ml-3 group-hover:translate-x-1 transition-transform" />
                        </Link>
                        <p className="text-mystic-400 uppercase tracking-widest text-xs font-bold pt-2">
                            Available for Custom Platforms, Modular Upgrades &amp; Architect-as-a-Service
                        </p>
                    </div>
                </Section>

                <div className="h-1 w-2/3 mx-auto bg-gradient-to-r from-transparent via-gold-500/30 to-transparent blur-sm rounded-full absolute bottom-8 left-1/2 -translate-x-1/2" />
            </motion.div>
        </main>
    )
}
