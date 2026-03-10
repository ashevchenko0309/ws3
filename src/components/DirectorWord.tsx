import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Quote } from 'lucide-react'

export default function DirectorWord() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const imgScale = useTransform(scrollYProgress, [0, 0.5], [1.15, 1])
  const textX = useTransform(scrollYProgress, [0, 0.6], [60, 0])

  return (
    <section ref={ref} className="py-28 md:py-36 bg-white overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Photo with parallax zoom */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ type: 'spring' as const, stiffness: 60, damping: 20 }}
            className="lg:col-span-5 relative"
          >
            <div className="aspect-[3/4] rounded-3xl overflow-hidden relative">
              <motion.img
                src="https://picsum.photos/seed/atmo-director-v4/600/800"
                alt=""
                className="w-full h-full object-cover"
                style={{ scale: imgScale }}
              />
              {/* Inner glass border */}
              <div className="absolute inset-0 rounded-3xl border border-white/20 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]" />
            </div>
            {/* Decorative line */}
            <motion.div
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="absolute -right-6 top-8 bottom-8 w-[2px] bg-gradient-to-b from-transparent via-rose-300 to-transparent origin-top hidden lg:block"
            />
          </motion.div>

          {/* Quote with parallax slide */}
          <motion.div
            style={{ x: textX }}
            className="lg:col-span-6 lg:col-start-7 lg:pl-[2vw]"
          >
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ type: 'spring' as const, stiffness: 80, damping: 20, delay: 0.2 }}
            >
              <Quote className="w-12 h-12 text-rose-200 mb-8" strokeWidth={1} />
              <blockquote className="text-2xl md:text-3xl lg:text-4xl font-semibold tracking-tight leading-[1.15] text-zinc-900 mb-10">
                Ми створили школу, де вчать обирати та розуміти себе. Це{' '}
                <span className="text-gradient">найцінніше</span> для сучасної дитини.
              </blockquote>
              <p className="text-lg text-zinc-500 leading-relaxed mb-10">
                Ваша дитина вчиться самостійності, а ви отримуєте спокій за її майбутнє.
              </p>
              <div className="flex items-center gap-5">
                <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-rose-100">
                  <img src="https://picsum.photos/seed/atmo-director-avatar/100/100" alt="" className="w-full h-full object-cover" />
                </div>
                <div>
                  <p className="font-bold text-zinc-900 text-lg">Тетяна Срібна</p>
                  <p className="text-sm text-zinc-400">Директорка Атмосферної Школи</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
