import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'

const faqs = [
  {
    q: 'Що робити, якщо вимкнули світло?',
    a: 'Усі уроки доступні 24/7 у записі. Вчіться коли зручно — зранку, вдень чи ввечері. Платформа адаптована до реалій блекаутів.',
  },
  {
    q: 'Чи можна перевестися посеред року?',
    a: 'Так, переведення займає лише 2 дні і проходить повністю онлайн. Жодних черг та бюрократії.',
  },
  {
    q: 'Як проходить фізкультура?',
    a: 'Творчі відео-завдання замість нудних нормативів. Дитина обирає активність, яка їй до вподоби.',
  },
  {
    q: 'Який документ отримує випускник?',
    a: 'Державний атестат встановленого зразка. Ми маємо ліцензію МОН — все офіційно та легально.',
  },
  {
    q: 'Скільки часу на день займає навчання?',
    a: 'В середньому 3-4 години на день. Уроки по 15-20 хвилин, решта — практика та завдання у зручному темпі.',
  },
]

function AccordionItem({ q, a, isOpen, onClick }: { q: string; a: string; isOpen: boolean; onClick: () => void }) {
  return (
    <div className="border-b border-slate-200/80 last:border-b-0">
      <button
        onClick={onClick}
        className="w-full flex items-center justify-between py-6 text-left group cursor-pointer"
      >
        <span className="text-base md:text-lg font-semibold text-zinc-800 pr-8 group-hover:text-rose-500 transition-colors duration-300">
          {q}
        </span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ type: 'spring', stiffness: 200, damping: 25 }}
        >
          <ChevronDown className="w-5 h-5 text-zinc-400 flex-shrink-0" strokeWidth={1.5} />
        </motion.div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 200, damping: 30 }}
            className="overflow-hidden"
          >
            <p className="text-slate-500 leading-relaxed pb-6 pr-12">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section id="faq" className="py-24 md:py-32 bg-white">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left: heading (DV=8) */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ type: 'spring', stiffness: 80, damping: 20 }}
            className="lg:col-span-4 lg:pl-[2vw]"
          >
            <p className="text-rose-500 text-sm font-medium tracking-widest uppercase mb-3">Питання</p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tighter leading-[0.95]">
              Часті<br />запитання
            </h2>
            <p className="text-slate-500 mt-4 leading-relaxed">
              Не знайшли відповіді? Напишіть нам — відповімо протягом години.
            </p>
          </motion.div>

          {/* Right: accordion */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ type: 'spring', stiffness: 80, damping: 20, delay: 0.1 }}
            className="lg:col-span-7 lg:col-start-6"
          >
            {faqs.map((faq, i) => (
              <AccordionItem
                key={i}
                q={faq.q}
                a={faq.a}
                isOpen={openIndex === i}
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
              />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
