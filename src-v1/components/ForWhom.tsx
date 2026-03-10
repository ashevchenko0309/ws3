import { motion } from 'framer-motion'
import { Sparkles, Target, Globe } from 'lucide-react'

const audiences = [
  {
    icon: Sparkles,
    badge: '1-4 клас',
    title: 'Молодша школа',
    desc: 'Лагідна адаптація до НУШ, гейміфікація навчання, повний супровід куратора.',
    img: 'atmo-r-young-v2',
    color: 'bg-amber-500',
  },
  {
    icon: Target,
    badge: '5-11 клас',
    title: 'Середня та старша',
    desc: 'Підготовка до ЗНО/НМТ, профорієнтація, фокус-режим для максимальної ефективності.',
    img: 'atmo-r-middle-v2',
    color: 'bg-rose-500',
  },
  {
    icon: Globe,
    badge: 'За кордоном',
    title: 'Діти за кордоном',
    desc: 'Паралельне навчання, перезарахування оцінок іноземної школи, збереження атестата.',
    img: 'atmo-r-abroad-v2',
    color: 'bg-emerald-500',
  },
]

export default function ForWhom() {
  return (
    <section id="for-whom" className="py-28 md:py-36 bg-slate-50 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ type: 'spring' as const, stiffness: 60, damping: 18 }}
          className="lg:ml-auto lg:max-w-3xl lg:pr-[4vw] mb-16"
        >
          <p className="text-rose-500 text-sm font-medium tracking-[0.2em] uppercase mb-4">Аудиторія</p>
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-black tracking-[-0.03em] leading-[0.9]">
            Для кого ми
          </h2>
        </motion.div>

        {/* Staircase grid (DV=8) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {audiences.map((a, i) => (
            <motion.div
              key={a.title}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ type: 'spring' as const, stiffness: 60, damping: 18, delay: i * 0.15 }}
              whileHover={{ y: -8, transition: { type: 'spring', stiffness: 300, damping: 20 } }}
              className={`relative rounded-3xl overflow-hidden min-h-[480px] group cursor-default ${
                i === 1 ? 'md:mt-12' : ''
              } ${i === 2 ? 'md:mt-24' : ''}`}
            >
              <img
                src={`https://picsum.photos/seed/${a.img}/600/800`}
                alt=""
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent" />
              <div className="absolute inset-0 border border-white/5 rounded-3xl" />

              <div className="absolute top-6 left-6">
                <span className={`inline-flex items-center gap-2 ${a.color} text-white text-xs font-bold px-4 py-1.5 rounded-full`}>
                  <a.icon className="w-3.5 h-3.5" strokeWidth={2} />
                  {a.badge}
                </span>
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-8 transition-transform duration-500 group-hover:-translate-y-2">
                <h3 className="text-2xl font-bold text-white mb-3">{a.title}</h3>
                <p className="text-zinc-400 leading-relaxed">{a.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
