import { GraduationCap, Phone, Mail, MapPin } from 'lucide-react'

const links = {
  school: [
    { label: 'Про школу', href: '#' },
    { label: 'Вчителі', href: '#teachers' },
    { label: 'Відгуки', href: '#' },
    { label: 'Блог', href: '#' },
  ],
  parents: [
    { label: 'Як перевестися', href: '#faq' },
    { label: 'Ціни', href: '#' },
    { label: 'FAQ', href: '#faq' },
    { label: 'Контакти', href: '#' },
  ],
}

export default function Footer() {
  return (
    <footer className="bg-zinc-950 border-t border-zinc-800/60">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2.5 mb-5">
              <div className="w-9 h-9 bg-rose-500 rounded-xl flex items-center justify-center">
                <GraduationCap className="w-5 h-5 text-white" strokeWidth={1.5} />
              </div>
              <span className="text-lg font-bold tracking-tight text-white">Атмосферна</span>
            </div>
            <p className="text-zinc-500 text-sm leading-relaxed mb-6">
              Онлайн-освіта для дітей 1–11 класів. Ліцензія МОН, державний атестат.
            </p>
            <div className="space-y-2.5">
              <a href="tel:+380441234567" className="flex items-center gap-2.5 text-zinc-400 text-sm hover:text-white transition-colors">
                <Phone className="w-4 h-4" strokeWidth={1.5} />
                +380 (44) 123-45-67
              </a>
              <a href="mailto:info@atmoschool.ua" className="flex items-center gap-2.5 text-zinc-400 text-sm hover:text-white transition-colors">
                <Mail className="w-4 h-4" strokeWidth={1.5} />
                info@atmoschool.ua
              </a>
              <div className="flex items-center gap-2.5 text-zinc-400 text-sm">
                <MapPin className="w-4 h-4" strokeWidth={1.5} />
                Київ, Україна
              </div>
            </div>
          </div>

          {/* School links */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Школа</h4>
            <ul className="space-y-2.5">
              {links.school.map((l) => (
                <li key={l.label}>
                  <a href={l.href} className="text-zinc-400 text-sm hover:text-white transition-colors">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Parents links */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Батькам</h4>
            <ul className="space-y-2.5">
              {links.parents.map((l) => (
                <li key={l.label}>
                  <a href={l.href} className="text-zinc-400 text-sm hover:text-white transition-colors">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* CTA block */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Почніть сьогодні</h4>
            <p className="text-zinc-500 text-sm leading-relaxed mb-5">
              14 днів безкоштовного доступу. Без зобов'язань.
            </p>
            <a
              href="#cta"
              className="inline-block bg-rose-500 text-white text-sm font-semibold px-6 py-3 rounded-xl transition-all duration-300 hover:-translate-y-[1px] hover:bg-rose-600 active:scale-[0.98]"
            >
              Спробувати безкоштовно
            </a>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-zinc-800/60">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 py-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-zinc-600 text-xs">Атмосферна Школа. Усі права захищені.</p>
          <div className="flex gap-6">
            <a href="#" className="text-zinc-600 text-xs hover:text-zinc-400 transition-colors">Політика конфіденційності</a>
            <a href="#" className="text-zinc-600 text-xs hover:text-zinc-400 transition-colors">Договір оферти</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
