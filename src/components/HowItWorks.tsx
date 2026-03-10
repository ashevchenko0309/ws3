import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Play, BookOpen, CheckCircle, Users } from 'lucide-react'

const steps = [
  {
    icon: Play,
    num: '01',
    title: 'Відеоуроки',
    desc: 'Професійні відеоуроки по 15-20 хвилин. Ніякої води — тільки суть та якісна подача.',
  },
  {
    icon: BookOpen,
    num: '02',
    title: 'Інтерактивні конспекти',
    desc: 'Конспекти та 3D-моделі на зручній платформі. Все наочно, зрозуміло та красиво.',
  },
  {
    icon: CheckCircle,
    num: '03',
    title: 'Тести та практика',
    desc: 'Тести для самоперевірки з миттєвим зворотнім зв\'язком. Практичні завдання з реального життя.',
  },
  {
    icon: Users,
    num: '04',
    title: 'Живі консультації',
    desc: 'Онлайн-консультації з вчителем для складних тем. Особисто або в малих групах.',
  },
]

export default function HowItWorks() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const lineHeight = useTransform(scrollYProgress, [0.1, 0.8], ['0%', '100%'])

  return (
    <section ref={ref} id="how-it-works" className="py-28 md:py-36 bg-slate-50 relative overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ type: 'spring' as const, stiffness: 60, damping: 18 }}
          className="lg:ml-auto lg:max-w-3xl lg:pr-[4vw] mb-20"
        >
          <p className="text-rose-500 text-sm font-medium tracking-[0.2em] uppercase mb-4">Процес</p>
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-black tracking-[-0.03em] leading-[0.9] text-zinc-900">
            Як проходять уроки?
          </h2>
        </motion.div>

        {/* Steps with animated vertical line */}
        <div className="relative">
          {/* Animated line */}
          <div className="absolute left-8 md:left-12 top-0 bottom-0 w-[2px] bg-slate-200 hidden md:block">
            <motion.div
              className="w-full bg-gradient-to-b from-rose-500 to-orange-400 origin-top"
              style={{ height: lineHeight }}
            />
          </div>

          <div className="space-y-8">
            {steps.map((step, i) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ type: 'spring' as const, stiffness: 80, damping: 18, delay: i * 0.1 }}
                className="relative grid grid-cols-1 md:grid-cols-[100px_1fr] gap-6 items-start"
              >
                {/* Number circle */}
                <div className="relative z-10 flex justify-center">
                  <div className="w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-white border border-slate-200 shadow-[0_4px_20px_rgba(0,0,0,0.04)] flex items-center justify-center">
                    <step.icon className="w-7 h-7 text-rose-500" strokeWidth={1.5} />
                  </div>
                </div>

                {/* Card */}
                <motion.div
                  whileHover={{ y: -3, transition: { duration: 0.25 } }}
                  className="bg-white border border-slate-200/80 rounded-2xl p-8 md:p-10 shadow-[0_4px_20px_rgba(0,0,0,0.03)] cursor-default group"
                >
                  <div className="flex items-baseline gap-4 mb-3">
                    <span className="text-5xl font-black text-slate-100 tracking-tighter">{step.num}</span>
                    <h3 className="text-xl font-bold text-zinc-900">{step.title}</h3>
                  </div>
                  <p className="text-slate-500 leading-relaxed ml-0 md:ml-[72px]">{step.desc}</p>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
