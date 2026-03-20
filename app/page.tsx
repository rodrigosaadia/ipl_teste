import Navbar from '@/components/layout/Navbar'
import Hero from '@/components/sections/Hero'
import About from '@/components/sections/About'
import Showcase from '@/components/sections/Showcase'
import Quote from '@/components/sections/Quote'
import PeopleGallery from '@/components/sections/PeopleGallery'
import Calculator from '@/components/sections/Calculator'
import ParallaxDivider from '@/components/ui/ParallaxDivider'
import Footer from '@/components/layout/Footer'

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />

      {/* Aerial Amazon river — parallax divider */}
      <ParallaxDivider
        src="/images/river2.jpg"
        alt="Aerial view of the Amazon river winding through the rainforest"
        height="h-[50vh]"
        overlay="bg-deep/30"
      />

      <Showcase />

      <Quote
        text="Man did not weave the web of life — he is merely a strand in it. Whatever he does to the web, he does to himself."
        attribution="Ancient Wisdom"
      />

      <PeopleGallery />

      <Calculator />

      {/* Sunset river — parallax quote */}
      <ParallaxDivider
        src="/images/river.jpg"
        alt="Dramatic sunset over the Amazon river"
        height="h-[60vh]"
        overlay="bg-deep/50"
      >
        <Quote
          text="Profit is what we gain individually. Value is what we weave together."
          attribution="Accounting for Life"
          variant="image"
        />
      </ParallaxDivider>

      <Footer />
    </>
  )
}
