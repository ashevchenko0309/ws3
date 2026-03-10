import { useRef, useEffect, useState } from 'react'
import { motion, useInView, useScroll, useTransform } from 'framer-motion'

const stats = [
  { value: 60000, suffix: '+', label: 'користувачів', format: true },
  { value: 39, suffix: '', label: 'країн', format: false },
  { value: 98, suffix: '%', label: 'задоволених', format: false },
]

function Counter({ value, format, suffix }: { value: number; format: boolean; suffix: string }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    if (!inView) return
    const steps = 50
    let step = 0
    const timer = setInterval(() => {
      step++
      const progress = 1 - Math.pow(1 - step / steps, 4)
      setDisplay(Math.round(value * progress))
      if (step >= steps) { setDisplay(value); clearInterval(timer) }
    }, 1800 / steps)
    return () => clearInterval(timer)
  }, [inView, value])

  return <span ref={ref}>{format ? display.toLocaleString('uk-UA') : display}{suffix}</span>
}

export default function Stats() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const rotate = useTransform(scrollYProgress, [0, 1], [-2, 2])

  return (
    <section ref={ref} className="py-32 md:py-40 bg-rose-500 relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.07] pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
          backgroundSize: '48px 48px',
        }}
      />

      <motion.div style={{ rotate }} className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20">
        <div className="flex flex-col md:flex-row items-center justify-between gap-16 md:gap-8">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ type: 'spring' as const, stiffness: 40, damping: 15, delay: i * 0.15 }}
              className="text-center"
            >
              <p className="text-7xl md:text-8xl lg:text-[10rem] font-black tracking-[-0.05em] text-white leading-none mb-4">
                <Counter value={s.value} format={s.format} suffix={s.suffix} />
              </p>
              <p className="text-rose-100 text-xl font-medium tracking-wide">{s.label}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
