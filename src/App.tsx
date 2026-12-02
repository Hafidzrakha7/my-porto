import { useState, useEffect, useCallback, useRef } from 'react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutFacts } from './components/AboutFacts';
import { ExperienceSection } from './components/ExperienceSection';
import { ProjectsSection } from './components/ProjectsSection';
import { CertificatesSection } from './components/CertificatesSection';
import { SkillsSection } from './components/SkillsSection';
import { EducationSection } from './components/EducationSection';
import { ContactSection } from './components/ContactSection';
import { CertificateModal } from './components/CertificateModal';
import { DynamicToast } from './components/DynamicToast';
import { Starfield, LampLight } from './components/AmbientLayers';
import type { CertificateItem } from './data/portfolioData';

const SECTION_IDS = ['about', 'experience', 'projects', 'certificates', 'skills', 'education', 'contact'];

export function App() {
  const [activeSection, setActiveSection] = useState<string>('about');
  const [selectedCertificate, setSelectedCertificate] = useState<CertificateItem | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  const handleNotify = useCallback((msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage(null);
    }, 2500);
  }, []);

  // Lenis inertial smooth scrolling + top progress indicator
  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      wheelMultiplier: 0.95,
      autoRaf: true,
      anchors: {
        offset: -84,
      },
      prevent: (node) => !!node.closest('dialog'),
    });

    lenis.on('scroll', ({ progress }: { progress: number }) => {
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${Math.min(1, Math.max(0, progress))})`;
      }
    });

    return () => {
      lenis.destroy();
    };
  }, []);

  // Scroll spy (cached section offsets on resize)
  useEffect(() => {
    let offsets: { id: string; top: number }[] = [];

    const measure = () => {
      offsets = SECTION_IDS.map((id) => {
        const el = document.getElementById(id);
        return { id, top: el ? el.offsetTop : 0 };
      });
    };

    const handleScroll = () => {
      const scrollPos = window.scrollY + 240;
      for (let i = offsets.length - 1; i >= 0; i--) {
        if (scrollPos >= offsets[i].top) {
          const id = offsets[i].id;
          setActiveSection(id === 'education' ? 'skills' : id);
          break;
        }
      }
    };

    measure();
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', measure);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', measure);
    };
  }, []);

  return (
    <div className="min-h-screen overflow-x-clip bg-paper text-ink">
      {/* Hairline Smooth Scroll Progress Indicator */}
      <div
        ref={progressBarRef}
        aria-hidden="true"
        className="fixed top-0 inset-x-0 z-[60] h-[2px] origin-left bg-accent/85 pointer-events-none will-change-transform"
        style={{ transform: 'scaleX(0)' }}
      />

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
        <ExperienceSection />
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
