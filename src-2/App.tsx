import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import DirectorWord from './components/DirectorWord'
import Freedoms from './components/Freedoms'
import HowItWorks from './components/HowItWorks'
import Teachers from './components/Teachers'
import ForWhom from './components/ForWhom'
import ParentsFears from './components/ParentsFears'
import Stats from './components/Stats'
import Testimonials from './components/Testimonials'
import FAQ from './components/FAQ'
import FinalCTA from './components/FinalCTA'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="bg-zinc-950 text-zinc-800 antialiased overflow-x-hidden noise-overlay">
      <Navbar />
      <Hero />
      <Marquee />
      <DirectorWord />
      <Freedoms />
      <HowItWorks />
      <Teachers />
      <ForWhom />
      <ParentsFears />
      <Stats />
      <Testimonials />
      <FAQ />
      <FinalCTA />
      <Footer />
    </div>
  )
}
