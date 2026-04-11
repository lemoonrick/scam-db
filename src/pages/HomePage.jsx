import HeroSection from '../components/sections/HeroSection';
import ScamGrid from '../components/sections/ScamGrid';
import SpotTheScam from '../components/sections/SpotTheScam';
import CommunityReports from '../components/sections/CommunityReports';
import LatestBlogs from '../components/sections/LatestBlogs';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ScamGrid showTitle={true} showSearch={false} limit={9} />
      <SpotTheScam />
      <CommunityReports />
      <LatestBlogs />
    </>
  );
}
