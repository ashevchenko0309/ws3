import { useRef, useEffect, useState } from 'react'
import { motion, useInView } from 'framer-motion'

const stats = [
  { value: 60000, suffix: '+', label: 'користувачів платформи', format: true },
  { value: 39, suffix: '', label: 'країн світу', format: false },
  { value: 98, suffix: '%', label: 'задоволених родин', format: false },
]

function AnimatedNumber({ value, format, suffix }: { value: number; format: boolean; suffix: string }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    if (!inView) return
    const duration = 1500
    const steps = 40
    let step = 0

    const timer = setInterval(() => {
      step++
      // Ease-out curve
      const progress = 1 - Math.pow(1 - step / steps, 3)
      setDisplay(Math.round(value * progress))
      if (step >= steps) {
        setDisplay(value)
        clearInterval(timer)
      }
    }, duration / steps)

    return () => clearInterval(timer)
  }, [inView, value])

  const formatted = format ? display.toLocaleString('uk-UA') : display.toString()

  return (
    <span ref={ref}>
      {formatted}{suffix}
    </span>
  )
}

export default function Stats() {
  return (
    <section className="py-20 md:py-24 bg-rose-500 relative overflow-hidden">
      {/* Decorative pattern */}
      <div className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
          backgroundSize: '40px 40px',
        }}
      />

      <div className="relative max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ type: 'spring' as const, stiffness: 80, damping: 18, delay: i * 0.15 }}
              className={`text-center ${i === 1 ? 'md:border-x md:border-white/20 md:px-8' : ''}`}
            >
              <p className="text-6xl md:text-7xl lg:text-8xl font-black tracking-[-0.04em] text-white mb-2">
                <AnimatedNumber value={s.value} format={s.format} suffix={s.suffix} />
              </p>
              <p className="text-rose-100 text-lg font-medium">{s.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
