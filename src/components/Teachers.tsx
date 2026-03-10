import { motion } from 'framer-motion'

const teachers = [
  {
    name: 'Олександра Вітренко',
    subject: 'Математика',
    quote: 'Роблю математику зрозумілою навіть для гуманітаріїв.',
    img: 'atmo-teach-alex',
  },
  {
    name: 'Дмитро Корольов',
    subject: 'Фізика',
    quote: 'Кожен експеримент — маленьке відкриття.',
    img: 'atmo-teach-dmitry',
  },
  {
    name: 'Марина Ковальчук',
    subject: 'Англійська',
    quote: 'Мова — не правила, а спосіб мислення.',
    img: 'atmo-teach-marina',
  },
  {
    name: 'Артем Лисенко',
    subject: 'Історія',
    quote: 'Історія цікавіша за серіал, якщо знати як розповісти.',
    img: 'atmo-teach-artem',
  },
]

export default function Teachers() {
  return (
    <section id="teachers" className="py-28 md:py-36 bg-white overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ type: 'spring' as const, stiffness: 60, damping: 18 }}
          className="lg:pl-[4vw] mb-16"
        >
          <p className="text-rose-500 text-sm font-medium tracking-[0.2em] uppercase mb-4">Команда</p>
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-black tracking-[-0.03em] leading-[0.9]">
            Наші вчителі
          </h2>
        </motion.div>

        {/* Horizontal scroll feel on mobile, bento on desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.5fr] gap-4">
          {teachers.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ type: 'spring' as const, stiffness: 70, damping: 18, delay: i * 0.1 }}
              whileHover={{ y: -6, transition: { type: 'spring', stiffness: 300, damping: 20 } }}
              className={`relative rounded-3xl overflow-hidden group cursor-default ${
                i === 0 || i === 3 ? 'min-h-[440px]' : 'min-h-[400px]'
              } ${i === 1 ? 'sm:mt-8 lg:mt-16' : ''} ${i === 2 ? 'sm:mt-0 lg:mt-8' : ''}`}
            >
              <img
                src={`https://picsum.photos/seed/${t.img}/500/700`}
                alt=""
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/30 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500" />
              <div className="absolute inset-0 border border-white/5 rounded-3xl" />

              {/* Content slides up on hover */}
              <div className="absolute bottom-0 left-0 right-0 p-7 transition-transform duration-500 group-hover:-translate-y-2">
                <p className="text-rose-400 text-xs font-bold tracking-[0.15em] uppercase mb-2">{t.subject}</p>
                <h3 className="text-xl font-bold text-white mb-3">{t.name}</h3>
                <p className="text-zinc-400 text-sm leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                  "{t.quote}"
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
