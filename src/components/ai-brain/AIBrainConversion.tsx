import { motion } from 'framer-motion'
import { Calendar, MessageCircle, ArrowLeft, ArrowRight } from 'lucide-react'
import { useAIBrainLang } from '@/contexts/AIBrainLangContext'

export default function AIBrainConversion() {
  const { isEn } = useAIBrainLang()
  const ArrowIcon = isEn ? ArrowRight : ArrowLeft

  return (
    <section className="pt-2 sm:pt-4 pb-4 sm:pb-6 px-4 sm:px-6 max-w-4xl mx-auto relative z-0">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="relative z-0 rounded-3xl border border-white/15 bg-gradient-to-b from-[#050510] to-[#080820] backdrop-blur-2xl p-8 sm:p-12 text-center overflow-hidden shadow-[0_0_60px_rgba(44,179,241,0.15)]"
      >
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-48 bg-idan-david-aviv-cyan/20 blur-3xl rounded-full pointer-events-none -z-10" />

        <h2 className="text-2xl sm:text-4xl font-bold text-white tracking-tight mb-4">
          {isEn
            ? 'Want to see how this works in your business?'
            : 'רוצים לבדוק איך זה עובד אצלכם בעסק?'}
        </h2>

        <p className="text-sm sm:text-base text-white/70 max-w-2xl mx-auto leading-relaxed font-light mb-10">
          {isEn ? (
            <>
              In a short call we&apos;ll map your business at a high level and identify the first workflow where AI delivers immediate relief <br />
              as the starting point for a business brain that expands to more workflows, creates real impact, and frees up time for strategy, planning, and growth.
            </>
          ) : (
            <>
              בשיחה קצרה נמפה את העסק במאקרו ונאפיין תהליך ראשון שבו AI יכול לייעל ולהקל על העבודה מיד <br />
              כנקודת פתיחה למוח עסקי שמתרחב לתהליכים נוספים, מייצר אימפקט עמוק ומפנה לכם זמן לתכנון, אסטרטגיה, צמיחה והבאת עוד לקוחות.
            </>
          )}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="https://calendly.com/idandavidaviv"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-gradient-to-r from-idan-david-aviv-cyan to-idan-david-aviv-blue text-white font-medium text-base shadow-[0_0_35px_rgba(44,179,241,0.4)] hover:shadow-[0_0_50px_rgba(44,179,241,0.6)] hover:scale-105 active:scale-95 transition-all duration-300 flex items-center justify-center gap-2 group"
          >
            <Calendar className="w-5 h-5 group-hover:rotate-12 transition-transform" />
            <span>{isEn ? 'Let’s map your Business AI Brain' : 'בואו נמפה את מוח ה-AI לעסק שלכם'}</span>
            <ArrowIcon className={`w-4 h-4 transition-transform ${isEn ? 'group-hover:translate-x-1' : 'group-hover:-translate-x-1'}`} />
          </a>

          <a
            href="https://wa.me/972542475705"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-7 py-4 rounded-full bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 hover:border-white/20 text-white/90 font-medium text-base backdrop-blur-md active:scale-95 transition-all duration-300 flex items-center justify-center gap-2 text-white hover:text-green-400 group"
          >
            <MessageCircle className="w-5 h-5 text-green-400 group-hover:scale-110 transition-transform" />
            <span>{isEn ? 'Or message me on WhatsApp' : 'פשוט דברו איתי בוואטסאפ'}</span>
          </a>
        </div>

        <div className="mt-8 pt-6 border-t border-white/5 flex items-center justify-center gap-3 sm:gap-4 text-xs text-white/40 font-medium text-center">
          <span>{isEn ? 'Free 30-min Zoom call' : '30 דקות בזום ללא עלות'}</span>
          <span className="text-white/20">|</span>
          <span>{isEn ? '100% confidentiality' : '100% סודיות עסקית'}</span>
        </div>
      </motion.div>
    </section>
  )
}
