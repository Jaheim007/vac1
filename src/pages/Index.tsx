import HeroSection from "@/components/HeroSection";
import IntelligencesGrid from "@/components/IntelligencesGrid";
import ParticipantsSection from "@/components/ParticipantsSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <IntelligencesGrid />
      <ParticipantsSection />
      <Footer />
    </div>
  );
};

export default Index;
