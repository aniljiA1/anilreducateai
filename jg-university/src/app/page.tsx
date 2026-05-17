import Navbar from '@/components/sections/Navbar'
import Hero from '@/components/sections/Hero'
import Stats from '@/components/sections/Stats'
import About from '@/components/sections/About'
import Programs from '@/components/sections/Programs'
import Strengths from '@/components/sections/Strengths'
import Campus from '@/components/sections/Campus'
import Partners from '@/components/sections/Partners'
import Testimonials from '@/components/sections/Testimonials'
import Leaders from '@/components/sections/Leaders'
import CTA from '@/components/sections/CTA'
import Footer from '@/components/sections/Footer'
import ScrollReveal from '@/components/ui/ScrollReveal'

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Stats />
      <About />
      <Programs />
      <Strengths />
      <Campus />
      <Partners />
      <Testimonials />
      <Leaders />
      <CTA />
      <Footer />
      <ScrollReveal />
    </main>
  )
}
