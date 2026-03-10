import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

export default function Marquee() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const x1 = useTransform(scrollYProgress, [0, 1], ['0%', '-15%'])
  const x2 = useTransform(scrollYProgress, [0, 1], ['-15%', '0%'])

  const words = ['Без кордонів', 'Без розкладу', 'Державний атестат', '60 000+ учнів', '39 країн', '24/7 доступ', 'Ліцензія МОН', '14 днів безкоштовно']
  const repeated = [...words, ...words, ...words]

  return (
    <section ref={ref} className="py-24 md:py-32 bg-zinc-950 overflow-hidden select-none">
      {/* Row 1: scrolls left */}
      <motion.div style={{ x: x1 }} className="flex gap-6 whitespace-nowrap mb-6">
        {repeated.map((w, i) => (
          <span key={`a-${i}`} className="text-6xl md:text-8xl lg:text-9xl font-black tracking-[-0.04em] text-zinc-900 hover:text-zinc-800 transition-colors duration-700 cursor-default">
            {w}
          </span>
        ))}
      </motion.div>

      {/* Row 2: scrolls right, with rose accent */}
      <motion.div style={{ x: x2 }} className="flex gap-6 whitespace-nowrap">
        {repeated.map((w, i) => (
          <span key={`b-${i}`} className={`text-6xl md:text-8xl lg:text-9xl font-black tracking-[-0.04em] transition-colors duration-700 cursor-default ${
            i % 3 === 0 ? 'text-rose-950 hover:text-rose-800' : 'text-zinc-900 hover:text-zinc-800'
          }`}>
            {w}
          </span>
        ))}
      </motion.div>
    </section>
  )
}
