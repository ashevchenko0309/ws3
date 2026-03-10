import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Gamepad2, Award, Monitor } from 'lucide-react'

const fears = [
  { icon: Gamepad2, myth: 'Онлайн — це самотність', reality: 'Кібертурніри, Speaking Clubs, офлайн-кемпи. Дружба без кордонів.', img: 'atmo-v4-f1' },
  { icon: Award, myth: 'Не справжня школа', reality: 'Ліцензія МОН. Офіційні табелі та свідоцтва державного зразка.', img: 'atmo-v4-f2' },
  { icon: Monitor, myth: 'Вчити дитину самому', reality: '100% автономність. Перевірка вчителями. Кабінет батьків для аналітики.', img: 'atmo-v4-f3' },
]

export default function ParentsFears() {
  const [active, setActive] = useState(0)

  return (
    <section className="py-40 md:py-56 bg-zinc-950 relative overflow-hidden">
      <motion.div
        animate={{ x: [0, 40, 0], y: [0, -30, 0] }}
        transition={{ repeat: Infinity, duration: 12, ease: 'easeInOut' }}
        className="absolute top-[10%] right-[10%] w-[600px] h-[600px] rounded-full bg-rose-500/5 blur-[150px] pointer-events-none"
      />

      <div className="relative max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20">
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ type: 'spring' as const, stiffness: 40, damping: 15 }}
          className="mb-32 md:mb-48"
        >
          <p className="text-rose-400 text-xs tracking-[0.3em] uppercase mb-8">Сумніви</p>
          <h2 className="text-5xl md:text-7xl lg:text-[9rem] font-black tracking-[-0.05em] leading-[0.85] text-white">
            Страхи
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-start">
          {/* Tabs */}
          <div className="space-y-4">
            {fears.map((f, i) => {
              const Icon = f.icon
              return (
                <motion.button
                  key={f.myth}
                  onClick={() => setActive(i)}
                  initial={{ opacity: 0, x: -40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ type: 'spring' as const, stiffness: 60, damping: 18, delay: i * 0.1 }}
                  className={`w-full text-left rounded-3xl p-8 md:p-10 transition-all duration-500 cursor-pointer border group ${
                    active === i
                      ? 'bg-white/[0.04] border-rose-500/20 shadow-[0_0_60px_rgba(244,63,94,0.06)]'
                      : 'bg-transparent border-white/[0.03] hover:border-white/10'
                  }`}
                >
                  <div className="flex items-start gap-5">
                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 transition-colors duration-500 ${
                      active === i ? 'bg-rose-500/15' : 'bg-white/[0.03]'
                    }`}>
                      <Icon className={`w-6 h-6 transition-colors duration-500 ${
                        active === i ? 'text-rose-400' : 'text-zinc-600'
                      }`} strokeWidth={1.5} />
                    </div>
                    <div>
                      <p className="text-sm text-zinc-600 line-through mb-2">{f.myth}</p>
                      <p className={`text-lg font-medium transition-colors duration-500 ${
                        active === i ? 'text-white' : 'text-zinc-500'
                      }`}>
                        {f.reality}
                      </p>
                    </div>
                  </div>
                </motion.button>
              )
            })}
          </div>

          {/* Visual */}
          <div className="lg:sticky lg:top-32">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, scale: 0.9, rotate: 3 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                exit={{ opacity: 0, scale: 0.9, rotate: -3 }}
                transition={{ type: 'spring' as const, stiffness: 80, damping: 18 }}
                className="relative rounded-3xl overflow-hidden aspect-[4/5] shadow-[0_40px_80px_-20px_rgba(0,0,0,0.5)]"
              >
                <img
                  src={`https://picsum.photos/seed/${fears[active].img}/700/900`}
                  alt=""
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/60 to-transparent" />
                <div className="absolute inset-0 border border-white/5 rounded-3xl" />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
