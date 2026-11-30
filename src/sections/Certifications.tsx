import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Award,
  CheckCircle2,
  ShieldCheck,
  Smartphone,
  BarChart3,
  Cpu,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  X,
  Lock,
  Building2,
  Calendar,
} from 'lucide-react';
import { CERTIFICATIONS, type CertificationItem } from '../data/portfolioData';

const certIcons = {
  mobile: Smartphone,
  analytics: BarChart3,
  scada: Cpu,
} as const;

const badgeTones = {
  primary: 'bg-primary-container text-on-primary-container',
  secondary: 'bg-secondary-container text-on-secondary-container',
  tertiary: 'bg-tertiary-container text-on-tertiary-container',
} as const;

const accentText = {
  primary: 'text-primary',
  secondary: 'text-secondary',
  tertiary: 'text-tertiary',
} as const;

export default function Certifications() {
  const [selectedCert, setSelectedCert] = useState<CertificationItem | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const carouselRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!selectedCert) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedCert(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedCert]);

  const handleCarouselScroll = () => {
    const el = carouselRef.current;
    if (!el) return;
    const step = el.firstElementChild ? (el.firstElementChild as HTMLElement).offsetWidth + 12 : 300;
    const idx = Math.round(el.scrollLeft / step);
    setActiveIndex(Math.min(Math.max(idx, 0), CERTIFICATIONS.length - 1));
  };

  const scrollCarousel = (direction: -1 | 1) => {
    const el = carouselRef.current;
    if (!el) return;
    el.scrollBy({ left: direction * 310, behavior: 'smooth' });
  };

  return (
    <section id="certifications" className="relative w-full py-16 sm:py-24 bg-background overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 flex flex-col gap-10 sm:gap-16">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6"
        >
          <div className="flex flex-col gap-3">
            <div className="inline-flex items-center gap-2">
              <span className="w-6 h-0.5 bg-primary rounded-full" />
              <span className="font-label text-xs text-primary font-bold uppercase tracking-widest">
                Verified Credentials
              </span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl text-on-surface tracking-tight font-bold">
              Industry Certifications
            </h2>
          </div>
          <div className="flex items-center justify-between md:justify-end gap-3">
            <p className="font-body text-sm sm:text-base text-on-surface-variant max-w-md leading-relaxed">
              Accredited certifications validating cross-platform mobile proficiency, data analytics, and industrial control systems.
            </p>
          </div>
        </motion.div>

        {/* Mobile Carousel Hint */}
        <div className="flex md:hidden items-center justify-between -mb-4">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-fixed text-on-primary-fixed text-[11px] font-label font-semibold">
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
            Swipe {CERTIFICATIONS.length} Certs • Tap for details
          </span>
        </div>

        {/* Mobile Horizontal Snap Carousel */}
        <div className="md:hidden flex flex-col gap-3">
          <div
            ref={carouselRef}
            onScroll={handleCarouselScroll}
            className="flex gap-3 overflow-x-auto snap-x snap-mandatory scroll-smooth no-scrollbar pb-2 -mx-4 px-4"
          >
            {CERTIFICATIONS.map((cert) => (
              <div key={cert.id} className="snap-center shrink-0 w-[84vw] max-w-[320px]">
                <CertificationCard cert={cert} onSelect={() => setSelectedCert(cert)} />
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between px-1">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              {CERTIFICATIONS.map((cert, idx) => (
                <span
                  key={cert.id}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    idx === activeIndex ? 'w-5 bg-primary' : 'w-1.5 bg-outline-variant'
                  }`}
                />
              ))}
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Previous certification"
                onClick={() => scrollCarousel(-1)}
                className="w-9 h-9 rounded-full bg-surface-container-low border border-outline-variant/60 text-primary flex items-center justify-center shadow-xs active:scale-95 transition-transform"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                aria-label="Next certification"
                onClick={() => scrollCarousel(1)}
                className="w-9 h-9 rounded-full bg-surface-container-low border border-outline-variant/60 text-primary flex items-center justify-center shadow-xs active:scale-95 transition-transform"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Desktop 3-Column Grid */}
        <div className="hidden md:grid md:grid-cols-3 gap-6 lg:gap-8">
          {CERTIFICATIONS.map((cert, index) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ delay: index * 0.08, type: 'spring', stiffness: 240, damping: 22 }}
            >
              <CertificationCard cert={cert} onSelect={() => setSelectedCert(cert)} />
            </motion.div>
          ))}
        </div>

        {/* Bottom Assurance Pill */}
        <div className="flex justify-center">
          <div className="inline-flex items-center gap-2 text-xs sm:text-sm text-on-surface-variant bg-surface-container-low px-4 sm:px-5 py-2.5 rounded-full border border-outline-variant/60 shadow-xs text-center">
            <Award className="w-4 h-4 text-primary shrink-0" />
            <span>All credentials issued upon verified training &amp; project assessments.</span>
          </div>
        </div>
      </div>

      {/* Interactive Credential Modal */}
      <AnimatePresence>
        {selectedCert && (
          <CertificationModal cert={selectedCert} onClose={() => setSelectedCert(null)} />
        )}
      </AnimatePresence>
    </section>
  );
}

interface CertificationCardProps {
  cert: CertificationItem;
  onSelect: () => void;
}

function CertificationCard({ cert, onSelect }: CertificationCardProps) {
  const Icon = certIcons[cert.iconName];

  return (
    <motion.button
      type="button"
      onClick={onSelect}
      whileHover={{ y: -5 }}
      whileTap={{ scale: 0.985 }}
      transition={{ type: 'spring', stiffness: 320, damping: 24 }}
      className="w-full h-full text-left p-6 sm:p-7 rounded-2xl bg-surface-container-lowest border border-outline-variant/70 shadow-xs hover:shadow-terra-lg hover:border-primary/50 transition-all duration-300 flex flex-col justify-between gap-5 group cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
    >
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between gap-3">
          <div
            className={`w-12 h-12 rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3 ${badgeTones[cert.tone]}`}
          >
            <Icon className="w-6 h-6" />
          </div>
          <span
            className={`font-mono text-xs px-2.5 py-1 rounded-full font-bold ${badgeTones[cert.tone]}`}
          >
            {cert.year}
          </span>
        </div>

        <div className="flex flex-col gap-1">
          <h3 className="font-headline text-lg font-bold text-on-surface group-hover:text-primary transition-colors leading-snug">
            {cert.name}
          </h3>
          <p className={`font-body text-sm font-semibold ${accentText[cert.tone]}`}>{cert.issuer}</p>
        </div>

        <p className="font-body text-xs sm:text-sm text-on-surface-variant leading-relaxed">
          {cert.description}
        </p>
      </div>

      <div className="pt-4 w-full flex items-center justify-between font-mono text-xs text-on-surface-variant border-t border-outline-variant/40">
        <span className={`inline-flex items-center gap-1 font-bold group-hover:underline ${accentText[cert.tone]}`}>
          <span>View Details</span>
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
        </span>
        <span className="inline-flex items-center gap-1 text-primary font-bold">
          <CheckCircle2 className="w-3.5 h-3.5" />
          Verified
        </span>
      </div>
    </motion.button>
  );
}

interface CertificationModalProps {
  cert: CertificationItem;
  onClose: () => void;
}

function CertificationModal({ cert, onClose }: CertificationModalProps) {
  const Icon = certIcons[cert.iconName];

  return (
    <motion.div
      key="cert-modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-cert-title"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6 overflow-y-auto"
    >
      <div
        className="fixed inset-0 bg-inverse-surface/55 backdrop-blur-sm"
        onClick={onClose}
      />

      <motion.div
        initial={{ opacity: 0, y: 36, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 24, scale: 0.96 }}
        transition={{ type: 'spring', stiffness: 320, damping: 28 }}
        className="relative z-10 w-full sm:max-w-xl bg-surface-container-lowest rounded-t-3xl sm:rounded-3xl border border-outline-variant/70 shadow-2xl p-6 sm:p-8 flex flex-col gap-5 max-h-[88vh] overflow-y-auto text-on-surface"
      >
        <div className="w-12 h-1 bg-outline-variant rounded-full mx-auto sm:hidden -mt-2" />

        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-outline-variant/50 pb-4">
          <div className="flex items-center gap-3.5">
            <div
              className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 shadow-xs ${badgeTones[cert.tone]}`}
            >
              <Icon className="w-6 h-6" />
            </div>
            <div className="flex flex-col gap-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1 font-label text-xs uppercase tracking-wider text-primary font-bold">
                  <Calendar className="w-3.5 h-3.5" />
                  Issued {cert.year}
                </span>
                <span className="px-2 py-0.5 rounded-full bg-primary-container text-on-primary-container font-mono text-[11px] font-bold">
                  {cert.credentialType}
                </span>
              </div>
              <h3 id="modal-cert-title" className="font-headline text-xl sm:text-2xl font-bold text-on-surface leading-tight">
                {cert.name}
              </h3>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close certification details"
            className="w-9 h-9 rounded-full bg-surface-container-low hover:bg-surface-container flex items-center justify-center text-on-surface-variant hover:text-on-surface transition-colors shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Issuer Info */}
        <div className="p-4 rounded-xl bg-surface-container-low border border-outline-variant/50 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-start gap-2.5">
            <Building2 className="w-4 h-4 text-primary mt-0.5 shrink-0" />
            <div className="flex flex-col">
              <span className="font-label text-[11px] uppercase tracking-wider text-on-surface-variant font-bold">
                Issuing Authority
              </span>
              <span className="font-body text-sm font-bold text-on-surface">{cert.issuer}</span>
              <span className="font-body text-xs text-on-surface-variant">{cert.organizationType}</span>
            </div>
          </div>
          <div className="inline-flex items-center gap-1.5 text-primary font-bold text-xs bg-surface-container-lowest px-3 py-1.5 rounded-full border border-primary/25 shrink-0 self-start sm:self-center">
            <ShieldCheck className="w-4 h-4" />
            <span>Verified Record</span>
          </div>
        </div>

        {/* Description */}
        <div className="flex flex-col gap-2">
          <h4 className="font-label text-xs uppercase tracking-wider text-on-surface-variant font-bold">
            Curriculum &amp; Scope
          </h4>
          <p className="font-body text-sm text-on-surface-variant leading-relaxed">{cert.description}</p>
        </div>

        {/* Evaluated Skills */}
        <div className="flex flex-col gap-2.5">
          <h4 className="font-label text-xs uppercase tracking-wider text-on-surface-variant font-bold">
            Validated Competencies
          </h4>
          <div className="flex flex-wrap gap-2">
            {cert.skills.map((skill) => (
              <span
                key={skill}
                className="px-3 py-1 rounded-full bg-surface-container-low border border-outline-variant/60 text-on-surface font-label text-xs font-semibold"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Verification Note */}
        <div className="p-3.5 rounded-xl bg-surface-container-low/80 border border-outline-variant/50 flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center shrink-0">
            <Lock className="w-4 h-4" />
          </div>
          <p className="font-body text-xs text-on-surface-variant leading-relaxed">
            Issued to <span className="font-bold text-on-surface">Momen Salman</span> upon completing coursework,
            practical labs, and technical evaluations.
          </p>
        </div>

        {/* Footer Action */}
        <div className="flex justify-end pt-2 border-t border-outline-variant/40">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-full bg-primary hover:bg-primary-dark text-white font-label text-xs font-bold transition-colors"
          >
            Done
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
