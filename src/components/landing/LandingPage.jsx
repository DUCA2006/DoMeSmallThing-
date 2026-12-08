import HeroSection from './HeroSection';
import HowItWorks from './HowItWorks';
import SupportAmounts from './SupportAmounts';
import FeatureGrid from './FeatureGrid';
import FinalCTA from './FinalCTA';
import '../../styles/landing.css';

export default function LandingPage() {
  return (
    <div className="landing">
      <HeroSection />
      <HowItWorks />
      <SupportAmounts />
      <FeatureGrid />
      <FinalCTA />
    </div>
  );
}
