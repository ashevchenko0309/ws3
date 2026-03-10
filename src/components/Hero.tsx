import { useRef } from 'react'
import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

function WordReveal({ text, delay = 0 }: { text: string; delay?: number }) {
  return (
    <span className="inline">
      {text.split(' ').map((word, i) => (
        <span key={i} className="inline-block overflow-hidden mr-[0.3em]">
          <motion.span
            className="inline-block"
            initial={{ y: '120%', rotateX: -80 }}
            animate={{ y: 0, rotateX: 0 }}
            transition={{
              type: 'spring' as const,
              stiffness: 50,
              damping: 15,
              delay: delay + i * 0.08,
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </span>
  )
}

export default function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])
  const imgScale = useTransform(scrollYProgress, [0, 1], [1.1, 1.3])
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '50%'])
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0])

  // Magnetic CTA
  const btnX = useMotionValue(0)
  const btnY = useMotionValue(0)
  const springX = useSpring(btnX, { stiffness: 150, damping: 12 })
  const springY = useSpring(btnY, { stiffness: 150, damping: 12 })

  return (
    <section ref={ref} className="min-h-[100dvh] relative overflow-hidden bg-zinc-950">
      {/* Parallax background */}
      <motion.div className="absolute inset-0" style={{ y: imgY, scale: imgScale }}>
        <img
          src="https://picsum.photos/seed/atmo-v4-cinematic/1920/1200"
          alt=""
          className="w-full h-full object-cover opacity-20"
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-b from-zinc-950/30 via-zinc-950/70 to-zinc-950" />

      {/* Ambient orbs */}
      <motion.div
        animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
        transition={{ repeat: Infinity, duration: 8, ease: 'easeInOut' }}
        className="absolute top-[15%] right-[20%] w-[600px] h-[600px] rounded-full bg-rose-500/6 blur-[150px] pointer-events-none"
      />
      <motion.div
        animate={{ x: [0, -20, 0], y: [0, 30, 0] }}
        transition={{ repeat: Infinity, duration: 10, ease: 'easeInOut' }}
        className="absolute bottom-[20%] left-[5%] w-[500px] h-[500px] rounded-full bg-orange-500/5 blur-[120px] pointer-events-none"
      />

      {/* Content */}
      <motion.div
        style={{ y: textY, opacity }}
        className="relative z-10 min-h-[100dvh] flex items-end pb-[12vh] lg:pb-[14vh]"
      >
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20 w-full">
          {/* Massive left-pushed layout (DV=10) — huge type */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="text-rose-400 text-xs md:text-sm font-medium tracking-[0.3em] uppercase mb-10 flex items-center gap-3"
          >
            <motion.span
              animate={{ scale: [1, 1.4, 1], opacity: [0.5, 1, 0.5] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="w-2 h-2 bg-rose-500 rounded-full"
            />
            Набір 2026
          </motion.p>

          <h1 className="text-6xl md:text-8xl lg:text-[10rem] font-black tracking-[-0.05em] leading-[0.85] text-white mb-6">
            <WordReveal text="Дистанційна" delay={0.3} />
            <br />
            <span className="text-gradient">
              <WordReveal text="школа №1" delay={0.7} />
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring' as const, stiffness: 50, damping: 18, delay: 1.3 }}
            className="text-lg md:text-xl text-zinc-500 leading-relaxed max-w-lg mb-14 lg:pl-[20vw]"
          >
            Офіційна освіта 1-11 клас. Державний атестат. Платформа 24/7.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring' as const, stiffness: 60, damping: 18, delay: 1.6 }}
            className="lg:pl-[20vw]"
          >
            <motion.a
              href="#cta"
              style={{ x: springX, y: springY }}
              onMouseMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect()
                btnX.set((e.clientX - rect.left - rect.width / 2) * 0.3)
                btnY.set((e.clientY - rect.top - rect.height / 2) * 0.3)
              }}
              onMouseLeave={() => { btnX.set(0); btnY.set(0) }}
              whileTap={{ scale: 0.96 }}
              className="group inline-flex items-center gap-4 bg-rose-500 text-white font-bold px-10 py-5 rounded-2xl text-lg transition-shadow duration-500 hover:shadow-[0_0_60px_rgba(244,63,94,0.4)]"
            >
              Спробувати безкоштовно
              <ArrowRight className="w-5 h-5 transition-transform duration-500 group-hover:translate-x-2" strokeWidth={2} />
            </motion.a>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5 }}
        className="absolute bottom-8 right-12 z-10 hidden lg:flex flex-col items-center gap-3"
      >
        <span className="text-zinc-600 text-[10px] tracking-[0.3em] uppercase rotate-90 origin-center translate-y-8">Scroll</span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2.5, ease: 'easeInOut' }}
          className="w-[1px] h-16 bg-gradient-to-b from-zinc-600 to-transparent"
        />
      </motion.div>
    </section>
  )
}
