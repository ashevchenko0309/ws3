import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Gamepad2, Award, Monitor, ChevronRight } from 'lucide-react'

const fears = [
  {
    icon: Gamepad2,
    myth: 'Онлайн — це самотність',
    reality: 'Кібертурніри (Minecraft, Dota 2), Speaking Clubs, офлайн-кемпи. Діти дружать по-справжньому — без географічних обмежень.',
    img: 'atmo-fear-social',
  },
  {
    icon: Award,
    myth: 'Це не справжня школа',
    reality: 'Ліцензія МОН, офіційні табелі та свідоцтва державного зразка. Дитина — учень офіційного закладу.',
    img: 'atmo-fear-official',
  },
  {
    icon: Monitor,
    myth: 'Доведеться вчити дитину самому',
    reality: '100% автономність учня на інтуїтивній платформі. Перевірка завдань вчителями. "Кабінет батьків" для аналітики прогресу.',
    img: 'atmo-fear-parent',
  },
]

export default function ParentsFears() {
  const [active, setActive] = useState(0)

  return (
    <section className="py-28 md:py-36 bg-zinc-950 relative overflow-hidden">
      <div className="absolute top-0 right-[20%] w-[600px] h-[600px] rounded-full bg-rose-500/4 blur-[120px] pointer-events-none" />

      <div className="relative max-w-[1400px] mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ type: 'spring' as const, stiffness: 60, damping: 18 }}
          className="lg:pl-[4vw] mb-16"
        >
          <p className="text-rose-400 text-sm font-medium tracking-[0.2em] uppercase mb-4">Сумніви</p>
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-black tracking-[-0.03em] leading-[0.9] text-white">
            Знімаємо страхи
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          {/* Left: selector tabs */}
          <div className="lg:col-span-5 space-y-3">
            {fears.map((f, i) => (
              <motion.button
                key={f.myth}
                onClick={() => setActive(i)}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ type: 'spring' as const, stiffness: 80, damping: 18, delay: i * 0.1 }}
                className={`w-full text-left rounded-2xl p-6 md:p-7 transition-all duration-300 group cursor-pointer border ${
                  active === i
                    ? 'bg-white/5 border-rose-500/30 shadow-[0_0_30px_rgba(244,63,94,0.08)]'
                    : 'bg-white/[0.02] border-white/5 hover:bg-white/5 hover:border-white/10'
                }`}
              >
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 transition-colors duration-300 ${
                    active === i ? 'bg-rose-500/20' : 'bg-white/5'
                  }`}>
                    <f.icon className={`w-5 h-5 transition-colors duration-300 ${
                      active === i ? 'text-rose-400' : 'text-zinc-500'
                    }`} strokeWidth={1.5} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-zinc-500 line-through mb-1">Міф: {f.myth}</p>
                    <p className={`text-sm font-medium transition-colors duration-300 ${
                      active === i ? 'text-white' : 'text-zinc-400'
                    }`}>
                      {f.reality.slice(0, 60)}...
                    </p>
                  </div>
                  <ChevronRight className={`w-4 h-4 flex-shrink-0 transition-all duration-300 ${
                    active === i ? 'text-rose-400 translate-x-1' : 'text-zinc-600'
                  }`} strokeWidth={1.5} />
                </div>
              </motion.button>
            ))}
          </div>

          {/* Right: active card detail with image */}
          <div className="lg:col-span-7 lg:col-start-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, scale: 0.96, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: -10 }}
                transition={{ type: 'spring' as const, stiffness: 100, damping: 20 }}
                className="relative rounded-3xl overflow-hidden min-h-[400px] lg:min-h-[460px]"
              >
                <img
                  src={`https://picsum.photos/seed/${fears[active].img}/800/600`}
                  alt=""
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/60 to-zinc-950/20" />
                <div className="absolute inset-0 border border-white/5 rounded-3xl" />

                <div className="absolute bottom-0 left-0 right-0 p-8 md:p-10">
                  <p className="text-rose-400 text-xs font-bold tracking-[0.15em] uppercase mb-3">Реальність</p>
                  <p className="text-xl md:text-2xl font-semibold text-white leading-snug">
                    {fears[active].reality}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
