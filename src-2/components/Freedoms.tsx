import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Clock, Star, MapPin, Headphones, Coffee } from 'lucide-react'

interface Freedom {
  icon: typeof Clock
  title: string
  desc: string
  img: string
}

const freedoms: Freedom[] = [
  { icon: Clock, title: 'Графік', desc: 'Вчіться тоді, коли зручно.', img: 'atmo-v4-sched' },
  { icon: Star, title: 'Пріоритет', desc: 'Більше часу на улюблене.', img: 'atmo-v4-prio' },
  { icon: MapPin, title: 'Локація', desc: 'З будь-якої точки світу.', img: 'atmo-v4-loc' },
  { icon: Headphones, title: 'Стиль', desc: 'Ваші правила, ваш простір.', img: 'atmo-v4-style' },
  { icon: Coffee, title: 'Вільний час', desc: 'Право на хобі та відпочинок.', img: 'atmo-v4-free' },
]

function StickyCard({ f, index }: { f: Freedom; index: number }) {
  const Icon = f.icon
  return (
    <motion.div
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ type: 'spring' as const, stiffness: 40, damping: 15, delay: 0.1 }}
      className="sticky top-32 mb-8"
      style={{ zIndex: index + 1 }}
    >
      <div
        className="relative rounded-3xl overflow-hidden min-h-[70vh] flex items-end"
        style={{ transform: `rotate(${index % 2 === 0 ? -0.5 : 0.5}deg)` }}
      >
        <img
          src={`https://picsum.photos/seed/${f.img}/1400/800`}
          alt=""
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/90 via-zinc-950/30 to-transparent" />
        <div className="absolute inset-0 border border-white/5 rounded-3xl" />

        <div className="relative p-10 md:p-16 lg:p-20 w-full">
          <div className="flex items-end justify-between">
            <div>
              <div className="w-14 h-14 bg-white/10 backdrop-blur-sm rounded-2xl flex items-center justify-center mb-6 border border-white/10">
                <Icon className="w-6 h-6 text-white" strokeWidth={1.5} />
              </div>
              <h3 className="text-4xl md:text-5xl lg:text-6xl font-black text-white tracking-tighter mb-3">{f.title}</h3>
              <p className="text-xl text-zinc-400 max-w-md">{f.desc}</p>
            </div>
            <span className="text-[8rem] md:text-[12rem] font-black text-white/[0.03] leading-none tracking-tighter hidden lg:block">
              0{index + 1}
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default function Freedoms() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const progressWidth = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])

  return (
    <section ref={ref} id="freedoms" className="bg-zinc-950 relative">
      {/* Progress bar */}
      <div className="sticky top-0 z-20 h-[2px]">
        <motion.div
          className="h-full bg-gradient-to-r from-rose-500 to-orange-400"
          style={{ width: progressWidth }}
        />
      </div>

      <div className="py-40 md:py-56">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20">
          {/* Massive header (VD=1) */}
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ type: 'spring' as const, stiffness: 40, damping: 15 }}
            className="mb-32 md:mb-48"
          >
            <p className="text-rose-400 text-xs tracking-[0.3em] uppercase mb-8">Переваги</p>
            <h2 className="text-5xl md:text-7xl lg:text-[9rem] font-black tracking-[-0.05em] leading-[0.85] text-white">
              5 свобод
            </h2>
          </motion.div>

          {/* Sticky scroll stack (MI=10) */}
          {freedoms.map((f, i) => (
            <StickyCard key={f.title} f={f} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
