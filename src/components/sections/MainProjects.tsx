import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import Section from '@/components/ui/Section'
import GlassCard from '@/components/ui/GlassCard'
import { cn } from '@/lib/utils'
import { useSiteLang } from '@/contexts/AIBrainLangContext'

/**
 * WorkGrid Section - Displays ranked experience and projects.
 * Powered by high-integrity Zod-validated data.
 */
export default function MainProjects() {
  const { isHe } = useSiteLang()
  const projects = [
    {
      section: "Business AI Brain",
      text: isHe
        ? "שכבת AI ריבונית המחברת את הידע, הנהלים והמערכות של העסק — מבוססת נתוני אמת ובשליטה ובאישור מלא שלכם."
        : "Sovereign AI layer connecting your business knowledge, playbooks, and tools — grounded in real data under your full approval.",
      status: isHe ? "מוצר דגל" : "Flagship",
      route: "/ai-brain",
      image: "/assets/ai-brain/hero-brain.png",
      theme: "ai-brain"
    },
    {
      section: "Spirit Research Lab",
      text: isHe
        ? "Case Study חי לפלטפורמה מותאמת אישית — אחסון נתוני עתק, משתמשים והרשאות, סליקה, תשתיות Backend ו-AI מקצה לקצה."
        : "Live custom platform case study — large-scale data, user auth, billing, backend services, and AI built end-to-end.",
      status: isHe ? "חי" : "Live",
      route: "/spirit-research-lab",
      image: "/assets/flask-only-no-bg.png",
      theme: "srl"
    }
  ];

  const getThemeClasses = (theme: string) => {
    switch (theme) {
      case "ai-brain": // Crisp White (matching Header AI Brain pill)
        return {
          border: "border-white/30 hover:border-white/75",
          shadow: "hover:shadow-[0_0_40px_-8px_rgba(255,255,255,0.35)]",
          text: "group-hover:text-white",
          glow: "bg-white/20",
          badge: "text-white border-white/35 bg-white/10"
        };
      case "virgo": // Cyan
        return {
          border: "border-idan-david-aviv-cyan/20 hover:border-idan-david-aviv-cyan/50",
          shadow: "hover:shadow-[0_0_40px_-10px_rgba(44,179,241,0.3)]",
          text: "group-hover:text-idan-david-aviv-cyan",
          glow: "bg-idan-david-aviv-cyan/20",
          badge: "text-idan-david-aviv-cyan border-idan-david-aviv-cyan/20 bg-idan-david-aviv-cyan/5"
        };
      case "dna": // Gold
        return {
          border: "border-idan-david-aviv-gold/20 hover:border-idan-david-aviv-gold/50",
          shadow: "hover:shadow-[0_0_40px_-10px_rgba(251,191,36,0.3)]",
          text: "group-hover:text-idan-david-aviv-gold",
          glow: "bg-idan-david-aviv-gold/20",
          badge: "text-idan-david-aviv-gold border-idan-david-aviv-gold/20 bg-idan-david-aviv-gold/5"
        };
      case "srl": // Purple
        return {
          border: "border-idan-david-aviv-purple/20 hover:border-idan-david-aviv-purple/50",
          shadow: "hover:shadow-[0_0_40px_-10px_rgba(168,85,247,0.3)]",
          text: "group-hover:text-idan-david-aviv-purple",
          glow: "bg-idan-david-aviv-purple/20",
          badge: "text-purple-300 border-idan-david-aviv-purple/35 bg-idan-david-aviv-purple/10"
        };
      default:
        return {
          border: "border-white/10 hover:border-white/30",
          shadow: "hover:shadow-[0_0_30px_rgba(255,255,255,0.1)]",
          text: "group-hover:text-white",
          glow: "bg-white/10",
          badge: "text-white border-white/20 bg-white/5"
        };
    }
  };

  return (
    <Section id="work" className="space-y-12">
      <div className="space-y-4">
        <h2 className="text-3xl font-bold text-gradient inline-block">
          {isHe ? 'פרויקטים מובילים' : 'Main Projects'}
        </h2>
        <p className="text-white/60 text-lg max-w-2xl font-light leading-relaxed">
          {isHe
            ? 'מערכות אמינות ונקיות שנבנו כדי לאפשר זרימה, להסיר חיכוך קוגניטיבי ולחבר בין אינטואיציה אנושית ליכולת חישובית.'
            : 'High-integrity systems built to facilitate flow, eliminate cognitive drag, and bridge the gap between human intuition and machine capability.'}
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((item, index) => {
          const theme = getThemeClasses(item.theme);
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ delay: index * 0.1, duration: 0.8, ease: "easeOut" }}
            >
              <Link to={item.route} className="block h-full cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-idan-david-aviv-blue rounded-[2rem] group">
                <GlassCard className={cn(
                  "relative h-full transition-all duration-500 overflow-hidden flex flex-col items-center text-center p-8 bg-[#050510]/60",
                  "hover:-translate-y-2",
                  theme.border,
                  theme.shadow
                )}>
                  {/* Background Ambient Glow on Hover */}
                  <div className={cn(
                    "absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-[80px] -z-10 pointer-events-none",
                    theme.glow
                  )} />

                  {/* Status Badge */}
                  <span className={cn(
                    "absolute top-6 right-6 text-[10px] font-mono uppercase tracking-widest px-2.5 py-1 rounded-md border backdrop-blur-md",
                    theme.badge
                  )}>
                    {item.status}
                  </span>

                  {/* Image Asset */}
                  <div className="w-32 h-32 mb-8 mt-6 relative flex items-center justify-center">
                    <img
                      src={item.image}
                      alt={item.section}
                      className="w-full h-full object-contain filter drop-shadow-[0_0_15px_rgba(255,255,255,0.1)] group-hover:scale-110 group-hover:drop-shadow-[0_0_25px_rgba(255,255,255,0.2)] transition-all duration-700 ease-out"
                    />
                  </div>

                  {/* Title & Text */}
                  <h3 className={cn(
                    "text-2xl font-bold mb-4 transition-colors duration-500 text-white",
                    theme.text
                  )}>
                    {item.section}
                  </h3>
                  <p className="text-white/60 text-sm leading-relaxed max-w-[280px] whitespace-pre-line">
                    {item.text}
                  </p>
                </GlassCard>
              </Link>
            </motion.div>
          );
        })}
      </div>

      {/* Phase 3 CTA */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 'some' }}
        className="flex justify-center pt-10"
      >
        <Link
          to="/#contact"
          className="px-8 py-4 bg-[#050510]/80 hover:bg-idan-david-aviv-blue/10 text-white border border-white/10 hover:border-idan-david-aviv-blue/50 rounded-full transition-all duration-500 font-medium tracking-wide flex items-center gap-3 group backdrop-blur-md shadow-[0_0_20px_rgba(255,255,255,0.02)] hover:shadow-[0_0_30px_rgba(44,179,241,0.2)]"
        >
          Collaborators, press here
          <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform text-white/50 group-hover:text-idan-david-aviv-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
        </Link>
      </motion.div>
    </Section>
  )
}
