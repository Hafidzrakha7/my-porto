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
  const lenisRef = useRef<Lenis | null>(null);
  const navLockUntilRef = useRef<number>(0);

  const handleNotify = useCallback((msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage(null);
    }, 2500);
  }, []);

  const navigateToSection = useCallback((sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (!target) return;

    const mapped = sectionId === 'education' ? 'skills' : sectionId;
    setActiveSection(mapped);
    navLockUntilRef.current = performance.now() + 900;

    if (lenisRef.current) {
      lenisRef.current.scrollTo(sectionId === 'about' ? 0 : target, {
        offset: sectionId === 'about' ? 0 : -84,
      });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  // Lenis inertial smooth scrolling + top progress indicator + hash links
  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      wheelMultiplier: 0.95,
      autoRaf: true,
      prevent: (node) => !!node.closest('dialog'),
    });

    lenisRef.current = lenis;

    lenis.on('scroll', ({ progress }: { progress: number }) => {
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${Math.min(1, Math.max(0, progress))})`;
      }
    });

    // Release manual nav lock immediately if user manually scrolls with wheel/touch
    const releaseLock = () => {
      navLockUntilRef.current = 0;
    };
    window.addEventListener('wheel', releaseLock, { passive: true });
    window.addEventListener('touchstart', releaseLock, { passive: true });

    // Intercept any internal #anchor link (e.g. Hero "Lihat project", Footer "Kembali ke atas")
    const onAnchorClick = (e: MouseEvent) => {
      if (e.defaultPrevented) return;
      const anchor = (e.target as HTMLElement | null)?.closest<HTMLAnchorElement>('a[href^="#"]');
      if (!anchor) return;
      const hash = anchor.getAttribute('href')?.slice(1);
      if (!hash || !document.getElementById(hash)) return;
      e.preventDefault();
      navigateToSection(hash);
    };
    document.addEventListener('click', onAnchorClick);

    return () => {
      lenisRef.current = null;
      lenis.destroy();
      window.removeEventListener('wheel', releaseLock);
      window.removeEventListener('touchstart', releaseLock);
      document.removeEventListener('click', onAnchorClick);
    };
  }, [navigateToSection]);

  // Accurate document-relative scroll spy (immune to <main className="relative"> offsetParent)
  useEffect(() => {
    let offsets: { id: string; top: number }[] = [];

    const measure = () => {
      const scrollY = window.scrollY;
      offsets = SECTION_IDS.map((id) => {
        const el = document.getElementById(id);
        return {
          id,
          top: el ? el.getBoundingClientRect().top + scrollY : 0,
        };
      });
    };

    const handleScroll = () => {
      if (performance.now() < navLockUntilRef.current) return;

      const triggerY = window.scrollY + Math.min(260, window.innerHeight * 0.35);

      // If near the very bottom of the page, highlight Contact cleanly
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
        setActiveSection('contact');
        return;
      }

      let current = 'about';
      for (let i = offsets.length - 1; i >= 0; i--) {
        if (triggerY >= offsets[i].top) {
          current = offsets[i].id;
          break;
        }
      }
      setActiveSection(current === 'education' ? 'skills' : current);
    };

    measure();
    handleScroll();

    const ro = new ResizeObserver(() => {
      measure();
      handleScroll();
    });
    ro.observe(document.body);

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', measure);
    window.addEventListener('load', measure);

    return () => {
      ro.disconnect();
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', measure);
      window.removeEventListener('load', measure);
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
      <Navbar activeSection={activeSection} onNavigate={navigateToSection} />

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
