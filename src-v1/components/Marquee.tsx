export default function Marquee() {
  const items = [
    'Офіційна ліцензія МОН',
    'Державний атестат',
    '24/7 доступ',
    '60 000+ учнів',
    '39 країн',
    'Без розкладу',
    'Без кордонів',
    '14 днів безкоштовно',
  ]

  const repeated = [...items, ...items]

  return (
    <div className="bg-rose-500 py-4 overflow-hidden select-none">
      <div className="animate-marquee flex gap-8 whitespace-nowrap w-max">
        {repeated.map((item, i) => (
          <span key={i} className="flex items-center gap-8">
            <span className="text-sm md:text-base font-semibold text-white tracking-wide uppercase">
              {item}
            </span>
            <svg className="w-2 h-2 text-rose-300" fill="currentColor" viewBox="0 0 8 8">
              <circle cx="4" cy="4" r="4" />
            </svg>
          </span>
        ))}
      </div>
    </div>
  )
}
