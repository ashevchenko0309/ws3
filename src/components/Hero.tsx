import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

export default function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '20%'])
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '40%'])
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  return (
    <section ref={ref} className="min-h-[100dvh] relative overflow-hidden bg-zinc-950">
      {/* Background image with parallax */}
      <motion.div className="absolute inset-0" style={{ y: imgY }}>
        <img
          src="https://picsum.photos/seed/atmo-hero-cinematic/1920/1080"
          alt=""
          className="w-full h-full object-cover scale-110 opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-zinc-950/40 via-zinc-950/60 to-zinc-950" />
      </motion.div>

      {/* Decorative orbs */}
      <div className="absolute top-[20%] right-[15%] w-[400px] h-[400px] rounded-full bg-rose-500/8 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[10%] left-[10%] w-[300px] h-[300px] rounded-full bg-orange-500/6 blur-[80px] pointer-events-none" />

      {/* Content with parallax */}
      <motion.div
        style={{ y: textY, opacity }}
        className="relative z-10 min-h-[100dvh] flex items-center"
      >
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Text — left heavy (DV=8) */}
            <div className="lg:col-span-8 lg:pl-[4vw]">
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ type: 'spring' as const, stiffness: 100, damping: 20, delay: 0.1 }}
                className="text-rose-400 text-sm font-medium tracking-[0.2em] uppercase mb-8 flex items-center gap-3"
              >
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-rose-500" />
                </span>
                Набір 2026 відкритий
              </motion.p>

              <div className="overflow-hidden mb-3">
                <motion.h1
                  initial={{ y: '100%' }}
                  animate={{ y: 0 }}
                  transition={{ type: 'spring' as const, stiffness: 60, damping: 18, delay: 0.2 }}
                  className="text-5xl md:text-7xl lg:text-8xl font-black tracking-[-0.04em] leading-[0.9] text-white"
                >
                  Дистанційна
                </motion.h1>
              </div>
              <div className="overflow-hidden mb-3">
                <motion.h1
                  initial={{ y: '100%' }}
                  animate={{ y: 0 }}
                  transition={{ type: 'spring' as const, stiffness: 60, damping: 18, delay: 0.35 }}
                  className="text-5xl md:text-7xl lg:text-8xl font-black tracking-[-0.04em] leading-[0.9]"
                >
                  <span className="text-gradient">школа №1</span>
                </motion.h1>
              </div>
              <div className="overflow-hidden mb-10">
                <motion.h1
                  initial={{ y: '100%' }}
                  animate={{ y: 0 }}
                  transition={{ type: 'spring' as const, stiffness: 60, damping: 18, delay: 0.5 }}
                  className="text-5xl md:text-7xl lg:text-8xl font-black tracking-[-0.04em] leading-[0.9] text-white"
                >
                  в Україні.
                </motion.h1>
              </div>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ type: 'spring' as const, stiffness: 80, damping: 20, delay: 0.7 }}
                className="text-lg md:text-xl text-zinc-400 leading-relaxed mb-12 max-w-xl"
              >
                Офіційна освіта 1-11 клас з державним атестатом. 24/7 доступ до платформи — жодних проблем з відключеннями.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ type: 'spring' as const, stiffness: 80, damping: 20, delay: 0.85 }}
                className="flex flex-col sm:flex-row gap-4"
              >
                <a
                  href="#cta"
                  className="group inline-flex items-center justify-center gap-3 bg-rose-500 text-white font-semibold px-8 py-4 rounded-xl text-base transition-all duration-300 hover:bg-rose-400 hover:shadow-[0_0_40px_rgba(244,63,94,0.3)] active:scale-[0.98]"
                >
                  Спробувати 14 днів безкоштовно
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={2} />
                </a>
                <a
                  href="#how-it-works"
                  className="inline-flex items-center justify-center gap-2 border border-zinc-700 text-zinc-300 font-semibold px-8 py-4 rounded-xl text-base transition-all duration-300 hover:border-zinc-500 hover:text-white active:scale-[0.98]"
                >
                  Отримати консультацію
                </a>
              </motion.div>
            </div>

            {/* Right: floating stats (DV=8) */}
            <div className="hidden lg:flex lg:col-span-4 flex-col justify-center items-end gap-6 pr-[2vw]">
              {[
                { value: '60 000+', label: 'користувачів' },
                { value: '39', label: 'країн світу' },
                { value: '98%', label: 'задоволених' },
              ].map((s, i) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ type: 'spring' as const, stiffness: 80, damping: 18, delay: 0.9 + i * 0.15 }}
                  className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl px-7 py-5 w-56 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
                >
                  <p className="text-3xl font-bold tracking-tight text-white">{s.value}</p>
                  <p className="text-zinc-500 text-sm mt-1">{s.label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>

      {/* Bottom scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
          className="w-6 h-10 rounded-full border-2 border-zinc-600 flex items-start justify-center pt-2"
        >
          <div className="w-1 h-2 bg-zinc-500 rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  )
}
