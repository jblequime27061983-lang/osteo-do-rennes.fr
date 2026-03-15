import { Toaster } from 'sonner';
import { Navigation } from './components/Navigation';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { SoinsSection } from './components/SoinsSection';
import { DeroulementSection } from './components/DeroulementSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { AnimatedBackground } from './components/AnimatedBackground';

export default function App() {
  return (
    <div className="min-h-screen font-['Poppins',sans-serif] text-[#7A7A7A] relative overflow-hidden" style={{ backgroundColor: '#F9F7F4' }}>
      {/* Background animé avec cercles flottants */}
      <AnimatedBackground />
      
      {/* Contenu principal */}
      <div className="relative z-20" style={{ backgroundColor: 'transparent' }}>
        <Toaster 
          position="bottom-right" 
          richColors
          toastOptions={{
            style: {
              borderRadius: '1rem',
            },
          }}
        />
        <Navigation />
        <HeroSection />
        <AboutSection />
        <SoinsSection />
        <DeroulementSection />
        <TestimonialsSection />
        <ContactSection />
        <Footer />
      </div>
    </div>
  );
}