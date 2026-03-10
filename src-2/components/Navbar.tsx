import { useState, useEffect } from 'react'
import { motion, AnimatePresence, useMotionValue, useSpring } from 'framer-motion'
import { Menu, X, GraduationCap } from 'lucide-react'

const navLinks = [
  { label: 'Переваги', href: '#freedoms' },
  { label: 'Процес', href: '#how-it-works' },
  { label: 'Вчителі', href: '#teachers' },
  { label: 'FAQ', href: '#faq' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  // Magnetic CTA button
  const btnX = useMotionValue(0)
  const btnY = useMotionValue(0)
  const springX = useSpring(btnX, { stiffness: 200, damping: 15 })
  const springY = useSpring(btnY, { stiffness: 200, damping: 15 })

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const cx = rect.left + rect.width / 2
    const cy = rect.top + rect.height / 2
    btnX.set((e.clientX - cx) * 0.25)
    btnY.set((e.clientY - cy) * 0.25)
  }
  const handleMouseLeave = () => { btnX.set(0); btnY.set(0) }

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: 'spring' as const, stiffness: 60, damping: 18, delay: 1.2 }}
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-700 ${
        scrolled
          ? 'bg-zinc-950/60 backdrop-blur-2xl border-b border-white/[0.03]'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20 flex items-center justify-between h-20 md:h-24">
        <a href="#" className="flex items-center gap-3 group">
          <div className="w-10 h-10 bg-rose-500 rounded-2xl flex items-center justify-center transition-transform duration-500 group-hover:rotate-12">
            <GraduationCap className="w-5 h-5 text-white" strokeWidth={1.5} />
          </div>
          <span className="text-lg font-bold tracking-tight text-white hidden sm:block">Атмосферна</span>
        </a>

        <div className="hidden lg:flex items-center gap-10">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-zinc-500 hover:text-white transition-colors duration-500 relative group"
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-rose-500 transition-all duration-500 group-hover:w-full" />
            </a>
          ))}
          <motion.a
            href="#cta"
            style={{ x: springX, y: springY }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="bg-rose-500 text-white text-sm font-semibold px-6 py-3 rounded-2xl transition-shadow duration-500 hover:shadow-[0_0_40px_rgba(244,63,94,0.3)] active:scale-[0.97]"
          >
            Спробувати
          </motion.a>
        </div>

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden w-10 h-10 flex items-center justify-center text-white cursor-pointer"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ type: 'spring' as const, stiffness: 150, damping: 22 }}
            className="lg:hidden bg-zinc-950/95 backdrop-blur-2xl overflow-hidden"
          >
            <div className="px-6 pb-8 pt-4 space-y-2">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.07 }}
                  className="block text-2xl font-bold text-white py-3"
                >
                  {link.label}
                </motion.a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}
