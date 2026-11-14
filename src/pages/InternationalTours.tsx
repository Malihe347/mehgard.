import { useLang } from '../components/LanguageContext'

export default function InternationalTours() {
  const { lang } = useLang()
  const labels = lang === 'fa'
    ? { kicker: 'تورهای خارجی', title: 'مسیرهای بین‌المللی', desc: 'برای تورهای بین‌المللی، اطلاعات و تصاویر مربوطه را به‌زودی اضافه می‌کنیم.' }
    : { kicker: 'International Tours', title: 'Global Journeys', desc: 'Information and images for international tours will be added soon.' }

  return (
    <main className="page-container pb-16 pt-40 sm:pt-44">
      <span className="text-sm font-semibold text-[#121A05]">{labels.kicker}</span>
      <h1 className="mt-2 text-3xl font-extrabold text-[#121A05] sm:text-4xl font-[var(--font-heading)] italic">{labels.title}</h1>
      <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-800/80">{labels.desc}</p>
    </main>
  )
}