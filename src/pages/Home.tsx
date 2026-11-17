import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import HeroSection from '../components/HeroSection'
import CategoryBar from '../components/CategoryBar'
import DestinationCards from '../components/DestinationCards'
import CampingSection from '../components/CampingSection'
import PhotographerService from '../components/PhotographerService'
import AboutUs from '../components/AboutUs'

export default function Home() {
  const location = useLocation()
  useEffect(() => {
    const state = location.state as { scrollTo?: string } | null
    if (state?.scrollTo === 'destinations') {
      const el = document.getElementById('destinations')
      if (el) el.scrollIntoView({ behavior: 'auto', block: 'start' })
      window.history.replaceState({}, document.title)
    }
  }, [location])

  return (
    <main className="min-h-screen bg-transparent">
      <HeroSection />
      <div className="mt-8 sm:mt-10">
        <CategoryBar />
      </div>
      <DestinationCards limit={4} />
      <CampingSection />
      <PhotographerService />
      <AboutUs />
    </main>
  )
}
