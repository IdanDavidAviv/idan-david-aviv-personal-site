import Hero from '@/components/sections/Hero'
import About from '@/components/sections/About'
import MainProjects from '@/components/sections/MainProjects'
import WorldOfInterests from '@/components/sections/WorldOfInterests'
import Services from '@/components/sections/Services'
import Contact from '@/components/sections/Contact'
import { useSiteLang } from '@/contexts/AIBrainLangContext'

/**
 * Home Page - The primary landing page.
 */
export default function Home() {
    const { isHe } = useSiteLang()
    return (
        <main dir={isHe ? 'rtl' : 'ltr'} className="w-full relative z-10 flex flex-col items-center bg-transparent">
            <Hero />
            <About />
            <MainProjects />
            <WorldOfInterests />
            <Services />
            <Contact />
        </main>
    )
}
