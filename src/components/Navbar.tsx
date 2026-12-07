import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { NAV_LINKS, PORTFOLIO_PROFILE } from '../data/portfolio';

export function Navbar() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [isScrolled, setIsScrolled] = useState<boolean>(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((link) => link.id);
    const observers: IntersectionObserver[] = [];

    const handleIntersect = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersect, {
      rootMargin: '-35% 0px -50% 0px',
      threshold: 0.05,
    });

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        observer.observe(el);
      }
    });
    observers.push(observer);

    return () => {
      observers.forEach((obs) => obs.disconnect());
    };
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#F8F7F4]/92 backdrop-blur-md shadow-[0_4px_24px_-6px_rgba(23,36,58,0.08)] border-b border-[#17243A]/8'
          : 'bg-[#F8F7F4]/80 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      {/* Scroll progress indicator */}
      <motion.div
        style={{ scaleX }}
        className="h-[2.5px] bg-[#C49A55] origin-left w-full"
        aria-hidden="true"
      />

      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5 sm:px-8 lg:px-10"
      >
        {/* Brand Logo */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection('home');
          }}
          className="group flex items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C49A55] rounded-md"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#17243A] font-serif text-sm font-semibold tracking-wider text-[#F8F7F4] transition-colors group-hover:bg-[#C49A55] group-hover:text-[#17243A]">
            PS
          </span>
          <span className="font-serif text-base sm:text-lg font-semibold tracking-[0.12em] text-[#17243A]">
            {PORTFOLIO_PROFILE.brandMark}
          </span>
        </a>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(item.id);
                }}
                className={`relative px-3.5 py-2 text-sm font-medium transition-colors rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C49A55] ${
                  isActive
                    ? 'text-[#17243A]'
                    : 'text-[#777777] hover:text-[#17243A]'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                    className="absolute inset-x-3 -bottom-0.5 h-[2px] rounded-full bg-[#C49A55]"
                  />
                )}
              </a>
            );
          })}
        </div>

        {/* Highlighted CTA + Mobile Hamburger */}
        <div className="flex items-center gap-3">
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('contact');
            }}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[#17243A] px-5 py-2.5 text-sm font-medium text-[#F8F7F4] shadow-sm transition-all duration-200 hover:bg-[#C49A55] hover:text-[#17243A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C49A55]"
          >
            <span>Let&apos;s Connect</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex lg:hidden items-center justify-center rounded-xl border border-[#17243A]/15 bg-white p-2.5 text-[#17243A] transition-colors hover:border-[#C49A55] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C49A55]"
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.2 }}
          className="lg:hidden border-t border-[#17243A]/10 bg-[#FFFFFF] px-5 py-4 shadow-lg"
        >
          <div className="flex flex-col space-y-1">
            {NAV_LINKS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(item.id);
                  }}
                  className={`flex items-center justify-between rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#F8F7F4] text-[#17243A] font-semibold'
                      : 'text-[#777777] hover:bg-[#F8F7F4] hover:text-[#17243A]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="h-2 w-2 rounded-full bg-[#C49A55]" aria-hidden="true" />
                  )}
                </a>
              );
            })}
            <div className="pt-3">
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('contact');
                }}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#17243A] px-5 py-3 text-sm font-medium text-[#F8F7F4] transition-colors hover:bg-[#C49A55] hover:text-[#17243A]"
              >
                <span>Let&apos;s Connect</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </motion.div>
      )}
    </header>
  );
}
