import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Calendar, MessageCircle, ArrowLeft, ArrowRight, Paperclip } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useAIBrainLang } from '@/contexts/AIBrainLangContext'

export default function AIBrainHero() {
  const { isEn } = useAIBrainLang()
  const ArrowIcon = isEn ? ArrowRight : ArrowLeft
  const [activeScenario, setActiveScenario] = useState<'status' | 'meeting'>('status')

  const [activeTooltip, setActiveTooltip] = useState<string | null>(null)

  const supportedAgents = [
    {
      id: 'openai',
      name: 'ChatGPT / OpenAI',
      avatarUrl: 'https://unpkg.com/@lobehub/icons-static-avatar@latest/avatars/openai.webp',
    },
    {
      id: 'gemini',
      name: 'Google Gemini',
      avatarUrl: 'https://unpkg.com/@lobehub/icons-static-avatar@latest/avatars/gemini.webp',
    },
    {
      id: 'claude',
      name: 'Claude & Claude Code',
      avatarUrl: 'https://unpkg.com/@lobehub/icons-static-avatar@latest/avatars/claude.webp',
    },
    {
      id: 'grok',
      name: 'xAI Grok',
      avatarUrl: 'https://unpkg.com/@lobehub/icons-static-avatar@latest/avatars/grok.webp',
    },
  ]

  return (
    <section className="relative pt-0 sm:pt-1 pb-4 sm:pb-6 px-4 sm:px-6 max-w-6xl mx-auto text-center">
      {/* Background Ambient Glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-gradient-to-tr from-idan-david-aviv-cyan/15 via-idan-david-aviv-blue/20 to-transparent blur-3xl rounded-full pointer-events-none -z-10" />

      {/* Brain Visual Anchor */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        className="relative mx-auto mb-1 sm:mb-2 w-28 h-28 sm:w-36 sm:h-36 md:w-40 md:h-40 flex items-center justify-center pointer-events-none select-none"
      >
        <img
          src="/assets/ai-brain/hero-brain.png"
          alt={isEn ? 'Business AI Brain — Custom AI for your business' : 'Business AI Brain — מוח AI מותאם אישית לעסק'}
          className="w-full h-full object-contain drop-shadow-[0_0_25px_rgba(0,240,255,0.35)]"
          loading="eager"
        />
      </motion.div>

      {/* Main Headline */}
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white leading-tight sm:leading-tight mb-6"
      >
        {isEn ? 'A Custom AI Brain for Your Business' : 'מוח AI מותאם אישית לעסק'} <br />
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-idan-david-aviv-cyan via-white to-idan-david-aviv-blue">
          Business AI Brain
        </span>
      </motion.h1>

      {/* Subheadline */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="text-base sm:text-lg md:text-xl text-white/70 max-w-3xl mx-auto leading-relaxed mb-10 font-light"
      >
        {isEn ? (
          <>
            Connect the knowledge, procedures, and systems your business already runs <br className="hidden sm:block" />
            into an AI layer that understands context, analyzes data, and prepares actions
            <span className="hidden sm:inline"> — </span>
            <br className="sm:hidden" />
            always under your control and approval.
          </>
        ) : (
          <>
            מחברים את הידע, הנהלים והמערכות שכבר קיימים בעסק <br className="hidden sm:block" />
            למערכת AI שמבינה את ההקשר העסקי, מנתחת מידע ומכינה פעולות לביצוע
            <span className="hidden sm:inline"> — </span>
            <br className="sm:hidden" />
            בשליטה ובאישור שלכם.
          </>
        )}
      </motion.p>

      {/* Quick CTAs */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="flex flex-col sm:flex-row items-center justify-center gap-5 mb-12 sm:mb-16"
      >
        <a
          href="https://calendly.com/idandavidaviv"
          target="_blank"
          rel="noopener noreferrer"
          className="w-full sm:w-auto px-8 py-4 rounded-full bg-gradient-to-r from-idan-david-aviv-cyan to-idan-david-aviv-blue text-white font-medium text-base shadow-[0_0_30px_rgba(44,179,241,0.4)] hover:shadow-[0_0_40px_rgba(44,179,241,0.6)] hover:scale-105 active:scale-95 transition-all duration-300 flex items-center justify-center gap-2 group"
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
      </motion.div>

      {/* Interactive Chat Simulation Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.35 }}
        className="text-center max-w-2xl mx-auto mb-8 sm:mb-10 px-4"
      >
        <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight mb-2">
          {isEn ? 'Want to see an example?' : 'רוצים לראות דוגמה?'}
        </h3>
        <p className="text-sm sm:text-base md:text-lg font-semibold text-transparent bg-clip-text bg-gradient-to-r from-idan-david-aviv-cyan via-white to-idan-david-aviv-blue mb-4">
          {isEn
            ? 'Here is a chat with an AI agent powered by a Business Brain'
            : "הנה צ'אט עם סוכן AI עם המוח העסקי"}
        </p>
        <div className="inline-flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-xs text-white/70 font-light">
          <span>{isEn ? 'Understands context' : 'מבין את ההקשר'}</span>
          <span className="text-idan-david-aviv-cyan font-bold">{isEn ? '→' : '←'}</span>
          <span>{isEn ? 'Cross-references data' : 'מצליב נתונים'}</span>
          <span className="text-idan-david-aviv-cyan font-bold">{isEn ? '→' : '←'}</span>
          <span className="text-white/90 font-medium">
            {isEn ? 'Prepares action & awaits approval' : 'מכין פעולה ומחכה לאישור'}
          </span>
        </div>
      </motion.div>

      {/* Interactive Chat Mockup Window */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.4 }}
        className="relative max-w-4xl mx-auto rounded-3xl border border-white/15 bg-[#050510]/85 backdrop-blur-2xl shadow-[0_20px_60px_-15px_rgba(0,0,0,0.8),0_0_40px_rgba(44,179,241,0.15)] overflow-hidden text-start"
      >
        {/* Window Top Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5 sm:gap-2 px-3.5 sm:px-5 py-3 sm:py-3.5 border-b border-white/10 bg-white/[0.02]">
          <div className="flex items-center gap-2 shrink-0">
            <span className="text-xs sm:text-sm font-semibold text-white/90">
              {isEn ? 'AI Agent with Business Brain' : 'סוכן AI עם מוח עסקי'}
            </span>
          </div>

          {/* Scenario Switcher Tabs */}
          <div className="flex items-center gap-1 sm:gap-1.5 p-0.5 sm:p-1 rounded-xl bg-white/[0.04] border border-white/10 w-full sm:w-auto overflow-x-auto hide-scrollbar">
            <button
              onClick={() => setActiveScenario('status')}
              className={cn(
                "flex-1 sm:flex-initial px-2.5 sm:px-3 py-1.5 rounded-lg text-[11px] sm:text-xs font-medium transition-all duration-200 whitespace-nowrap",
                activeScenario === 'status'
                  ? "bg-idan-david-aviv-blue text-white shadow-md shadow-idan-david-aviv-blue/40"
                  : "text-white/60 hover:text-white hover:bg-white/5"
              )}
            >
              <span>{isEn ? 'Scenario 1' : 'תרחיש 1'}</span>
              <span className="hidden sm:inline">
                {isEn ? ': Operational Snapshot' : ': תמונת מצב תפעולית'}
              </span>
            </button>
            <button
              onClick={() => setActiveScenario('meeting')}
              className={cn(
                "flex-1 sm:flex-initial px-2.5 sm:px-3 py-1.5 rounded-lg text-[11px] sm:text-xs font-medium transition-all duration-200 whitespace-nowrap",
                activeScenario === 'meeting'
                  ? "bg-idan-david-aviv-blue text-white shadow-md shadow-idan-david-aviv-blue/40"
                  : "text-white/60 hover:text-white hover:bg-white/5"
              )}
            >
              <span>{isEn ? 'Scenario 2' : 'תרחיש 2'}</span>
              <span className="hidden sm:inline">
                {isEn ? ': Meeting Prep' : ': הכנה לפגישה'}
              </span>
            </button>
          </div>
        </div>

        {/* Chat Body */}
        <div className="p-5 sm:p-8 space-y-6">
          <AnimatePresence mode="wait">
            {activeScenario === 'status' ? (
              <motion.div
                key="scenario-status"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="space-y-6"
              >
                {/* User Message */}
                <div className="flex justify-start">
                  <div className="max-w-xl rounded-2xl rounded-tr-sm bg-white/[0.05] border border-white/10 p-4 text-white text-sm leading-relaxed shadow-sm">
                    {isEn
                      ? '"Give me a status snapshot on last week’s leads and highlight anything that needs my attention."'
                      : '"תן לי תמונת מצב על הפניות מהשבוע האחרון, ואיפה יש משימות שדורשות תשומת לב שלי."'}
                  </div>
                </div>

                {/* AI Model Output */}
                <div className="space-y-4 pt-1 text-sm text-white/90 leading-relaxed max-w-2xl text-start">
                  {/* Model Thinking & System Actions Trace */}
                  <div className="flex flex-col items-start gap-1.5 text-xs text-white/50 pb-0.5">
                    <span className="inline-flex items-center gap-2 px-2.5 py-1 rounded-lg bg-white/[0.03] border border-white/5 text-white/70">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                      {isEn ? 'Scanning 12 leads in CRM' : 'סריקת 12 לידים ב-CRM'}
                    </span>
                    <span className="inline-flex items-center gap-2 px-2.5 py-1 rounded-lg bg-white/[0.03] border border-white/5 text-white/70">
                      <span className="w-1.5 h-1.5 rounded-full bg-idan-david-aviv-cyan" />
                      {isEn ? 'Cross-referencing playbook & 2026 pricing' : 'הצלבת תסריט שירות ומחירון 2026'}
                    </span>
                  </div>

                  {/* Direct Structured Answer */}
                  <div className="space-y-3 text-white/80 font-light">
                    <p className="font-medium text-white/95 text-sm">
                      {isEn ? 'Weekly snapshot (12 leads total):' : 'תמונת מצב שבועית (12 פניות בסך הכול):'}
                    </p>
                    <ul className="space-y-2.5 list-none ps-0">
                      <li className="flex items-start gap-2">
                        <span className="text-emerald-400 font-semibold">•</span>
                        <span>
                          {isEn ? (
                            <><strong className="text-white font-medium">9 leads:</strong> Handled and booked for an initial discovery call.</>
                          ) : (
                            <><strong className="text-white font-medium">9 פניות:</strong> טופלו ותואמו בהצלחה לשיחת אפיון ראשונית.</>
                          )}
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-amber-400 font-semibold shrink-0">•</span>
                        <div className="space-y-1">
                          <strong className="text-white font-medium">
                            {isEn ? '3 leads waiting for your approval:' : '3 פניות ממתינות לאישורך:'}
                          </strong>
                          <div className="text-xs sm:text-sm text-white/70 space-y-1 pt-0.5">
                            {isEn ? (
                              <>
                                <div>1. <strong>Alpha Corp:</strong> Waiting for a $4,000 proposal per updated pricing.</div>
                                <div>2. <strong>Dr. Levy:</strong> Question about delivery timelines per service policy.</div>
                                <div>3. <strong>TechSolutions:</strong> Request for a payment-terms exception (Net+60).</div>
                              </>
                            ) : (
                              <>
                                <div>1. <strong>חברת אלפא:</strong> ממתינים להצעת מחיר (14,500 ₪) לפי המחירון המעודכן.</div>
                                <div>2. <strong>ד&quot;ר לוי:</strong> שאלה לגבי זמני אספקה לפי נוהל השירות.</div>
                                <div>3. <strong>טק-סולושנס:</strong> בקשה להחרגה בתנאי התשלום (שוטף+60).</div>
                              </>
                            )}
                          </div>
                        </div>
                      </li>
                    </ul>
                  </div>

                  <div className="pt-2.5 sm:pt-3 border-t border-white/10 space-y-1">
                    <p className="text-xs sm:text-sm font-semibold text-idan-david-aviv-cyan">
                      {isEn ? 'Suggested next steps:' : 'הצעות להמשך:'}
                    </p>
                    <p className="text-white/95 text-sm sm:text-base font-medium">
                      {isEn
                        ? 'Would you like me to draft tailored replies and update the CRM?'
                        : 'האם להכין טיוטות מענה מותאמות ללקוחות ולעדכן ב-CRM?'}
                    </p>
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="scenario-meeting"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="space-y-6"
              >
                {/* User Message */}
                <div className="flex justify-start">
                  <div className="max-w-xl rounded-2xl rounded-tr-sm bg-white/[0.05] border border-white/10 p-4 text-white text-sm leading-relaxed shadow-sm">
                    {isEn
                      ? '"I have a call with a key client in an hour. Remind me of our last summary, our exception policy, and what we should propose today."'
                      : '"יש לי עוד שעה שיחה עם לקוח חשוב. תזכיר לי מה הסיכום הקודם איתו, מה הנוהל שלנו לגבי החרגות, ומה אנחנו מציעים לו היום?"'}
                  </div>
                </div>

                {/* AI Model Output */}
                <div className="space-y-4 pt-1 text-sm text-white/90 leading-relaxed max-w-2xl text-start">
                  {/* Model Thinking & System Actions Trace */}
                  <div className="flex flex-col items-start gap-1.5 text-xs text-white/50 pb-0.5">
                    <span className="inline-flex items-center gap-2 px-2.5 py-1 rounded-lg bg-white/[0.03] border border-white/5 text-white/70">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                      {isEn ? 'Pulling meeting summary from Drive' : 'שליפת סיכום פגישה מ-Drive'}
                    </span>
                    <span className="inline-flex items-center gap-2 px-2.5 py-1 rounded-lg bg-white/[0.03] border border-white/5 text-white/70">
                      <span className="w-1.5 h-1.5 rounded-full bg-idan-david-aviv-blue" />
                      {isEn ? 'Reading engagement & exception policy' : 'קריאת נוהל התקשרות והחרגות'}
                    </span>
                    <span className="inline-flex items-center gap-2 px-2.5 py-1 rounded-lg bg-white/[0.03] border border-white/5 text-white/70">
                      <span className="w-1.5 h-1.5 rounded-full bg-purple-400" />
                      {isEn ? 'Syncing Google Calendar' : 'סנכרון יומן Google Calendar'}
                    </span>
                  </div>

                  {/* Direct Structured Answer */}
                  <div className="space-y-3 text-white/80 font-light">
                    <p className="font-medium text-white/95 text-sm">
                      {isEn ? 'Briefing for 14:00 call (Nexus / Roy):' : 'תקציר לקראת הפגישה ב-14:00 (חברת נקסוס / רועי):'}
                    </p>
                    <ul className="space-y-2.5 list-none ps-0">
                      <li className="flex items-start gap-2">
                        <span className="text-idan-david-aviv-cyan font-semibold">•</span>
                        <span>
                          {isEn ? (
                            <><strong className="text-white font-medium">Last summary (Sep 12):</strong> Agreed on a sales-team pilot. Roy highlighted critical integration with their existing ERP.</>
                          ) : (
                            <><strong className="text-white font-medium">סיכום קודם (12.9):</strong> סוכם על פיילוט לצוות המכירות. רועי הדגיש צורך קריטי באינטגרציה למערכת ה-ERP הקיימת.</>
                          )}
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-idan-david-aviv-cyan font-semibold">•</span>
                        <span>
                          {isEn ? (
                            <><strong className="text-white font-medium">Exception policy:</strong> No deviation past Net+30 without executive approval. Pilot discount capped at 10%.</>
                          ) : (
                            <><strong className="text-white font-medium">מדיניות החרגות:</strong> אין אישור לחרוג מתנאי תשלום שוטף+30 ללא אישור הנהלה. הנחת פיילוט מוגבלת ל-10% מקסימום.</>
                          )}
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-idan-david-aviv-cyan font-semibold">•</span>
                        <span>
                          {isEn ? (
                            <><strong className="text-white font-medium">Today’s value prop:</strong> Offer direct ERP integration via existing API with zero custom dev fee.</>
                          ) : (
                            <><strong className="text-white font-medium">הצעת ערך לשיחה היום:</strong> להציג התממשקות ישירה ל-ERP דרך API קיים, ללא עלות פיתוח מותאם.</>
                          )}
                        </span>
                      </li>
                    </ul>
                  </div>

                  <div className="pt-2.5 sm:pt-3 border-t border-white/10 space-y-1">
                    <p className="text-xs sm:text-sm font-semibold text-idan-david-aviv-cyan">
                      {isEn ? 'Suggested next steps:' : 'הצעות להמשך:'}
                    </p>
                    <p className="text-white/95 text-sm sm:text-base font-medium">
                      {isEn
                        ? 'Should I generate a mobile executive brief and sync these highlights to the CRM before the call?'
                        : 'האם להפיק עבורך תקציר מנהלים ממוקד לנייד ולסנכרן את הדגשים לכרטיס הלקוח ב-CRM לפני הפגישה?'}
                    </p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Realistic AI Chat Input Bar */}
        <div className="px-4 sm:px-7 py-3 sm:py-3.5 border-t border-white/[0.08] bg-white/[0.01]">
          <div className="relative flex items-center rounded-2xl bg-white/[0.03] border border-white/10 px-3.5 sm:px-4 py-2 sm:py-2.5 focus-within:border-idan-david-aviv-cyan/50 focus-within:bg-white/[0.05] focus-within:shadow-[0_0_20px_rgba(44,179,241,0.15)] transition-all duration-200">
            {/* Attachment icon */}
            <div className="text-white/40 p-1 me-1.5 shrink-0 select-none">
              <Paperclip className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </div>

            {/* Input field */}
            <input
              id="ai-brain-demo-input"
              name="ai-brain-demo-input"
              type="text"
              readOnly
              aria-label={isEn ? 'Sample question for AI agent with Business Brain' : 'דוגמה לשאלה לסוכן AI עם מוח עסקי'}
              placeholder={isEn ? 'Ask anything about your business, policies, or data...' : 'שאלו כל שאלה על העסק, הנהלים או הנתונים...'}
              className="w-full bg-transparent text-xs sm:text-sm text-white/90 placeholder:text-white/35 focus:outline-none cursor-default select-none"
            />

            {/* Send Button */}
            <div className="flex items-center gap-1.5 ms-2 shrink-0">
              <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-gradient-to-r from-idan-david-aviv-cyan to-idan-david-aviv-blue flex items-center justify-center text-black shadow-md shadow-cyan-950/50 cursor-pointer hover:opacity-90 active:scale-95 transition-all">
                <ArrowIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#050510]" />
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Decoupled Floating Supported Agents Integration Dock */}
      <div className="mt-3.5 sm:mt-4.5 flex justify-center">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.55 }}
          className="inline-flex items-center gap-3.5 px-4 sm:px-5 py-2 sm:py-2.5 rounded-2xl border border-white/10 bg-[#050510]/70 backdrop-blur-xl shadow-lg shadow-black/40"
        >
          <span className="text-xs sm:text-sm text-white/50 font-medium whitespace-nowrap">
            {isEn ? 'Works with:' : 'עובד עם:'}
          </span>

          <div className="flex items-center gap-2" dir="ltr">
            {supportedAgents.map((agent) => (
              <div key={agent.id} className="relative">
                <button
                  type="button"
                  onClick={() => setActiveTooltip(activeTooltip === agent.id ? null : agent.id)}
                  onMouseEnter={() => setActiveTooltip(agent.id)}
                  onMouseLeave={() => setActiveTooltip(null)}
                  onFocus={() => setActiveTooltip(agent.id)}
                  onBlur={() => setActiveTooltip(null)}
                  aria-label={agent.name}
                  className={cn(
                    "w-9 h-9 sm:w-10 sm:h-10 rounded-xl p-1.5 flex items-center justify-center transition-all duration-200 cursor-pointer",
                    "bg-white/[0.04] border border-white/10 hover:border-white/30 hover:scale-105 active:scale-95 shadow-md",
                    activeTooltip === agent.id && "border-idan-david-aviv-cyan/60 ring-2 ring-idan-david-aviv-cyan/20 scale-105"
                  )}
                >
                  <img
                    src={agent.avatarUrl}
                    alt={agent.name}
                    className="w-full h-full object-contain rounded-lg pointer-events-none select-none"
                    loading="lazy"
                  />
                </button>

                <AnimatePresence>
                  {activeTooltip === agent.id && (
                    <motion.div
                      initial={{ opacity: 0, y: 6, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 4, scale: 0.95 }}
                      transition={{ duration: 0.15 }}
                      className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-1 rounded-lg bg-[#0e0e1a]/95 border border-white/20 text-white text-xs font-medium whitespace-nowrap shadow-2xl pointer-events-none z-30"
                    >
                      {agent.name}
                      <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-1 border-4 border-transparent border-t-[#0e0e1a]/95" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
