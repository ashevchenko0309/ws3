import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Play, BookOpen, CheckCircle, Users } from 'lucide-react'

const steps = [
  { icon: Play, num: '01', title: 'Відеоуроки', desc: 'Професійні відео по 15-20 хв. Тільки суть.' },
  { icon: BookOpen, num: '02', title: 'Конспекти', desc: 'Інтерактивні конспекти та 3D-моделі.' },
  { icon: CheckCircle, num: '03', title: 'Практика', desc: 'Тести з миттєвим зворотнім зв\'язком.' },
  { icon: Users, num: '04', title: 'Консультації', desc: 'Живі онлайн-сесії з вчителем.' },
]

export default function HowItWorks() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const lineH = useTransform(scrollYProgress, [0.1, 0.9], ['0%', '100%'])

  return (
    <section ref={ref} id="how-it-works" className="py-40 md:py-56 bg-white relative overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20">
        {/* Header — pushed far right (DV=10) */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ type: 'spring' as const, stiffness: 40, damping: 15 }}
          className="lg:ml-auto lg:max-w-xl mb-32 md:mb-48"
        >
          <p className="text-rose-500 text-xs tracking-[0.3em] uppercase mb-8">Процес</p>
          <h2 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-[-0.05em] leading-[0.85]">
            Як це працює
          </h2>
        </motion.div>

        {/* Timeline with animated line */}
        <div className="relative">
          <div className="absolute left-0 md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-[1px] bg-slate-100">
            <motion.div
              className="w-full bg-gradient-to-b from-rose-500 via-orange-400 to-rose-500 origin-top"
              style={{ height: lineH }}
            />
          </div>

          <div className="space-y-32 md:space-y-40">
            {steps.map((step, i) => {
              const Icon = step.icon
              const isRight = i % 2 === 1
              return (
                <motion.div
                  key={step.num}
                  initial={{ opacity: 0, x: isRight ? 80 : -80 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-100px' }}
                  transition={{ type: 'spring' as const, stiffness: 40, damping: 15 }}
                  className={`relative grid grid-cols-1 md:grid-cols-2 gap-12 items-center ${
                    isRight ? '' : ''
                  }`}
                >
                  {/* Dot on timeline */}
                  <div className="absolute left-0 md:left-1/2 md:-translate-x-1/2 top-0">
                    <div className="w-4 h-4 bg-rose-500 rounded-full border-4 border-white shadow-lg" />
                  </div>

                  {/* Content — alternating sides (DV=10) */}
                  <div className={`pl-8 md:pl-0 ${isRight ? 'md:col-start-2 md:pl-16' : 'md:pr-16 md:text-right'}`}>
                    <span className="text-8xl md:text-9xl font-black text-slate-50 tracking-tighter leading-none block mb-4">
                      {step.num}
                    </span>
                    <div className={`flex items-center gap-4 mb-4 ${isRight ? '' : 'md:justify-end'}`}>
                      <div className="w-12 h-12 bg-rose-50 rounded-2xl flex items-center justify-center">
                        <Icon className="w-5 h-5 text-rose-500" strokeWidth={1.5} />
                      </div>
                      <h3 className="text-2xl md:text-3xl font-bold text-zinc-900">{step.title}</h3>
                    </div>
                    <p className="text-lg text-zinc-400 leading-relaxed">{step.desc}</p>
                  </div>

                  {/* Empty cell for alternating layout */}
                  {!isRight && <div className="hidden md:block" />}
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
