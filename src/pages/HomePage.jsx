import HeroSection from '../components/sections/HeroSection'
import ScamGrid from '../components/sections/ScamGrid'
import SpotTheScam from '../components/sections/SpotTheScam'
import LatestBlogs from '../components/sections/LatestBlogs'

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ScamGrid showTitle={true} showSearch={false} />
      <SpotTheScam />
      <LatestBlogs />
    </>
  )
}
