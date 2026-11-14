import DestinationCards from '../components/DestinationCards'
import { useLang } from '../components/LanguageContext'

export default function Destinations() {
  const { t } = useLang()
  return (
    <main className="min-h-screen bg-[var(--page-bg)] pb-8 pt-28 sm:pt-32">
      <div className="page-container">
        <span className="text-sm font-semibold text-[#121A05]">{t.destinationsPage.kicker}</span>
        <h1 className="mt-2 text-3xl font-extrabold text-[#121A05] sm:text-4xl">{t.destinationsPage.title}</h1>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-800/80">{t.destinationsPage.desc}</p>
      </div>
      <DestinationCards />
    </main>
  )
}