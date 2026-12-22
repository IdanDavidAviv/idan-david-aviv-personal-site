import { useSiteLang } from '@/contexts/AIBrainLangContext'

/**
 * Footer Component - Elegant exit point for the site (bilingual HE / EN).
 */
export default function Footer() {
  const { isHe } = useSiteLang()

  return (
    <footer dir={isHe ? 'rtl' : 'ltr'} className="pt-6 pb-8 px-6 border-t border-white/5 text-center">
      <div className="max-w-4xl mx-auto space-y-3">
        <p className="text-white/60 text-xs font-light tracking-wide leading-relaxed">
          {isHe ? (
            <>
              בונה כלים שתומכים ב<strong>זרימה הרמונית</strong> ובתהליך היצירה. <br className="hidden sm:block" />
              משתף אותם בתקווה שיעזרו לשמור גם על הזרימה שלכם.
            </>
          ) : (
            <>
              I build tools that sustain <strong>Harmonious Flow</strong> supporting the creative process. <br className="hidden sm:block" />
              I share them in the hopes they help sustain yours too.
            </>
          )}
        </p>
        <div className="flex flex-wrap justify-center gap-3 md:gap-4 text-white/45 text-[10px] uppercase tracking-[0.2em] font-medium py-1">
          <span className="cursor-default hover:text-white/70 active:scale-95 transition-all">
            {isHe ? 'בניית AI ממוקד אדם' : 'Building Human Centered AI'}
          </span>
          <span className="cursor-default hover:text-white/70 active:scale-95 transition-all">
            {isHe ? 'פישוט המורכבות' : 'Simplifying the Complex'}
          </span>
          <span className="cursor-default hover:text-white/70 active:scale-95 transition-all">
            {isHe ? 'מיקוד במה שחשוב באמת' : 'Focusing on What Matters'}
          </span>
        </div>
        <p className="text-white/60 text-xs font-light tracking-wide">
          © {new Date().getFullYear()} {isHe ? 'עידן דוד אביב.' : 'Idan David-Aviv.'}
        </p>
      </div>
    </footer>
  )
}
