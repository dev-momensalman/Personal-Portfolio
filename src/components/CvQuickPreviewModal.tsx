import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Eye,
  FileText,
  Download,
  ExternalLink,
  Copy,
  Check,
  Briefcase,
  FolderGit2,
  GraduationCap,
  Award,
  Sparkles,
  MapPin,
} from 'lucide-react';
import { toast } from 'sonner';
import {
  CV_QUICK_OVERVIEW,
  CERTIFICATIONS,
  SITE_INFO,
} from '../data/portfolioData';

interface CvQuickPreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type PreviewTab = 'overview' | 'document';

const statToneClass = {
  primary: 'text-primary',
  secondary: 'text-secondary',
  tertiary: 'text-tertiary',
  terra: 'text-terra-accent',
} as const;

export default function CvQuickPreviewModal({ isOpen, onClose }: CvQuickPreviewModalProps) {
  const [activeTab, setActiveTab] = useState<PreviewTab>('overview');
  const [emailCopied, setEmailCopied] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 60);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = originalOverflow;
      previousFocusRef.current?.focus();
    };
  }, [isOpen, onClose]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_INFO.email);
      setEmailCopied(true);
      toast.success(`Email copied: ${SITE_INFO.email}`);
      window.setTimeout(() => setEmailCopied(false), 2200);
    } catch {
      toast.error('Could not copy email to clipboard.');
    }
  };

  return (
    <AnimatePresence mode="wait">
      {isOpen && (
        <motion.div
          key="cv-preview-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center sm:p-6 bg-inverse-surface/55 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cv-preview-modal-title"
        >
          <motion.div
            key="cv-preview-sheet"
            initial={{ opacity: 0, y: 28, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98, transition: { duration: 0.15 } }}
            transition={{ type: 'spring', stiffness: 340, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full sm:max-w-3xl max-h-[90dvh] sm:max-h-[88vh] flex flex-col rounded-t-3xl sm:rounded-2xl bg-background border border-outline-variant/80 shadow-terra-lg overflow-hidden"
          >
            {/* Mobile Sheet Handle */}
            <div className="sm:hidden flex justify-center pt-2.5 pb-1 bg-surface-container-low/80">
              <span className="w-10 h-1 rounded-full bg-outline-variant" aria-hidden="true" />
            </div>

            {/* Sticky Modal Header */}
            <div className="px-4 sm:px-6 py-3 sm:py-4 bg-surface-container-low/90 border-b border-outline-variant/60 flex flex-col gap-3">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-9 h-9 rounded-xl bg-primary-container text-on-primary-container flex items-center justify-center shrink-0 border border-primary/20">
                    <Eye className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h2
                        id="cv-preview-modal-title"
                        className="font-display text-base sm:text-lg font-bold text-on-surface leading-tight"
                      >
                        Quick CV Overview
                      </h2>
                      <span className="px-2 py-0.5 rounded-full bg-primary-fixed text-on-primary-fixed font-label text-[10px] font-bold uppercase tracking-wider">
                        {CV_QUICK_OVERVIEW.documentMeta}
                      </span>
                    </div>
                    <p className="font-body text-xs text-on-surface-variant truncate mt-0.5">
                      {CV_QUICK_OVERVIEW.fullName} — {CV_QUICK_OVERVIEW.title}
                    </p>
                  </div>
                </div>

                <motion.button
                  ref={closeButtonRef}
                  type="button"
                  onClick={onClose}
                  aria-label="Close Quick CV Overview"
                  whileHover={{ scale: 1.06 }}
                  whileTap={{ scale: 0.94 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                  className="w-9 h-9 rounded-full bg-surface-container-lowest border border-outline-variant/70 hover:border-primary text-on-surface-variant hover:text-primary flex items-center justify-center shrink-0 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <X className="w-4 h-4" />
                </motion.button>
              </div>

              {/* Segmented Tab Switcher */}
              <div
                role="tablist"
                aria-label="CV preview mode"
                className="inline-flex self-start p-1 rounded-full bg-surface-container border border-outline-variant/60"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'overview'}
                  onClick={() => setActiveTab('overview')}
                  className={`relative px-3.5 py-1.5 rounded-full font-label text-xs font-bold flex items-center gap-1.5 transition-colors ${
                    activeTab === 'overview'
                      ? 'text-on-primary-container'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  {activeTab === 'overview' && (
                    <motion.span
                      layoutId="cvPreviewActiveTab"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-surface-container-lowest shadow-xs border border-outline-variant/50"
                    />
                  )}
                  <Sparkles className="w-3.5 h-3.5 relative z-10 text-primary" />
                  <span className="relative z-10">Quick Overview</span>
                </button>

                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'document'}
                  onClick={() => setActiveTab('document')}
                  className={`relative px-3.5 py-1.5 rounded-full font-label text-xs font-bold flex items-center gap-1.5 transition-colors ${
                    activeTab === 'document'
                      ? 'text-on-primary-container'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  {activeTab === 'document' && (
                    <motion.span
                      layoutId="cvPreviewActiveTab"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-surface-container-lowest shadow-xs border border-outline-variant/50"
                    />
                  )}
                  <FileText className="w-3.5 h-3.5 relative z-10 text-primary" />
                  <span className="relative z-10">PDF Page</span>
                </button>
              </div>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto overscroll-contain px-4 sm:px-6 py-4 sm:py-5">
              <AnimatePresence mode="wait">
                {activeTab === 'overview' ? (
                  <motion.div
                    key="tab-overview"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.18 }}
                    className="space-y-5"
                  >
                    {/* Top Executive Snapshot Card */}
                    <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-primary-container/45 via-surface-container-low to-tertiary-container/35 border border-outline-variant/70">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-outline-variant/50">
                        <div>
                          <p className="font-display text-lg sm:text-xl font-bold text-on-surface">
                            {CV_QUICK_OVERVIEW.fullName}
                          </p>
                          <p className="font-headline text-sm font-medium text-primary">
                            {CV_QUICK_OVERVIEW.title}
                          </p>
                        </div>
                        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-surface-container-lowest/90 border border-outline-variant/60 self-start sm:self-center">
                          <MapPin className="w-3.5 h-3.5 text-terra-accent" />
                          <span className="font-label text-[11px] font-semibold text-on-surface-variant">
                            {CV_QUICK_OVERVIEW.location}
                          </span>
                        </div>
                      </div>

                      {/* 4 Quick Stat Bento Pills */}
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-3">
                        {CV_QUICK_OVERVIEW.quickStats.map((stat) => (
                          <div
                            key={stat.label}
                            className="p-2.5 rounded-xl bg-surface-container-lowest/90 border border-outline-variant/60 flex flex-col"
                          >
                            <span className={`font-display text-base sm:text-lg font-bold leading-tight ${statToneClass[stat.tone]}`}>
                              {stat.value}
                            </span>
                            <span className="font-label text-[10px] uppercase tracking-wider font-semibold text-on-surface-variant mt-0.5">
                              {stat.label}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Summary */}
                    <section aria-labelledby="cv-summary-heading">
                      <h3
                        id="cv-summary-heading"
                        className="font-label text-xs font-bold uppercase tracking-widest text-primary mb-2.5 flex items-center gap-1.5"
                      >
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>Summary</span>
                      </h3>
                      <ul className="space-y-2">
                        {CV_QUICK_OVERVIEW.summaryBullets.map((bullet, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2.5 font-body text-xs sm:text-sm text-on-surface-variant leading-relaxed"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </section>

                    {/* Technical Skills */}
                    <section aria-labelledby="cv-skills-heading">
                      <h3
                        id="cv-skills-heading"
                        className="font-label text-xs font-bold uppercase tracking-widest text-primary mb-2.5"
                      >
                        Technical Skills
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                        {CV_QUICK_OVERVIEW.skills.map((group) => (
                          <div
                            key={group.category}
                            className="p-3 rounded-xl bg-surface-container-low border border-outline-variant/60"
                          >
                            <p className="font-label text-[11px] font-bold text-on-surface mb-2">
                              {group.category}
                            </p>
                            <div className="flex flex-wrap gap-1.5">
                              {group.items.map((item) => (
                                <span
                                  key={item}
                                  className="px-2 py-0.5 rounded-md bg-surface-container-lowest border border-outline-variant/60 font-label text-[10.5px] font-medium text-on-surface-variant"
                                >
                                  {item}
                                </span>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    </section>

                    {/* Work Experience */}
                    <section aria-labelledby="cv-exp-heading">
                      <h3
                        id="cv-exp-heading"
                        className="font-label text-xs font-bold uppercase tracking-widest text-primary mb-2.5 flex items-center gap-1.5"
                      >
                        <Briefcase className="w-3.5 h-3.5" />
                        <span>Work Experience</span>
                      </h3>
                      <div className="space-y-2.5">
                        {CV_QUICK_OVERVIEW.experience.map((exp) => (
                          <div
                            key={exp.role}
                            className="p-3 rounded-xl bg-surface-container-low border border-outline-variant/60"
                          >
                            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-0.5">
                              <p className="font-headline text-xs sm:text-sm font-bold text-on-surface">
                                {exp.role}
                              </p>
                              <span className="font-label text-[11px] font-semibold text-primary">
                                {exp.period}
                              </span>
                            </div>
                            <p className="font-label text-[11px] text-on-surface-variant mt-0.5">
                              {exp.organization} • {exp.location}
                            </p>
                            <p className="font-body text-xs text-on-surface-variant mt-1.5 leading-relaxed">
                              {exp.highlight}
                            </p>
                          </div>
                        ))}
                      </div>
                    </section>

                    {/* Highlighted Projects */}
                    <section aria-labelledby="cv-proj-heading">
                      <h3
                        id="cv-proj-heading"
                        className="font-label text-xs font-bold uppercase tracking-widest text-primary mb-2.5 flex items-center gap-1.5"
                      >
                        <FolderGit2 className="w-3.5 h-3.5" />
                        <span>Key Projects</span>
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                        {CV_QUICK_OVERVIEW.projects.map((project) => (
                          <div
                            key={project.title}
                            className="p-3 rounded-xl bg-surface-container-low border border-outline-variant/60 flex flex-col justify-between gap-2"
                          >
                            <div>
                              <span className="inline-block px-2 py-0.5 rounded-full bg-primary-container text-on-primary-container font-label text-[10px] font-bold mb-1.5">
                                {project.badge}
                              </span>
                              <p className="font-headline text-xs font-bold text-on-surface leading-snug">
                                {project.title}
                              </p>
                              <p className="font-body text-[11.5px] text-on-surface-variant mt-1 leading-relaxed">
                                {project.highlight}
                              </p>
                            </div>
                            {project.linkUrl && (
                              <a
                                href={project.linkUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 font-label text-[11px] font-bold text-primary hover:underline self-start"
                              >
                                <span>{project.linkLabel}</span>
                                <ExternalLink className="w-3 h-3" />
                              </a>
                            )}
                          </div>
                        ))}
                      </div>
                    </section>

                    {/* Certifications & Education */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <section
                        aria-labelledby="cv-certs-heading"
                        className="p-3.5 rounded-xl bg-surface-container-low border border-outline-variant/60"
                      >
                        <h3
                          id="cv-certs-heading"
                          className="font-label text-xs font-bold uppercase tracking-widest text-primary mb-2 flex items-center gap-1.5"
                        >
                          <Award className="w-3.5 h-3.5" />
                          <span>Certifications</span>
                        </h3>
                        <ul className="space-y-1.5">
                          {CERTIFICATIONS.map((cert) => (
                            <li key={cert.id} className="font-body text-xs text-on-surface-variant leading-snug">
                              <span className="font-semibold text-on-surface">{cert.name}</span> — {cert.issuer} ({cert.year})
                            </li>
                          ))}
                        </ul>
                      </section>

                      <section
                        aria-labelledby="cv-edu-heading"
                        className="p-3.5 rounded-xl bg-surface-container-low border border-outline-variant/60"
                      >
                        <h3
                          id="cv-edu-heading"
                          className="font-label text-xs font-bold uppercase tracking-widest text-primary mb-2 flex items-center gap-1.5"
                        >
                          <GraduationCap className="w-3.5 h-3.5" />
                          <span>Education</span>
                        </h3>
                        <p className="font-headline text-xs font-bold text-on-surface">
                          {CV_QUICK_OVERVIEW.education.degree}
                        </p>
                        <p className="font-label text-[11px] text-primary font-semibold mt-0.5">
                          {CV_QUICK_OVERVIEW.education.period}
                        </p>
                        <p className="font-body text-[11.5px] text-on-surface-variant mt-1">
                          {CV_QUICK_OVERVIEW.education.school}
                        </p>
                        <p className="font-body text-[11px] text-on-surface-variant/90 mt-1.5 leading-relaxed">
                          <span className="font-semibold text-on-surface">Coursework:</span>{' '}
                          {CV_QUICK_OVERVIEW.education.coursework}
                        </p>
                      </section>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="tab-document"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.18 }}
                    className="flex flex-col items-center gap-3"
                  >
                    <div className="w-full max-w-2xl rounded-xl overflow-hidden bg-white border border-outline-variant/80 shadow-md">
                      <img
                        src={SITE_INFO.cvPreviewImage}
                        alt="Momen Salman CV Document Preview"
                        loading="eager"
                        decoding="async"
                        className="w-full h-auto block"
                      />
                    </div>
                    <p className="font-label text-[11px] text-on-surface-variant text-center">
                      Page 1 of 1 • ATS-verified single-page A4 format
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Sticky Modal Footer */}
            <div className="px-4 sm:px-6 pt-3 pb-[calc(env(safe-area-inset-bottom,0px)+0.75rem)] bg-surface-container-low/95 border-t border-outline-variant/60 flex items-center justify-between gap-2">
              <motion.button
                type="button"
                onClick={handleCopyEmail}
                aria-label={`Copy email ${SITE_INFO.email}`}
                title={`Copy ${SITE_INFO.email}`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-surface-container-lowest border border-outline-variant/70 hover:border-primary text-on-surface-variant hover:text-primary font-label text-xs font-semibold transition-colors shrink-0"
              >
                {emailCopied ? <Check className="w-3.5 h-3.5 text-primary shrink-0" /> : <Copy className="w-3.5 h-3.5 shrink-0" />}
                <span className="sm:hidden">{emailCopied ? 'Copied' : 'Email'}</span>
                <span className="hidden sm:inline">{emailCopied ? 'Copied' : SITE_INFO.email}</span>
              </motion.button>

              <div className="flex items-center gap-2 shrink-0">
                <motion.a
                  href={SITE_INFO.cvUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                  className="inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-2 rounded-full bg-surface-container-lowest border border-outline-variant/80 hover:border-primary text-on-surface hover:text-primary font-label text-xs font-bold transition-colors whitespace-nowrap"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Open PDF</span>
                </motion.a>

                <motion.a
                  href={SITE_INFO.cvUrl}
                  download="Momen_Salman_CV.pdf"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                  className="btn-shimmer inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-2 rounded-full bg-primary hover:bg-primary-dark text-white font-label text-xs font-bold shadow-[0_3px_12px_rgba(74,124,89,0.28)] transition-colors whitespace-nowrap"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download CV</span>
                </motion.a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
