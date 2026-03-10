import { motion } from 'framer-motion'
import { Clock, Star, MapPin, Headphones, Coffee, type LucideIcon } from 'lucide-react'

interface Freedom {
  icon: LucideIcon
  title: string
  desc: string
  img: string
  accent: string
}

const freedoms: Freedom[] = [
  {
    icon: Clock,
    title: 'Графік',
    desc: 'Вчіться тоді, коли зручно. Немає світла зранку? Проходьте уроки ввечері.',
    img: 'atmo-bento-schedule',
    accent: 'from-amber-500/20 to-orange-500/5',
  },
  {
    icon: Star,
    title: 'Пріоритет',
    desc: 'Більше часу на улюблені предмети. Вчіть те, що дійсно цікаво.',
    img: 'atmo-bento-priority',
    accent: 'from-rose-500/20 to-pink-500/5',
  },
  {
    icon: MapPin,
    title: 'Локація',
    desc: 'Навчання з будь-якої точки світу. Вдома, у кафе чи на іншому континенті.',
    img: 'atmo-bento-location',
    accent: 'from-emerald-500/20 to-teal-500/5',
  },
  {
    icon: Headphones,
    title: 'Стиль',
    desc: 'Комфортна атмосфера, хоч під хеві-метал. Ваші правила, ваш простір.',
    img: 'atmo-bento-style',
    accent: 'from-sky-500/20 to-cyan-500/5',
  },
  {
    icon: Coffee,
    title: 'Вільний час',
    desc: 'Святе право на хобі та відпочинок. Навчання — не весь світ.',
    img: 'atmo-bento-free',
    accent: 'from-violet-500/20 to-purple-500/5',
  },
]

function IconBox({ Icon }: { Icon: LucideIcon }) {
  return (
    <div className="w-11 h-11 bg-white/10 backdrop-blur rounded-xl flex items-center justify-center mb-4 border border-white/10">
      <Icon className="w-5 h-5 text-white" strokeWidth={1.5} />
    </div>
  )
}

function ImageCard({ f, delay, className }: { f: Freedom; delay: number; className: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ type: 'spring' as const, stiffness: 80, damping: 18, delay }}
      className={`relative rounded-3xl overflow-hidden group ${className}`}
    >
      <img src={`https://picsum.photos/seed/${f.img}/500/800`} alt="" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
      <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/90 via-zinc-950/40 to-zinc-950/10" />
      <div className="absolute inset-0 border border-white/5 rounded-3xl" />
      <div className="absolute bottom-0 left-0 right-0 p-7 md:p-8">
        <IconBox Icon={f.icon} />
        <h3 className="text-xl font-bold text-white mb-2">{f.title}</h3>
        <p className="text-zinc-400 text-sm leading-relaxed">{f.desc}</p>
      </div>
    </motion.div>
  )
}

function GradientCard({ f, delay, className }: { f: Freedom; delay: number; className: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ type: 'spring' as const, stiffness: 80, damping: 18, delay }}
      className={`relative rounded-3xl overflow-hidden ${className}`}
    >
      <div className={`absolute inset-0 bg-gradient-to-br ${f.accent}`} />
      <div className="absolute inset-0 bg-zinc-900/80" />
      <div className="absolute inset-0 border border-white/5 rounded-3xl" />
      <div className="relative p-7 md:p-8 h-full flex flex-col justify-end">
        <IconBox Icon={f.icon} />
        <h3 className="text-xl font-bold text-white mb-2">{f.title}</h3>
        <p className="text-zinc-400 text-sm leading-relaxed">{f.desc}</p>
      </div>
    </motion.div>
  )
}

export default function Freedoms() {
  return (
    <section id="freedoms" className="py-28 md:py-36 bg-zinc-950 relative overflow-hidden">
      <div className="absolute top-[10%] left-[5%] w-[500px] h-[500px] rounded-full bg-rose-500/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[10%] right-[10%] w-[400px] h-[400px] rounded-full bg-orange-500/4 blur-[100px] pointer-events-none" />

      <div className="relative max-w-[1400px] mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ type: 'spring' as const, stiffness: 60, damping: 18 }}
          className="lg:pl-[4vw] mb-16"
        >
          <p className="text-rose-400 text-sm font-medium tracking-[0.2em] uppercase mb-4">Переваги</p>
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-black tracking-[-0.03em] leading-[0.9] text-white">
            5 свобод
          </h2>
        </motion.div>

        {/* Bento grid */}
        <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
          <ImageCard f={freedoms[0]} delay={0} className="md:col-span-2 md:row-span-2 min-h-[360px] md:min-h-0" />
          <GradientCard f={freedoms[1]} delay={0.1} className="md:col-span-2 min-h-[200px]" />
          <ImageCard f={freedoms[2]} delay={0.2} className="md:col-span-2 md:row-span-2 min-h-[360px] md:min-h-0" />
          <GradientCard f={freedoms[3]} delay={0.3} className="md:col-span-2 min-h-[200px]" />
        </div>

        {/* Wide bottom banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ type: 'spring' as const, stiffness: 80, damping: 18, delay: 0.1 }}
          className="mt-4 relative rounded-3xl overflow-hidden group"
        >
          <div className="absolute inset-0">
            <img src={`https://picsum.photos/seed/${freedoms[4].img}/1400/300`} alt="" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.02]" />
            <div className="absolute inset-0 bg-zinc-950/70" />
          </div>
          <div className="absolute inset-0 border border-white/5 rounded-3xl" />
          <div className="relative p-7 md:p-10 flex items-center gap-6">
            <div className="w-14 h-14 bg-white/10 backdrop-blur rounded-xl flex items-center justify-center border border-white/10 flex-shrink-0">
              <Coffee className="w-6 h-6 text-white" strokeWidth={1.5} />
            </div>
            <div>
              <h3 className="text-xl md:text-2xl font-bold text-white mb-1">{freedoms[4].title}</h3>
              <p className="text-zinc-400 leading-relaxed">{freedoms[4].desc}</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
