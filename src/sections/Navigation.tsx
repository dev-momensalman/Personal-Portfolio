import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Menu,
  X,
  Eye,
  ArrowUpRight,
  Mail,
  LayoutGrid,
  Smartphone,
  Code2,
  History,
  MessageCircle,
} from 'lucide-react';
import { NAV_LINKS, MOBILE_BOTTOM_TABS, SITE_INFO } from '../data/portfolioData';

const bottomTabIcons = {
  home: LayoutGrid,
  projects: Smartphone,
  skills: Code2,
  experience: History,
  contact: MessageCircle,
} as const;

interface NavigationProps {
  onOpenCvPreview: () => void;
}

export default function Navigation({ onOpenCvPreview }: NavigationProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const tickingRef = useRef(false);

  useEffect(() => {
    const updateActiveState = () => {
      setIsScrolled(window.scrollY > 32);

      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 80;

      if (nearBottom) {
        setActiveSection('contact');
        tickingRef.current = false;
        return;
      }

      const sectionIds = NAV_LINKS.map((link) => link.id);
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 160) {
            setActiveSection(sectionIds[i]);
            break;
          }
        }
      }

      tickingRef.current = false;
    };

    const handleScroll = () => {
      if (!tickingRef.current) {
        tickingRef.current = true;
        window.requestAnimationFrame(updateActiveState);
      }
    };

    updateActiveState();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 pt-safe transition-all duration-300 ${
          isScrolled
            ? 'bg-background/90 backdrop-blur-xl border-b border-outline-variant/60 shadow-terra'
            : 'bg-background/75 backdrop-blur-md border-b border-outline-variant/30'
        }`}
      >
        <div className="h-16 sm:h-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 flex items-center justify-between gap-3">
          {/* Brand Logo / Monogram */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('#home');
            }}
            className="flex items-center gap-2.5 sm:gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-xl p-1 transition-transform duration-200 hover:scale-[1.01] shrink-0"
          >
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-primary text-white flex items-center justify-center font-display text-base sm:text-lg font-bold shadow-[0_3px_10px_rgba(74,124,89,0.28)] group-hover:bg-primary-dark group-hover:rotate-6 transition-all duration-300">
              {SITE_INFO.shortLogo}
            </div>
            <div className="flex flex-col text-left">
              <div className="flex items-center gap-2">
                <span className="font-headline text-sm sm:text-base font-bold tracking-tight text-on-surface leading-tight group-hover:text-primary transition-colors">
                  {SITE_INFO.name}
                </span>
                <span className="sm:hidden inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-primary-fixed text-on-primary-fixed text-[10px] font-label font-bold uppercase tracking-wide">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                  Available
                </span>
              </div>
              <span className="font-label text-[10px] sm:text-[11px] font-semibold tracking-wider text-primary uppercase leading-none mt-0.5">
                {SITE_INFO.role}
              </span>
            </div>
          </a>

          {/* Desktop Centered Floating Pill Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-0.5 xl:gap-1 bg-surface-container-low/90 border border-outline-variant/50 px-2.5 py-1.5 rounded-full shadow-xs"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(link.href);
                  }}
                  className={`relative px-2.5 xl:px-3.5 py-1.5 rounded-full text-xs xl:text-sm transition-colors duration-200 ${
                    isActive
                      ? 'text-primary font-bold'
                      : 'text-on-surface-variant font-medium hover:text-primary'
                  }`}
                >
                  <span className="relative z-10">{link.name}</span>
                  {isActive && (
                    <motion.span
                      layoutId="activeDesktopNav"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-surface-container-lowest shadow-xs border border-outline-variant/40"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right CTA & Mobile Toggle */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            <motion.a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('#contact');
              }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 400, damping: 25 }}
              className="btn-shimmer hidden sm:inline-flex items-center justify-center gap-1.5 px-4 lg:px-5 py-2 lg:py-2.5 rounded-full bg-primary hover:bg-primary-dark text-white font-label text-xs lg:text-sm font-bold shadow-[0_4px_14px_rgba(74,124,89,0.25)] transition-colors group"
            >
              <span>Hire Me</span>
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </motion.a>

            <a
              href={`mailto:${SITE_INFO.email}`}
              aria-label="Send Direct Email"
              title={`Email: ${SITE_INFO.email}`}
              className="hidden sm:flex w-9 h-9 rounded-full bg-primary-container text-on-primary-container items-center justify-center hover:bg-primary hover:text-white hover:scale-105 active:scale-95 transition-all shadow-xs"
            >
              <Mail className="w-4 h-4" />
            </a>

            <motion.button
              type="button"
              onClick={onOpenCvPreview}
              aria-label="Quick CV Overview"
              title="Quick CV Overview"
              whileHover={{ scale: 1.07 }}
              whileTap={{ scale: 0.94 }}
              transition={{ type: 'spring', stiffness: 400, damping: 24 }}
              className="w-10 h-10 sm:w-9 sm:h-9 rounded-full bg-surface-container-low border border-outline-variant/70 hover:border-primary text-primary hover:bg-primary hover:text-white flex items-center justify-center shadow-xs transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <Eye className="w-4 h-4" />
            </motion.button>

            <button
              type="button"
              aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isMobileMenuOpen}
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              className="lg:hidden w-10 h-10 flex items-center justify-center rounded-full bg-surface-container-low border border-outline-variant/60 text-on-surface hover:text-primary hover:border-primary/50 active:scale-95 transition-all"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 lg:hidden"
          >
            <div
              className="absolute inset-0 bg-inverse-surface/40 backdrop-blur-sm"
              onClick={() => setIsMobileMenuOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, y: -16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -16, scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 320, damping: 28 }}
              className="relative top-20 mx-4 p-5 rounded-2xl bg-surface-container-lowest border border-outline-variant/70 shadow-xl"
            >
              <div className="grid grid-cols-2 gap-2">
                {NAV_LINKS.map((link, index) => {
                  const isActive = activeSection === link.id;
                  return (
                    <motion.a
                      key={link.id}
                      href={link.href}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.03 }}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToSection(link.href);
                      }}
                      className={`px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                        isActive
                          ? 'bg-primary-container text-on-primary-container border border-primary/20'
                          : 'bg-surface-container-low/70 text-on-surface-variant hover:text-primary hover:bg-surface-container'
                      }`}
                    >
                      {link.name}
                    </motion.a>
                  );
                })}
              </div>

              <div className="mt-4 pt-4 border-t border-outline-variant/50 flex gap-2.5">
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('#contact');
                  }}
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-primary text-white font-label text-sm font-bold shadow-sm"
                >
                  <span>Hire Me</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <div className="flex-1 flex items-stretch rounded-xl bg-surface-container-low border border-outline-variant/70 overflow-hidden">
                  <a
                    href={SITE_INFO.cvUrl}
                    download="Momen_Salman_CV.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center px-3 py-3 text-on-surface font-label text-sm font-bold hover:text-primary transition-colors"
                  >
                    Download CV
                  </a>
                  <span className="w-px self-stretch my-2 bg-outline-variant/70" aria-hidden="true" />
                  <button
                    type="button"
                    aria-label="Quick CV Overview"
                    title="Quick CV Overview"
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      onOpenCvPreview();
                    }}
                    className="px-3.5 flex items-center justify-center bg-primary-container/45 hover:bg-primary text-primary hover:text-white transition-colors"
                  >
                    <Eye className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Bottom Tab Bar (Stitch Mobile Edition Pattern) */}
      <nav
        aria-label="Mobile quick navigation"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 pb-safe bg-background/92 backdrop-blur-xl border-t border-outline-variant/60 shadow-[0_-4px_20px_rgba(46,50,48,0.06)]"
      >
        <div className="flex items-center justify-around h-14 px-2">
          {MOBILE_BOTTOM_TABS.map((tab) => {
            const Icon = bottomTabIcons[tab.id as keyof typeof bottomTabIcons];
            const isActive = tab.matchIds.includes(activeSection);
            return (
              <a
                key={tab.id}
                href={tab.href}
                aria-current={isActive ? 'page' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(tab.href);
                }}
                className={`relative flex flex-col items-center justify-center w-16 h-12 gap-0.5 rounded-xl transition-colors ${
                  isActive ? 'text-primary-dark font-bold' : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="mobileBottomIndicator"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    className="absolute -top-1 w-6 h-0.5 rounded-full bg-primary"
                  />
                )}
                <Icon className="w-5 h-5" />
                <span className="text-[11px] font-label leading-none">{tab.label}</span>
              </a>
            );
          })}
        </div>
      </nav>
    </>
  );
}
