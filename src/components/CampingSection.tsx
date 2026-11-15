import { motion } from 'framer-motion'
import { useLang } from './LanguageContext'

const items = [
  { image: '/img/camp01.jpg', fa: { title: 'کمپینگ در جنگل', text: 'اقامت کمپ با تجهیزات کامل در دل جنگل هیرکانی.' }, en: { title: 'Forest Camping', text: 'Full-equipped camp stay deep in the Hyrcanian forest.' } },
  { image: '/img/camp02.jpg', fa: { title: 'ساحل و کمپ', text: 'کمپ آرام کنار ساحل با غروب و آتش کمپ.' }, en: { title: 'Coastal Camping', text: 'A calm camp by the shore with sunset and campfire.' } },
]

export default function CampingSection() {
  const { lang } = useLang()
  return (
    <section id="camping" className="page-container py-16 sm:py-20">
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-10">
        <span className="text-sm font-semibold text-white/80">{lang === 'fa' ? 'کمپینگ و طبیعت' : 'Camping & Nature'}</span>
        <h2 className="mt-2 text-[1.7rem] font-semibold leading-tight text-[#121A05] font-['Vazirmatn','Inter',sans-serif] sm:text-4xl sm:font-extrabold sm:leading-normal sm:italic">{lang === 'fa' ? 'تجربه اقامت در طبیعت' : 'Live in the wild'}</h2>
      </motion.div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {items.map((item, i) => (
          <motion.div key={item.image} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }} className="overflow-hidden rounded-[1.5rem] border border-white/10 bg-[var(--card-bg)] shadow-xl shadow-black/10">
            <div className="aspect-square w-full overflow-hidden">
              <img src={item.image} alt={item[lang].title} className="h-full w-full object-cover object-center" loading="lazy" />
            </div>
            <div className="p-4">
              <h3 className="font-semibold text-white">{item[lang].title}</h3>
              <p className="mt-2 text-sm leading-6 text-white/70">{item[lang].text}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}