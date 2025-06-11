import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import HeroSection from '@/components/sections/HeroSection';
import AboutSection from '@/components/sections/AboutSection';
import PillarsSection from '@/components/sections/PillarsSection';
import ExplorationSection from '@/components/sections/ExplorationSection';
import HowToHelpSection from '@/components/sections/HowToHelpSection';
import TestimonialsSection from '@/components/sections/TestimonialsSection';
import GrantProposalSection from '@/components/sections/GrantProposalSection';

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <AboutSection />
        <PillarsSection />
        <ExplorationSection />
        <HowToHelpSection />
        <TestimonialsSection />
        <GrantProposalSection />
      </main>
      <Footer />
    </>
  );
}
