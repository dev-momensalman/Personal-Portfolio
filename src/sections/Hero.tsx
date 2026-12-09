import { motion } from 'framer-motion';
import { ArrowDown, Download, Eye, Github, Linkedin, Mail } from 'lucide-react';
import WhatsAppIcon from '../components/WhatsAppIcon';
import ShareButton from '../components/ShareButton';
import { HERO_METRICS, SITE_INFO } from '../data/portfolioData';

const containerVariants = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 1, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: 'spring' as const,
      stiffness: 220,
      damping: 26,
    },
  },
};

const metricAccentClass = {
  primary: 'text-primary',
  secondary: 'text-secondary',
  tertiary: 'text-tertiary',
  terra: 'text-terra-accent',
} as const;

interface HeroProps {
  onOpenCvPreview: () => void;
}

export default function Hero({ onOpenCvPreview }: HeroProps) {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="relative w-full overflow-hidden bg-background pt-20 pb-14 sm:pt-28 sm:pb-20 lg:pt-32 lg:pb-24"
    >
      {/* Ambient Warm Organic Gradients (desktop enhanced, lightweight on mobile) */}
      <div className="hidden md:block pointer-events-none">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[620px] h-[620px] bg-primary-container/45 rounded-full blur-[120px]" />
        <div className="absolute top-1/3 -right-20 w-[400px] h-[400px] bg-secondary-container/70 rounded-full blur-[100px]" />
        <div className="absolute bottom-8 left-10 w-[280px] h-[280px] bg-tertiary-container/40 rounded-full blur-[80px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center">
          {/* Left Content Column */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="order-2 lg:order-1 lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left gap-5 sm:gap-6"
          >
            {/* Organic Availability Pill */}
            <motion.div variants={itemVariants}>
              <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 rounded-full bg-surface-container-low border border-outline-variant/60 shadow-xs glow-aura max-w-full">
                <span className="relative flex h-2 w-2 sm:h-2.5 sm:w-2.5 shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 sm:h-2.5 sm:w-2.5 bg-primary" />
                </span>
                <span className="font-label text-[10.5px] sm:text-xs font-semibold text-on-surface tracking-wide leading-tight">
                  {SITE_INFO.availability}
                </span>
              </div>
            </motion.div>

            {/* Title & Hierarchy */}
            <motion.div variants={itemVariants} className="flex flex-col items-center lg:items-start gap-2">
              <div className="flex items-center gap-2.5">
                <span className="w-5 h-0.5 bg-primary rounded-full" />
                <span className="font-label text-xs font-bold uppercase tracking-widest text-primary">
                  {SITE_INFO.role}
                </span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-on-surface tracking-tight leading-[1.12]">
                {SITE_INFO.name}
              </h1>

              <p className="font-headline text-base sm:text-xl text-primary font-medium italic">
                {SITE_INFO.heroSubtitle}
              </p>
            </motion.div>

            {/* Value Proposition */}
            <motion.p
              variants={itemVariants}
              className="font-body text-sm sm:text-lg text-on-surface-variant max-w-2xl leading-relaxed"
            >
              {SITE_INFO.tagline}
            </motion.p>

            {/* Primary Actions & CV Download */}
            <motion.div
              variants={itemVariants}
              className="grid grid-cols-2 sm:flex sm:flex-row items-center justify-center lg:justify-start gap-3 sm:gap-4 w-full sm:w-auto pt-0.5"
            >
              <motion.button
                type="button"
                onClick={() => scrollToSection('#projects')}
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                className="btn-shimmer inline-flex items-center justify-center gap-1.5 sm:gap-2 px-4 sm:px-7 py-3 sm:py-3.5 rounded-full bg-primary hover:bg-primary-dark text-white font-label text-xs sm:text-sm font-bold shadow-[0_4px_16px_rgba(74,124,89,0.28)] transition-colors group whitespace-nowrap"
              >
                <span>View My Work</span>
                <ArrowDown className="w-3.5 h-3.5 sm:w-4 sm:h-4 group-hover:translate-y-0.5 transition-transform" />
              </motion.button>

              <div className="inline-flex items-stretch rounded-full bg-surface-container-low border border-outline-variant/80 hover:border-primary/80 shadow-xs hover:shadow-md transition-all overflow-hidden">
                <motion.a
                  href={SITE_INFO.cvUrl}
                  download="Momen_Salman_CV.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileTap={{ scale: 0.98 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 sm:gap-2 pl-3.5 pr-2.5 sm:pl-6 sm:pr-4 py-3 sm:py-3.5 hover:bg-surface-container text-on-surface hover:text-primary font-label text-xs sm:text-sm font-bold transition-colors group whitespace-nowrap"
                >
                  <Download className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-primary group-hover:translate-y-0.5 transition-transform shrink-0" />
                  <span>Download CV</span>
                </motion.a>
                <span className="w-px self-stretch my-2 bg-outline-variant/70" aria-hidden="true" />
                <motion.button
                  type="button"
                  onClick={onOpenCvPreview}
                  aria-label="Quick CV Overview"
                  title="Quick CV Overview"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.94 }}
                  transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                  className="inline-flex items-center justify-center min-w-[42px] sm:min-w-[48px] px-2.5 sm:px-3.5 bg-primary-container/45 hover:bg-primary text-primary hover:text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <Eye className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />
                </motion.button>
              </div>
            </motion.div>

            {/* Verified Channels & Social Links */}
            <motion.div
              variants={itemVariants}
              className="flex items-center justify-center lg:justify-start gap-2.5 sm:gap-3 pt-1 flex-wrap"
            >
              <span className="hidden sm:inline font-label text-xs uppercase tracking-wider text-on-surface-variant font-bold mr-1">
                Channels:
              </span>
              <SocialIconButton
                href={SITE_INFO.githubUrl}
                label="GitHub Profile"
                icon={<Github className="w-[18px] h-[18px]" />}
              />
              <SocialIconButton
                href={SITE_INFO.linkedinUrl}
                label="LinkedIn Profile"
                icon={<Linkedin className="w-[18px] h-[18px]" />}
              />
              <SocialIconButton
                href={SITE_INFO.whatsappUrl}
                label="WhatsApp Direct Message"
                icon={<WhatsAppIcon size={18} />}
              />
              <SocialIconButton
                href={`mailto:${SITE_INFO.email}`}
                label="Direct Email"
                icon={<Mail className="w-[18px] h-[18px]" />}
              />
              <ShareButton variant="compact" />
            </motion.div>

            {/* Quick Metrics Strip (4 Terra Bento Cards) */}
            <motion.div
              variants={itemVariants}
              className="w-full grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-3.5 pt-2"
            >
              {HERO_METRICS.map((metric) => {
                const CardTag = metric.href ? motion.button : motion.div;
                return (
                  <CardTag
                    key={metric.label}
                    type={metric.href ? 'button' : undefined}
                    onClick={metric.href ? () => scrollToSection(metric.href!) : undefined}
                    whileHover={{ y: -3, scale: 1.02 }}
                    whileTap={metric.href ? { scale: 0.98 } : undefined}
                    transition={{ type: 'spring', stiffness: 360, damping: 24 }}
                    className={`p-3.5 sm:p-4 rounded-xl bg-surface-container-low border border-outline-variant/60 shadow-xs flex flex-col items-center lg:items-start text-center lg:text-left hover:border-primary/45 hover:shadow-md transition-colors ${
                      metric.href ? 'cursor-pointer' : 'cursor-default'
                    }`}
                  >
                    <span className={`font-display text-2xl lg:text-3xl font-bold ${metricAccentClass[metric.accent]}`}>
                      {metric.value}
                    </span>
                    <span className="font-label text-[11px] sm:text-xs text-on-surface-variant uppercase tracking-wider font-semibold mt-0.5">
                      {metric.label}
                    </span>
                  </CardTag>
                );
              })}
            </motion.div>
          </motion.div>

          {/* Right Visual Showcase: Organic Avatar Frame & Concentric Rings */}
          <motion.div
            initial={{ opacity: 1, scale: 0.97, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 180, damping: 24 }}
            className="order-1 lg:order-2 lg:col-span-5 flex justify-center items-center relative pt-2 lg:pt-0"
          >
            <div className="relative w-[224px] h-[224px] sm:w-[344px] sm:h-[344px] lg:w-[384px] lg:h-[384px] flex items-center justify-center animate-float-slow">
              {/* Inner Concentric Orbital Ring */}
              <svg
                className="absolute inset-0 w-full h-full animate-[spin_32s_linear_infinite] pointer-events-none"
                fill="none"
                viewBox="0 0 240 240"
                aria-hidden="true"
              >
                <circle
                  className="text-primary/25"
                  cx="120"
                  cy="120"
                  r="102"
                  stroke="currentColor"
                  strokeDasharray="5 7"
                  strokeLinecap="round"
                  strokeWidth="1.4"
                />
                <path
                  className="text-primary"
                  d="M 120,18 A 102,102 0 0 1 222,120"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeWidth="2.5"
                />
                <circle className="text-primary" cx="222" cy="120" fill="currentColor" r="4" />
              </svg>

              {/* Outer Counter-Rotating Concentric Ring */}
              <svg
                className="absolute inset-0 w-full h-full animate-[spin_48s_linear_infinite_reverse] pointer-events-none"
                fill="none"
                viewBox="0 0 240 240"
                aria-hidden="true"
              >
                <circle
                  className="text-secondary/35"
                  cx="120"
                  cy="120"
                  r="114"
                  stroke="currentColor"
                  strokeDasharray="3 8"
                  strokeLinecap="round"
                  strokeWidth="1.2"
                />
                <circle className="text-terra-accent/80" cx="120" cy="6" fill="currentColor" r="2.6" />
              </svg>

              {/* Core Portrait Container */}
              <div className="relative w-[76%] h-[76%] rounded-full overflow-hidden p-1.5 sm:p-2 bg-gradient-to-tr from-primary via-primary-container to-secondary-container shadow-xl flex items-center justify-center group">
                <div className="w-full h-full rounded-full overflow-hidden bg-gradient-to-b from-primary-container/55 via-surface-container-low to-surface-container-lowest flex items-center justify-center relative border-2 border-surface-container-lowest">
                  <img
                    src={`${import.meta.env.BASE_URL}hero-portrait.webp`}
                    alt="Momen Salman — Flutter & Mobile App Developer"
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                    className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

interface SocialIconButtonProps {
  href: string;
  label: string;
  icon: React.ReactNode;
}

function SocialIconButton({ href, label, icon }: SocialIconButtonProps) {
  const isExternal = href.startsWith('http');
  return (
    <motion.a
      href={href}
      target={isExternal ? '_blank' : undefined}
      rel={isExternal ? 'noopener noreferrer' : undefined}
      aria-label={label}
      title={label}
      whileHover={{ scale: 1.08, y: -3 }}
      whileTap={{ scale: 0.94 }}
      transition={{ type: 'spring', stiffness: 400, damping: 22 }}
      className="w-10 h-10 rounded-full bg-surface-container-lowest border border-outline-variant/80 flex items-center justify-center text-on-surface-variant hover:text-primary hover:border-primary shadow-xs hover:shadow-md transition-colors"
    >
      {icon}
    </motion.a>
  );
}
