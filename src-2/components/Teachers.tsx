import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

const teachers = [
  { name: 'Олександра Вітренко', subject: 'Математика', quote: 'Роблю математику зрозумілою навіть для гуманітаріїв.', img: 'atmo-v4-t1' },
  { name: 'Дмитро Корольов', subject: 'Фізика', quote: 'Кожен експеримент — маленьке відкриття.', img: 'atmo-v4-t2' },
  { name: 'Марина Ковальчук', subject: 'Англійська', quote: 'Мова — спосіб мислення.', img: 'atmo-v4-t3' },
  { name: 'Артем Лисенко', subject: 'Історія', quote: 'Історія цікавіша за серіал.', img: 'atmo-v4-t4' },
]

export default function Teachers() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const x = useTransform(scrollYProgress, [0, 1], ['5%', '-15%'])

  return (
    <section ref={ref} id="teachers" className="py-40 md:py-56 bg-slate-50 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20 mb-20 md:mb-32">
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ type: 'spring' as const, stiffness: 40, damping: 15 }}
        >
          <p className="text-rose-500 text-xs tracking-[0.3em] uppercase mb-8">Команда</p>
          <h2 className="text-5xl md:text-7xl lg:text-[9rem] font-black tracking-[-0.05em] leading-[0.85]">
            Вчителі
          </h2>
        </motion.div>
      </div>

      {/* Horizontal scroll on scroll (MI=10) */}
      <motion.div
        style={{ x }}
        className="flex gap-6 pl-6 md:pl-20 pr-20"
      >
        {teachers.map((t, i) => (
          <motion.div
            key={t.name}
            initial={{ opacity: 0, y: 60, rotate: i % 2 === 0 ? -2 : 2 }}
            whileInView={{ opacity: 1, y: 0, rotate: i % 2 === 0 ? -1 : 1 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ type: 'spring' as const, stiffness: 50, damping: 15, delay: i * 0.1 }}
            whileHover={{ rotate: 0, y: -10, transition: { type: 'spring', stiffness: 300, damping: 20 } }}
            className="flex-shrink-0 w-[320px] md:w-[400px] relative rounded-3xl overflow-hidden group cursor-default"
          >
            <div className="aspect-[3/4] relative">
              <img
                src={`https://picsum.photos/seed/${t.img}/500/700`}
                alt=""
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent opacity-70 group-hover:opacity-90 transition-opacity duration-700" />
              <div className="absolute inset-0 border border-white/5 rounded-3xl" />

              <div className="absolute bottom-0 left-0 right-0 p-8 transition-transform duration-700 group-hover:-translate-y-3">
                <p className="text-rose-400 text-xs font-bold tracking-[0.2em] uppercase mb-2">{t.subject}</p>
                <h3 className="text-2xl font-bold text-white mb-3">{t.name}</h3>
                <p className="text-zinc-400 text-sm leading-relaxed opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-700 delay-100">
                  "{t.quote}"
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}
