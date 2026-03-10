import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus } from 'lucide-react'

const faqs = [
  { q: 'Що робити, якщо вимкнули світло?', a: 'Усі уроки доступні 24/7 у записі. Вчіться коли зручно.' },
  { q: 'Чи можна перевестися посеред року?', a: 'Так, за 2 дні повністю онлайн. Без черг та бюрократії.' },
  { q: 'Як проходить фізкультура?', a: 'Творчі відео-завдання. Дитина обирає активність до вподоби.' },
  { q: 'Який документ отримує випускник?', a: 'Державний атестат встановленого зразка. Ліцензія МОН.' },
  { q: 'Скільки часу займає навчання?', a: '3-4 години на день. Уроки по 15-20 хвилин, решта — практика.' },
]

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section id="faq" className="py-40 md:py-56 bg-white">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-20">
          {/* Heading — far left (DV=10) */}
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ type: 'spring' as const, stiffness: 40, damping: 15 }}
            className="lg:col-span-4"
          >
            <p className="text-rose-500 text-xs tracking-[0.3em] uppercase mb-8">Питання</p>
            <h2 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-[-0.05em] leading-[0.85] mb-8">
              FAQ
            </h2>
            <p className="text-zinc-400 text-lg leading-relaxed">
              Не знайшли відповіді? Ми відповімо за годину.
            </p>
          </motion.div>

          {/* Accordion — right */}
          <div className="lg:col-span-7 lg:col-start-6">
            {faqs.map((faq, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ type: 'spring' as const, stiffness: 80, damping: 18, delay: i * 0.06 }}
                className="border-b border-slate-100 last:border-b-0"
              >
                <button
                  onClick={() => setOpen(open === i ? null : i)}
                  className="w-full flex items-center justify-between py-8 text-left group cursor-pointer"
                >
                  <span className="text-lg md:text-xl font-semibold text-zinc-800 pr-8 group-hover:text-rose-500 transition-colors duration-500">
                    {faq.q}
                  </span>
                  <motion.div
                    animate={{ rotate: open === i ? 45 : 0 }}
                    transition={{ type: 'spring' as const, stiffness: 200, damping: 20 }}
                    className="flex-shrink-0"
                  >
                    <Plus className="w-5 h-5 text-zinc-400" strokeWidth={1.5} />
                  </motion.div>
                </button>
                <AnimatePresence>
                  {open === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ type: 'spring' as const, stiffness: 150, damping: 25 }}
                      className="overflow-hidden"
                    >
                      <p className="text-zinc-400 text-lg leading-relaxed pb-8 pr-16">{faq.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
