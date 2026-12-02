import { useState, useEffect, useCallback } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutFacts } from './components/AboutFacts';
import { ProjectsSection } from './components/ProjectsSection';
import { CertificatesSection } from './components/CertificatesSection';
import { SkillsSection } from './components/SkillsSection';
import { EducationSection } from './components/EducationSection';
import { ContactSection } from './components/ContactSection';
import { CertificateModal } from './components/CertificateModal';
import { DynamicToast } from './components/DynamicToast';
import { Starfield, LampLight } from './components/AmbientLayers';
import type { CertificateItem } from './data/portfolioData';

const SECTION_IDS = ['about', 'projects', 'certificates', 'skills', 'education', 'contact'];

export function App() {
  const [activeSection, setActiveSection] = useState<string>('about');
  const [selectedCertificate, setSelectedCertificate] = useState<CertificateItem | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const handleNotify = useCallback((msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage(null);
    }, 2500);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + 240;

      for (let i = SECTION_IDS.length - 1; i >= 0; i--) {
        const id = SECTION_IDS[i];
        const el = document.getElementById(id);
        if (el && scrollPos >= el.offsetTop) {
          setActiveSection(id === 'education' ? 'skills' : id);
          break;
        }
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen overflow-x-clip bg-paper text-ink">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-ink focus:text-paper focus:px-5 focus:py-3"
      >
        Lewati ke konten
      </a>

      {/* Ambient Parallax Starfield & Pointer Lamp Light */}
      <Starfield />
      <LampLight />

      {/* Toast Feedback */}
      <DynamicToast message={toastMessage} onClose={() => setToastMessage(null)} />

      {/* Sticky Floating Navigation Header */}
      <Navbar activeSection={activeSection} />

      {/* Scroll-Driven Interactive Hero */}
      <HeroSection />

      {/* Main Content Container */}
      <main id="main" className="relative max-w-page mx-auto px-4 sm:px-6">
        <AboutFacts />
        <ProjectsSection onNotify={handleNotify} />
        <CertificatesSection
          onInspect={(cert) => setSelectedCertificate(cert)}
          onNotify={handleNotify}
        />
        <SkillsSection />
        <EducationSection />
        <ContactSection onNotify={handleNotify} />
      </main>

      {/* HD Certificate Lightbox Modal */}
      <CertificateModal
        cert={selectedCertificate}
        onClose={() => setSelectedCertificate(null)}
      />
    </div>
  );
}

export default App;
