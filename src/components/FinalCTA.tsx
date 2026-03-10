import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

export default function FinalCTA() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '15%'])

  return (
    <section ref={ref} id="cta" className="relative min-h-[80vh] flex items-center overflow-hidden">
      {/* Parallax background */}
      <motion.div className="absolute inset-0" style={{ y: bgY }}>
        <img
          src="https://picsum.photos/seed/atmo-cta-final/1920/1080"
          alt=""
          className="w-full h-full object-cover scale-110"
        />
        <div className="absolute inset-0 bg-zinc-950/85" />
      </motion.div>

      {/* Decorative orbs */}
      <div className="absolute top-[20%] left-[10%] w-[400px] h-[400px] rounded-full bg-rose-500/8 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[10%] right-[15%] w-[300px] h-[300px] rounded-full bg-orange-500/6 blur-[100px] pointer-events-none" />

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-12 py-28 w-full">
        <div className="lg:pl-[8vw] max-w-3xl">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ type: 'spring' as const, stiffness: 80, damping: 18 }}
            className="text-rose-400 text-sm font-medium tracking-[0.2em] uppercase mb-6"
          >
            Останній крок
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ type: 'spring' as const, stiffness: 60, damping: 18, delay: 0.1 }}
            className="text-4xl md:text-6xl lg:text-7xl font-black tracking-[-0.03em] leading-[0.9] text-white mb-8"
          >
            Переконайтеся самі.{' '}
            <span className="text-gradient">Жодних слів</span> — лише тест-драйв.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ type: 'spring' as const, stiffness: 80, damping: 18, delay: 0.2 }}
            className="text-xl text-zinc-400 leading-relaxed mb-12 max-w-lg"
          >
            Отримайте 2 тижні вільного доступу до нашої освітньої платформи. Без зобов'язань, без оплати.
          </motion.p>

          <motion.a
            href="#"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ type: 'spring' as const, stiffness: 80, damping: 18, delay: 0.3 }}
            whileHover={{ y: -2, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="group inline-flex items-center gap-3 bg-rose-500 text-white font-bold px-10 py-5 rounded-2xl text-lg transition-shadow duration-300 hover:shadow-[0_0_50px_rgba(244,63,94,0.35)]"
          >
            Тестувати платформу безкоштовно
            <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={2} />
          </motion.a>
        </div>
      </div>
    </section>
  )
}
