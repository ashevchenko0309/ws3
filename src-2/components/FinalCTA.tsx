import { useRef } from 'react'
import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

export default function FinalCTA() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.2])
  const textY = useTransform(scrollYProgress, [0, 1], ['20%', '-10%'])

  // Magnetic button
  const btnX = useMotionValue(0)
  const btnY = useMotionValue(0)
  const sx = useSpring(btnX, { stiffness: 120, damping: 12 })
  const sy = useSpring(btnY, { stiffness: 120, damping: 12 })

  const ctaWords = 'Переконайтеся самі. Жодних слів — лише тест-драйв.'.split(' ')

  return (
    <section ref={ref} id="cta" className="relative min-h-[100dvh] flex items-center overflow-hidden bg-zinc-950">
      {/* Parallax background */}
      <motion.div className="absolute inset-0" style={{ scale: bgScale }}>
        <img
          src="https://picsum.photos/seed/atmo-v4-final/1920/1200"
          alt=""
          className="w-full h-full object-cover opacity-15"
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/80 to-zinc-950/50" />

      {/* Moving orbs */}
      <motion.div
        animate={{ x: [0, 50, 0], y: [0, -30, 0] }}
        transition={{ repeat: Infinity, duration: 10, ease: 'easeInOut' }}
        className="absolute top-[20%] left-[20%] w-[500px] h-[500px] rounded-full bg-rose-500/8 blur-[150px] pointer-events-none"
      />

      <motion.div
        style={{ y: textY }}
        className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20 w-full py-28"
      >
        <div className="max-w-4xl">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-rose-400 text-xs tracking-[0.3em] uppercase mb-10"
          >
            Останній крок
          </motion.p>

          <h2 className="text-5xl md:text-7xl lg:text-[8rem] font-black tracking-[-0.05em] leading-[0.85] text-white mb-12">
            {ctaWords.map((word, i) => (
              <span key={i} className="inline-block overflow-hidden mr-[0.2em]">
                <motion.span
                  className={`inline-block ${word === 'тест-драйв.' ? 'text-gradient' : ''}`}
                  initial={{ y: '100%' }}
                  whileInView={{ y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    type: 'spring' as const,
                    stiffness: 40,
                    damping: 14,
                    delay: 0.3 + i * 0.05,
                  }}
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </h2>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ type: 'spring' as const, stiffness: 60, damping: 18, delay: 0.8 }}
            className="text-xl text-zinc-500 leading-relaxed mb-16 max-w-lg lg:pl-[10vw]"
          >
            2 тижні вільного доступу. Без зобов'язань.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ type: 'spring' as const, stiffness: 60, damping: 18, delay: 1 }}
            className="lg:pl-[10vw]"
          >
            <motion.a
              href="#"
              style={{ x: sx, y: sy }}
              onMouseMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect()
                btnX.set((e.clientX - rect.left - rect.width / 2) * 0.35)
                btnY.set((e.clientY - rect.top - rect.height / 2) * 0.35)
              }}
              onMouseLeave={() => { btnX.set(0); btnY.set(0) }}
              whileTap={{ scale: 0.96 }}
              className="group inline-flex items-center gap-4 bg-rose-500 text-white font-black px-12 py-6 rounded-2xl text-xl transition-shadow duration-700 hover:shadow-[0_0_80px_rgba(244,63,94,0.5)]"
            >
              Тестувати безкоштовно
              <ArrowRight className="w-6 h-6 transition-transform duration-500 group-hover:translate-x-3" strokeWidth={2} />
            </motion.a>
          </motion.div>
        </div>
      </motion.div>
    </section>
  )
}
