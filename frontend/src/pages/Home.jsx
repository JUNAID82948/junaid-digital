import HeroSection from '../components/home/HeroSection.jsx'
import IntroductionSection from '../components/home/IntroductionSection.jsx'
import ServicesPreview from '../components/home/ServicesPreview.jsx'
import FeaturedProjects from '../components/home/FeaturedProjects.jsx'
import HomeCTA from '../components/home/HomeCTA.jsx'

function Home() {
  return (
    <>
      <HeroSection />
      <IntroductionSection />
      <ServicesPreview />
      <FeaturedProjects />
      <HomeCTA />
    </>
  )
}

export default Home
