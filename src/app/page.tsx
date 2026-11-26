import Nav from '@/components/Nav'
import Hero from '@/components/Hero'
import TrustBar from '@/components/TrustBar'
import Services from '@/components/Services'
import Gallery from '@/components/Gallery'
import WhyUs from '@/components/WhyUs'
import Process from '@/components/Process'
import Testimonials from '@/components/Testimonials'
import About from '@/components/About'
import QuoteForm from '@/components/QuoteForm'
import Footer from '@/components/Footer'

export default function Page() {
  return (
    <>
      <Nav />
      <Hero />
      <TrustBar />
      <Services />
      <Gallery />
      <WhyUs />
      <Process />
      <Testimonials />
      <About />
      <QuoteForm />
      <Footer />
    </>
  )
}
