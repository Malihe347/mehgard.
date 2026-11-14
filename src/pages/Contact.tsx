import { useLang } from '../components/LanguageContext'

export default function Contact() {
  const { t } = useLang()
  return (
    <main className="page-container pb-16 pt-40 sm:pt-44">
      <span className="text-sm font-semibold text-[#121A05]">{t.contactPage.kicker}</span>
      <h1 className="mt-2 text-3xl font-extrabold text-[#121A05] sm:text-4xl">{t.contactPage.title}</h1>
      <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-800/80">{t.contactPage.desc}</p>
      <form className="mt-8 max-w-2xl rounded-[2rem] border border-white/10 bg-[var(--card-bg)] p-6 text-white sm:p-8" onSubmit={(e) => { e.preventDefault(); alert(t.contactPage.sent) }}>
        <label className="block text-sm">{t.contactPage.name}<input required className="mt-2 w-full rounded-xl border border-white/15 bg-white/10 px-4 py-3 text-white outline-none placeholder:text-white/40" /></label>
        <label className="mt-4 block text-sm">{t.contactPage.email}<input type="email" required className="mt-2 w-full rounded-xl border border-white/15 bg-white/10 px-4 py-3 text-white outline-none" /></label>
        <label className="mt-4 block text-sm">{t.contactPage.message}<textarea required rows={5} className="mt-2 w-full rounded-xl border border-white/15 bg-white/10 px-4 py-3 text-white outline-none" /></label>
        <button type="submit" className="mt-6 rounded-full bg-white px-6 py-3 text-sm font-bold text-slate-950">{t.contactPage.send}</button>
      </form>
    </main>
  )
}