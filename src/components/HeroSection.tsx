import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useLang } from './LanguageContext'

export default function HeroSection() {
  const { t } = useLang()
  return (
    <section id="top" className="relative isolate flex min-h-screen items-center overflow-hidden sm:min-h-[92svh]">
      <motion.div
        className="absolute inset-0"
        initial={{ scale: 1.08 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.6 }}
      >
        <img src="/img/hero07.png" alt="" className="h-full w-full object-cover" />
      </motion.div>
      <div className="absolute inset-0 bg-slate-950/15" />
      <div className="page-container relative flex h-full flex-col justify-center pb-16 pt-28 sm:pb-20 sm:pt-44">
        <motion.span initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="inline-flex rounded-full border border-white/20 bg-slate-950/40 px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-white backdrop-blur-md">{t.hero.badge}</motion.span>
        <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, duration: 0.7 }} className="mt-14 max-w-2xl font-['Playfair_Display','Lora',Georgia,serif] text-3xl font-medium leading-[1.15] tracking-tight text-[#6dcc72d2] drop-shadow-[0_2px_14px_rgba(255,255,255,0.35)] sm:text-4xl lg:text-[3.15rem]">{t.hero.title}</motion.h1>
        <motion.p initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, duration: 0.7 }} className="mt-5 max-w-2xl text-base leading-7 text-white drop-shadow-[0_1px_8px_rgba(15,23,42,0.45)] sm:text-lg">{t.hero.subtitle}</motion.p>
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }} className="mt-8 flex flex-wrap gap-3">
          <Link to="/destinations" className="rounded-full bg-[var(--card-bg)] px-6 py-3 text-sm font-bold text-white shadow-lg shadow-black/15 transition hover:brightness-110">{t.hero.primary}</Link>
          <Link to="/accommodations" className="rounded-full border border-white/25 bg-white/12 px-6 py-3 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/18">{t.hero.secondary}</Link>
        </motion.div>
      </div>
    </section>
  )
}