import React, { useCallback, useEffect, useRef, useState } from 'react';
import { PROFILE } from '../data/portfolioData';

const NAV_LINKS = [
  { name: 'Tentang', href: '#about' },
  { name: 'Pengalaman', href: '#experience' },
  { name: 'Project', href: '#projects' },
  { name: 'Sertifikat', href: '#certificates' },
  { name: 'Keahlian', href: '#skills' },
  { name: 'Kontak', href: '#contact' },
];

interface Props {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

export const Navbar: React.FC<Props> = ({ activeSection, onNavigate }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navGroupRef = useRef<HTMLDivElement>(null);
  const indicatorRef = useRef<HTMLSpanElement>(null);

  const syncIndicator = useCallback(() => {
    const group = navGroupRef.current;
    const indicator = indicatorRef.current;
    if (!group || !indicator) return;

    const activeLink = group.querySelector<HTMLAnchorElement>(`a[href="#${activeSection}"]`);
    if (activeLink) {
      indicator.style.transform = `translate3d(${activeLink.offsetLeft}px, 0, 0)`;
      indicator.style.width = `${activeLink.offsetWidth}px`;
      indicator.style.opacity = '1';
    } else {
      indicator.style.opacity = '0';
    }
  }, [activeSection]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    syncIndicator();
    window.addEventListener('resize', syncIndicator);
    document.fonts?.ready.then(syncIndicator);
    return () => window.removeEventListener('resize', syncIndicator);
  }, [syncIndicator]);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMenuOpen(false);
    onNavigate(href.slice(1));
  };

  return (
    <header className="fixed top-0 inset-x-0 z-50 pt-4 sm:pt-5 pointer-events-none">
      <div className="max-w-page mx-auto px-4 sm:px-6 flex items-center justify-between gap-4">
        <nav
          aria-label="Navigasi utama"
          className={`pointer-events-auto flex items-center gap-1 rounded-full border pl-5 pr-1.5 py-1.5 backdrop-blur-md transition-colors duration-300 ${
            scrolled
              ? 'border-ink/15 bg-paper/90 shadow-lg'
              : 'border-ink/10 bg-paper/70'
          }`}
        >
          <a
            href="#about"
            onClick={(e) => handleLinkClick(e, '#about')}
            className="font-bold tracking-tight min-h-11 flex items-center pr-3 text-ink hover:text-accent transition-colors"
          >
            Hafidz
          </a>

          <span className="hidden md:block w-px h-5 bg-ink/15 mr-2" aria-hidden="true" />

          <div ref={navGroupRef} className="relative hidden md:flex items-center">
            <span
              ref={indicatorRef}
              aria-hidden="true"
              className="absolute left-0 top-0 h-full rounded-full bg-ink/10 opacity-0 transition-[transform,width,opacity] duration-500 ease-[cubic-bezier(0.2,0.7,0.2,1)]"
            />
            {NAV_LINKS.map((item) => {
              const isActive = activeSection === item.href.slice(1);
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item.href)}
                  aria-current={isActive ? 'location' : undefined}
                  className={`relative px-3.5 min-h-11 flex items-center rounded-full text-sm font-medium transition-colors ${
                    isActive ? 'text-ink' : 'text-muted hover:text-ink'
                  }`}
                >
                  {item.name}
                </a>
              );
            })}
          </div>

          <button
            type="button"
            className="md:hidden min-h-11 px-4 rounded-full text-sm font-semibold bg-ink/10 text-ink cursor-pointer"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            {menuOpen ? 'Tutup' : 'Menu'}
          </button>
        </nav>

        <a
          href={`mailto:${PROFILE.email}`}
          className="pointer-events-auto hidden md:inline-flex items-center min-h-11 px-5 rounded-full bg-ink text-paper text-sm font-semibold transition-colors hover:bg-accent hover:text-on-accent"
        >
          Kirim email
        </a>
      </div>

      {menuOpen && (
        <div id="mobile-menu" className="md:hidden max-w-page mx-auto px-4 mt-2 pointer-events-auto">
          <ul className="rounded-3xl border border-ink/10 bg-paper/95 backdrop-blur-md p-2 shadow-2xl">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item.href)}
                  className="flex items-center min-h-12 px-4 rounded-2xl text-xl font-semibold text-ink hover:bg-ink/5"
                >
                  {item.name}
                </a>
              </li>
            ))}
            <li className="p-2 pt-3">
              <a
                href={`mailto:${PROFILE.email}`}
                className="flex items-center justify-center min-h-12 rounded-full bg-accent text-on-accent font-semibold"
              >
                Kirim email
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
};
