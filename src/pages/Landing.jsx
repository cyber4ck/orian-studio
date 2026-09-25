import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'
import Hero from '../sections/Hero.jsx'
import Ticker from '../sections/Ticker.jsx'
import Features from '../sections/Features.jsx'
import Toolchains from '../sections/Toolchains.jsx'
import ArcOSShowcase from '../sections/ArcOSShowcase.jsx'
import Comparison from '../sections/Comparison.jsx'
import FinalCTA from '../sections/FinalCTA.jsx'

export default function Landing() {
  return (
    <div className="bg-paper">
      <Navbar />
      <main>
        <Hero />
        <Ticker />
        <Features />
        <Toolchains />
        <ArcOSShowcase />
        <Comparison />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  )
}
