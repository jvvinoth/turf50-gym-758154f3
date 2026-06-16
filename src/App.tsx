import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import HowItWorksSection from './components/HowItWorksSection';
import OfferingsSection from './components/OfferingsSection';
import ProofSection from './components/ProofSection';
import CTABanner from './components/CTABanner';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-background font-body">
      <Navbar />
      <main>
        <HeroSection />
        <HowItWorksSection />
        <OfferingsSection />
        <ProofSection />
        <CTABanner />
      </main>
      <Footer />
    </div>
  );
}

export default App;
