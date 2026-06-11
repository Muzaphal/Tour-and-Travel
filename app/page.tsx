import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import Destinations from '@/components/Destinations'
import Packages from '@/components/Packages'
import WhyUs from '@/components/WhyUs'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main className="overflow-x-hidden">
      <Navbar />
      <Hero />
      <div id="destinations">
        <Destinations />
      </div>
      <div id="packages">
        <Packages />
      </div>
      <div id="why-us">
        <WhyUs />
      </div>
      <div id="contact">
        <Contact />
      </div>
      <Footer />
    </main>
  )
}