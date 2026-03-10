import { motion } from 'framer-motion'
import { Sparkles, Target, Globe } from 'lucide-react'

const audiences = [
  { icon: Sparkles, badge: '1-4 клас', title: 'Молодша школа', desc: 'Лагідна адаптація до НУШ, гейміфікація, куратор.', img: 'atmo-v4-young' },
  { icon: Target, badge: '5-11 клас', title: 'Середня та старша', desc: 'ЗНО/НМТ, профорієнтація, фокус-режим.', img: 'atmo-v4-mid' },
  { icon: Globe, badge: 'За кордоном', title: 'Діти за кордоном', desc: 'Перезарахування оцінок, паралельне навчання.', img: 'atmo-v4-abroad' },
]

export default function ForWhom() {
  return (
    <section id="for-whom" className="py-40 md:py-56 bg-white overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20">
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ type: 'spring' as const, stiffness: 40, damping: 15 }}
          className="mb-32 md:mb-48 lg:pl-[20vw]"
        >
          <p className="text-rose-500 text-xs tracking-[0.3em] uppercase mb-8">Аудиторія</p>
          <h2 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-[-0.05em] leading-[0.85]">
            Для кого
          </h2>
        </motion.div>

        {/* Massive staircase with huge gaps (VD=1, DV=10) */}
        <div className="space-y-16 md:space-y-0">
          {audiences.map((a, i) => {
            const Icon = a.icon
            return (
              <motion.div
                key={a.title}
                initial={{ opacity: 0, y: 100, rotate: i % 2 === 0 ? -2 : 2 }}
                whileInView={{ opacity: 1, y: 0, rotate: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ type: 'spring' as const, stiffness: 35, damping: 14 }}
                whileHover={{ y: -12, transition: { type: 'spring', stiffness: 300, damping: 20 } }}
                className="relative rounded-3xl overflow-hidden group cursor-default"
                style={{
                  marginLeft: `${i * 15}vw`,
                  maxWidth: '600px',
                  marginBottom: i < 2 ? '-4rem' : 0,
                }}
              >
                <div className="aspect-[4/5] relative">
                  <img
                    src={`https://picsum.photos/seed/${a.img}/600/750`}
                    alt=""
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/30 to-transparent" />
                  <div className="absolute inset-0 border border-white/5 rounded-3xl" />

                  <div className="absolute top-8 left-8">
                    <span className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-white text-xs font-bold px-4 py-2 rounded-full border border-white/10">
                      <Icon className="w-3.5 h-3.5" strokeWidth={2} />
                      {a.badge}
                    </span>
                  </div>

                  <div className="absolute bottom-0 left-0 right-0 p-10 transition-transform duration-700 group-hover:-translate-y-3">
                    <h3 className="text-3xl md:text-4xl font-black text-white tracking-tight mb-3">{a.title}</h3>
                    <p className="text-zinc-400 text-lg">{a.desc}</p>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
