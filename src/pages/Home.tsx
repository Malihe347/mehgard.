import HeroSection from '../components/HeroSection'
import CategoryBar from '../components/CategoryBar'
import DestinationCards from '../components/DestinationCards'
import CampingSection from '../components/CampingSection'
import PhotographerService from '../components/PhotographerService'
import AboutUs from '../components/AboutUs'

export default function Home() {
  return (
    <main className="min-h-screen bg-[var(--page-bg)]">
      <HeroSection />
      <CategoryBar />
      <DestinationCards limit={4} />
      <CampingSection />
      <PhotographerService />
      <AboutUs />
    </main>
  )
}
