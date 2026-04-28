import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import ProgramsSection from "./components/ProgramsSection";
import TrainersSection from "./components/TrainersSection";
import ResultsSection from "./components/ResultsSection";
import TestimonialsSection from "./components/TestimonialsSection";
import MembershipPlansSection from "./components/MembershipPlansSection";
import Footer from "./components/Footer";
import CtaBanner from "./components/CtaBanner";
import ContactSection from "./components/ContactSection";
import ContactPopup from "./components/ContactPopup";
import WhatsAppButton from "./components/WhatsAppButton";

export default function Home() {
  return (
    <div
      className="flex flex-col min-h-screen"
      style={{ backgroundColor: "#131313" }}
    >
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <ProgramsSection />
        
        {/* First CTA Block */}
        <CtaBanner 
          headline="Stop Guessing. Start Growing." 
          subtext="Get a personalized 90-day roadmap engineered by our elite coaching staff." 
          buttonText="Claim Your Free Trial" 
        />

        <TrainersSection />
        <ResultsSection />
        <TestimonialsSection />
        <MembershipPlansSection />
        
        {/* Inline Contact Section */}
        <ContactSection />
        
        {/* Final Push CTA Block */}
        <CtaBanner 
          headline="Your Excuses End Here." 
          subtext="Join the ranks of the elite. Secure your spot before memberships cap out." 
          buttonText="Join Iron & Elite Today" 
        />

      </main>
      <Footer />
      
      {/* Global Popup for #join links */}
      <ContactPopup />
      <WhatsAppButton />
    </div>
  );
}
