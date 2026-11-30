import { motion } from 'framer-motion';
import { ArrowDown, Download, Github, Linkedin, Mail, ShieldCheck, Smartphone } from 'lucide-react';
import WhatsAppIcon from '../components/WhatsAppIcon';
import ShareButton from '../components/ShareButton';
import { HERO_METRICS, SITE_INFO } from '../data/portfolioData';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: 'spring' as const,
      stiffness: 140,
      damping: 22,
    },
  },
};

const metricAccentClass = {
  primary: 'text-primary',
  secondary: 'text-secondary',
  tertiary: 'text-tertiary',
  terra: 'text-terra-accent',
} as const;

export default function Hero() {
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

              <motion.a
                href={SITE_INFO.cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-4 sm:px-7 py-3 sm:py-3.5 rounded-full bg-surface-container-low hover:bg-surface-container border border-outline-variant/80 hover:border-primary text-on-surface hover:text-primary font-label text-xs sm:text-sm font-bold shadow-xs hover:shadow-md transition-all group whitespace-nowrap"
              >
                <Download className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-primary group-hover:translate-y-0.5 transition-transform" />
                <span>Download CV</span>
              </motion.a>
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
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 100, damping: 20, delay: 0.15 }}
            className="order-1 lg:order-2 lg:col-span-5 flex justify-center items-center relative pt-2 lg:pt-0"
          >
            <div className="relative w-[196px] h-[196px] sm:w-80 sm:h-80 lg:w-[348px] lg:h-[348px] flex items-center justify-center animate-float-slow">
              {/* Rotating Organic Concentric Ring */}
              <svg
                className="absolute inset-0 w-full h-full animate-[spin_32s_linear_infinite]"
                fill="none"
                viewBox="0 0 200 200"
                aria-hidden="true"
              >
                <circle
                  className="text-primary/30"
                  cx="100"
                  cy="100"
                  r="94"
                  stroke="currentColor"
                  strokeDasharray="6 8"
                  strokeWidth="1.5"
                />
                <path
                  className="text-primary"
                  d="M 100,6 A 94,94 0 0 1 194,100"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeWidth="2.5"
                />
                <circle className="text-primary" cx="194" cy="100" fill="currentColor" r="4.5" />
              </svg>

              {/* Outer Counter-Rotating Soft Contour */}
              <svg
                className="hidden sm:block absolute -inset-4 w-[calc(100%+2rem)] h-[calc(100%+2rem)] animate-[spin_46s_linear_infinite_reverse] opacity-40"
                fill="none"
                viewBox="0 0 220 220"
                aria-hidden="true"
              >
                <path
                  className="text-secondary"
                  d="M 110,12 C 160,25 200,60 208,110 C 200,165 160,200 110,208 C 55,200 20,165 12,110 C 20,60 55,25 110,12 Z"
                  stroke="currentColor"
                  strokeDasharray="4 6"
                  strokeWidth="1"
                />
              </svg>

              {/* Core Portrait Container */}
              <div className="relative w-[168px] h-[168px] sm:w-72 sm:h-72 lg:w-[304px] lg:h-[304px] rounded-full overflow-hidden p-1.5 sm:p-2 bg-gradient-to-tr from-primary via-primary-container to-secondary-container shadow-xl flex items-center justify-center group">
                <div className="w-full h-full rounded-full overflow-hidden bg-gradient-to-b from-primary-container/55 via-surface-container-low to-surface-container-lowest flex items-center justify-center relative border-2 border-surface-container-lowest">
                  <img
                    src={`${import.meta.env.BASE_URL}profile.webp`}
                    alt="Momen Salman — Flutter & Mobile App Developer"
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                    className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>
              </div>

              {/* Floating Micro Feature Badge 1 */}
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="absolute -bottom-1 right-0 sm:-bottom-2 sm:-left-3 sm:right-auto px-3 sm:px-4 py-1.5 sm:py-2.5 rounded-full sm:rounded-xl bg-surface-container-lowest border border-outline-variant/80 shadow-md flex items-center gap-2 cursor-default"
              >
                <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-lg bg-primary-container text-on-primary-container flex items-center justify-center">
                  <Smartphone className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                </div>
                <div className="flex flex-col text-left">
                  <span className="font-label text-[11px] sm:text-xs font-bold text-on-surface leading-tight">
                    Flutter 3.x
                  </span>
                  <span className="hidden sm:block font-mono text-[10px] text-on-surface-variant leading-tight">
                    Dart 3 Native
                  </span>
                </div>
              </motion.div>

              {/* Floating Micro Feature Badge 2 (Desktop/Tablet) */}
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="hidden sm:flex absolute top-3 -right-3 px-4 py-2.5 rounded-xl bg-surface-container-lowest border border-outline-variant/80 shadow-md items-center gap-2.5 cursor-default"
              >
                <div className="w-8 h-8 rounded-lg bg-primary-container text-on-primary-container flex items-center justify-center">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div className="flex flex-col text-left">
                  <span className="font-label text-xs font-bold text-on-surface leading-tight">
                    Clean Arch
                  </span>
                  <span className="font-mono text-[10px] text-on-surface-variant leading-tight">
                    BLoC &amp; Provider
                  </span>
                </div>
              </motion.div>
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
