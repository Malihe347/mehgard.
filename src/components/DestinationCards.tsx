import { Link } from 'react-router-dom'
import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { trips } from '../data/trips'
import { useLang } from './LanguageContext'

function Stars({ value, onPick }: { value: number; onPick?: (n: number) => void }) {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((n) => (
        <button key={n} type="button" onClick={() => onPick?.(n)} className={`text-sm leading-none ${n <= value ? 'text-amber-300' : 'text-white/25'} ${onPick ? 'hover:scale-110 transition' : 'cursor-default'}`}>★</button>
      ))}
    </div>
  )
}

interface DestinationCardsProps {
  limit?: number
}

export default function DestinationCards({ limit }: DestinationCardsProps) {
  const { lang } = useLang()
  const scroller = useRef<HTMLDivElement>(null)
  const [ratings, setRatings] = useState<Record<string, number>>({})
  const t = lang === 'fa'
    ? { kicker: 'کارت‌های سفر', title: 'مقصدهای آماده رزرو', details: 'نمایش جزئیات', reviews: 'نظر', prev: 'قبلی', next: 'بعدی', viewAll: 'نمایش همه تورها' }
    : { kicker: 'Travel Cards', title: 'Ready-to-book destinations', details: 'View Details', reviews: 'reviews', prev: 'Previous', next: 'Next', viewAll: 'View All Tours' }

  const visible = limit ? trips.slice(0, limit) : trips
  const scrollBy = (dir: number) => {
    const el = scroller.current
    if (!el) return
    const amount = Math.max(320, Math.floor(el.clientWidth * 0.82)) * dir
    el.scrollBy({ left: amount, behavior: 'smooth' })
  }

  return (
    <section id="destinations" className="py-16">
      <div className="page-container mb-8">
        <span className="text-sm font-semibold text-emerald-300">{t.kicker}</span>
        <h2 className="mt-2 text-3xl font-extrabold text-[#121A05] font-[var(--font-heading)] italic">{t.title}</h2>
      </div>

      <div className="page-container relative">
        <button type="button" aria-label={t.prev} onClick={() => scrollBy(-1)} className="absolute start-0 top-1/2 z-10 hidden -translate-y-1/2 p-1 text-4xl leading-none text-white/95 drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)] transition hover:scale-110 hover:text-white md:inline-flex">‹</button>
        <button type="button" aria-label={t.next} onClick={() => scrollBy(1)} className="absolute end-0 top-1/2 z-10 hidden -translate-y-1/2 p-1 text-4xl leading-none text-white/95 drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)] transition hover:scale-110 hover:text-white md:inline-flex">›</button>

        <div ref={scroller} className="grid grid-cols-2 gap-3 px-4 pb-2 sm:flex sm:no-scrollbar sm:snap-x sm:snap-mandatory sm:gap-3 sm:overflow-x-auto sm:px-6 md:px-10" style={{ WebkitOverflowScrolling: 'touch' }}>
          {visible.map((trip, i) => {
            const c = trip.i18n[lang]
            const mine = ratings[trip.id]
            return (
              <motion.article
                key={trip.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.04 }}
                className="aspect-[1] w-full shrink-0 snap-start overflow-hidden rounded-[1.5rem] border border-white/10 bg-[var(--card-bg)] shadow-xl shadow-black/20 sm:w-[44%] sm:aspect-[4/5] md:w-[360px] lg:w-[340px]"
              >
                <Link to={`/trip/${trip.slug}`} className="block h-full">
                  <img src={trip.imageUrl} alt={c.title} className="h-full w-full object-cover" loading="lazy" />
                </Link>
                <div className="absolute inset-x-0 bottom-0 flex flex-col bg-gradient-to-t from-slate-950/95 via-slate-950/70 to-transparent p-2.5 sm:p-4">
                  <div className="flex items-start justify-between gap-1.5">
                    <div className="min-w-0">
                      <h3 className="truncate text-sm font-bold leading-5 text-white sm:text-base sm:leading-6">{c.title}</h3>
                      <p className="mt-0.5 text-[10px] text-emerald-300/90 sm:text-xs sm:text-sm">{c.location}</p>
                    </div>
                    <span className="shrink-0 rounded-full bg-white/8 px-1.5 py-0.5 text-[9px] text-white/75 sm:px-2 sm:py-1 sm:text-[10px] sm:px-2.5 sm:text-xs">{c.tag}</span>
                  </div>
                  <div className="mt-1 grid grid-cols-2 gap-1 text-[9px] text-white/70 sm:gap-1.5 sm:text-[10px]">
                    <div className="rounded-lg bg-white/5 px-1.5 py-1 sm:px-2 sm:py-1.5">{c.duration}</div>
                    <div className="rounded-lg bg-white/5 px-1.5 py-1 font-semibold text-emerald-300 sm:px-2 sm:py-1.5">{c.price}</div>
                  </div>
                  <div className="mt-1 flex flex-wrap items-center gap-1 border-t border-white/10 pt-1 sm:mt-2 sm:gap-1.5 sm:pt-2">
                    <Stars value={Math.round(trip.rating)} />
                    <span className="text-[9px] text-white/60 sm:text-[10px]">{trip.rating.toFixed(2)} · {trip.reviewsCount} {t.reviews}</span>
                  </div>
                  <div className="mt-0.5 flex h-3 items-center gap-1 sm:mt-1 sm:h-4">
                    <Stars value={mine ?? 0} onPick={(n) => setRatings((r) => ({ ...r, [trip.id]: n }))} />
                    {mine ? <span className="text-[9px] text-emerald-300">{mine}/5</span> : null}
                  </div>
                  <Link to={`/trip/${trip.slug}`} onClick={(e) => e.stopPropagation()} className="mt-auto inline-flex w-full items-center justify-center rounded-full bg-white px-2.5 py-1 text-[10px] font-bold text-slate-950 transition hover:bg-emerald-300 sm:px-3 sm:py-1.5 sm:text-[11px] sm:px-5 sm:py-2 sm:text-sm">
                    {t.details}
                  </Link>
                </div>
              </motion.article>
            )
          })}
        </div>
        {limit && limit < trips.length && (
          <div className="page-container mt-8 flex flex-col items-center gap-4 text-center">
            <p className="max-w-xl text-sm leading-6 text-white/70 sm:text-base">
              {lang === 'fa' ? 'discover more unforgettable travel experiences and explore all our destinations.' : 'Discover more unforgettable travel experiences and explore all our destinations.'}
            </p>
            <Link to="/destinations" className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-slate-950 transition hover:bg-emerald-300">
              {t.viewAll}
              <span aria-hidden>→</span>
            </Link>
          </div>
        )}
      </div>
    </section>
  )
}