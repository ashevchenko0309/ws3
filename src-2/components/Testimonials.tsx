import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

const reviews = [
  { name: 'Вікторія Мельник', role: 'Мама, 7 клас', text: 'У сина з\'явився час на спорт, а оцінки кращі, бо немає стресу.', avatar: 'atmo-v4-r1' },
  { name: 'Андрій Коваленко', role: 'Батько, 4 клас', text: 'Переїхали за кордон — донька вчиться за українською програмою без проблем.', avatar: 'atmo-v4-r2' },
  { name: 'Ірина Гончарук', role: 'Мама, 10 клас', text: 'Син готується до НМТ у своєму темпі. Вчителі завжди доступні.', avatar: 'atmo-v4-r3' },
]

export default function Testimonials() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const x = useTransform(scrollYProgress, [0, 1], ['10%', '-5%'])

  return (
    <section ref={ref} className="py-40 md:py-56 bg-zinc-950 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20 mb-20 md:mb-32">
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ type: 'spring' as const, stiffness: 40, damping: 15 }}
          className="lg:pl-[20vw]"
        >
          <p className="text-rose-400 text-xs tracking-[0.3em] uppercase mb-8">Відгуки</p>
          <h2 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-[-0.05em] leading-[0.85] text-white">
            Батьки кажуть
          </h2>
        </motion.div>
      </div>

      {/* Horizontal scroll parallax cards */}
      <motion.div style={{ x }} className="flex gap-8 pl-6 md:pl-20 pr-20">
        {reviews.map((r, i) => (
          <motion.div
            key={r.name}
            initial={{ opacity: 0, y: 60, rotate: (i - 1) * 2 }}
            whileInView={{ opacity: 1, y: 0, rotate: (i - 1) * 1 }}
            viewport={{ once: true }}
            transition={{ type: 'spring' as const, stiffness: 40, damping: 15, delay: i * 0.1 }}
            whileHover={{ rotate: 0, y: -10, scale: 1.02, transition: { type: 'spring', stiffness: 300, damping: 20 } }}
            className="flex-shrink-0 w-[350px] md:w-[450px] bg-white/[0.03] backdrop-blur-sm border border-white/[0.05] rounded-3xl p-10 md:p-12 cursor-default"
          >
            <p className="text-2xl md:text-3xl font-medium text-white leading-snug mb-10 tracking-tight">
              "{r.text}"
            </p>
            <div className="flex items-center gap-4">
              <img
                src={`https://picsum.photos/seed/${r.avatar}/100/100`}
                alt=""
                className="w-14 h-14 rounded-full object-cover ring-2 ring-white/10"
              />
              <div>
                <p className="font-bold text-white">{r.name}</p>
                <p className="text-sm text-zinc-500">{r.role}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}
