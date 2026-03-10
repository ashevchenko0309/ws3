import { motion } from 'framer-motion'
import { Star, Quote } from 'lucide-react'

const reviews = [
  {
    name: 'Вікторія Мельник',
    role: 'Мама учня 7 класу',
    text: 'У сина нарешті з\'явився час на професійний спорт, а оцінки стали кращими, бо немає стресу. Дуже вдячна команді школи за атмосферу довіри.',
    avatar: 'atmo-r-rev1',
  },
  {
    name: 'Андрій Коваленко',
    role: 'Батько учениці 4 класу',
    text: 'Переїхали до Польщі, але донька продовжує навчатися за українською програмою. Перезарахування пройшло за 2 дні — без жодної черги.',
    avatar: 'atmo-r-rev2',
  },
  {
    name: 'Ірина Гончарук',
    role: 'Мама учня 10 класу',
    text: 'Син готується до НМТ у своєму темпі. Вчителі завжди на зв\'язку. Платформа працює навіть коли зникає світло — є записи всіх уроків.',
    avatar: 'atmo-r-rev3',
  },
]

export default function Testimonials() {
  return (
    <section className="py-28 md:py-36 bg-white overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ type: 'spring' as const, stiffness: 60, damping: 18 }}
          className="lg:pl-[4vw] mb-16"
        >
          <p className="text-rose-500 text-sm font-medium tracking-[0.2em] uppercase mb-4">Відгуки</p>
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-black tracking-[-0.03em] leading-[0.9]">
            Що кажуть батьки
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {reviews.map((r, i) => (
            <motion.div
              key={r.name}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ type: 'spring' as const, stiffness: 60, damping: 18, delay: i * 0.15 }}
              whileHover={{ y: -6, transition: { type: 'spring', stiffness: 300, damping: 20 } }}
              className={`bg-slate-50 border border-slate-200/80 rounded-3xl p-8 md:p-10 cursor-default group ${
                i === 1 ? 'md:mt-10' : ''
              } ${i === 2 ? 'md:mt-5' : ''}`}
            >
              <Quote className="w-8 h-8 text-rose-200 mb-6" strokeWidth={1} />

              <p className="text-zinc-700 text-lg leading-relaxed mb-8">"{r.text}"</p>

              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, j) => (
                  <Star key={j} className="w-4 h-4 text-rose-400 fill-rose-400" strokeWidth={0} />
                ))}
              </div>

              <div className="flex items-center gap-4 pt-6 border-t border-slate-200/60">
                <img
                  src={`https://picsum.photos/seed/${r.avatar}/100/100`}
                  alt=""
                  className="w-12 h-12 rounded-full object-cover ring-2 ring-white shadow-md"
                />
                <div>
                  <p className="font-bold text-zinc-900">{r.name}</p>
                  <p className="text-sm text-zinc-400">{r.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
