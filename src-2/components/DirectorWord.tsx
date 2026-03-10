import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

export default function DirectorWord() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const imgY = useTransform(scrollYProgress, [0, 1], ['10%', '-10%'])
  const imgRotate = useTransform(scrollYProgress, [0, 1], [-3, 3])
  const textX = useTransform(scrollYProgress, [0, 0.6], [80, 0])

  const quoteWords = 'Ми створили школу, де вчать обирати та розуміти себе. Це найцінніше для сучасної дитини.'.split(' ')

  return (
    <section ref={ref} className="py-40 md:py-56 bg-white overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-8 items-center">
          {/* Photo — massive offset (DV=10) */}
          <motion.div
            style={{ y: imgY, rotate: imgRotate }}
            className="lg:col-span-4 lg:col-start-1"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ type: 'spring' as const, stiffness: 40, damping: 15 }}
              className="aspect-[3/4] rounded-3xl overflow-hidden relative shadow-[0_40px_80px_-20px_rgba(0,0,0,0.15)]"
            >
              <img
                src="https://picsum.photos/seed/atmo-v4-director/600/800"
                alt=""
                className="w-full h-full object-cover"
              />
            </motion.div>
          </motion.div>

          {/* Quote — far right with massive padding (DV=10, VD=1) */}
          <motion.div
            style={{ x: textX }}
            className="lg:col-span-6 lg:col-start-7 lg:pl-[4vw]"
          >
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.5 }}
            >
              {/* Word-by-word reveal */}
              <blockquote className="text-3xl md:text-4xl lg:text-5xl font-semibold tracking-tight leading-[1.1] text-zinc-900 mb-12">
                {quoteWords.map((word, i) => (
                  <span key={i} className="inline-block overflow-hidden mr-[0.25em]">
                    <motion.span
                      className={`inline-block ${word === 'найцінніше' ? 'text-gradient' : ''}`}
                      initial={{ y: '100%', opacity: 0 }}
                      whileInView={{ y: 0, opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{
                        type: 'spring' as const,
                        stiffness: 60,
                        damping: 18,
                        delay: 0.3 + i * 0.04,
                      }}
                    >
                      {word}
                    </motion.span>
                  </span>
                ))}
              </blockquote>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ type: 'spring' as const, stiffness: 60, damping: 18, delay: 1.2 }}
                className="flex items-center gap-5"
              >
                <motion.div
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 1 }}
                  className="w-16 h-[2px] bg-rose-400 origin-left"
                />
                <div>
                  <p className="font-bold text-zinc-900 text-lg">Тетяна Срібна</p>
                  <p className="text-sm text-zinc-400">Директорка</p>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
