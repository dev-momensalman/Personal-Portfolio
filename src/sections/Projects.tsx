import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import {
  Github,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Code2,
  CloudSun,
  Wind,
  Droplets,
  MapPin,
} from 'lucide-react';
import { PROJECTS, SITE_INFO, type ProjectItem } from '../data/portfolioData';

const GooglePlayIcon = ({ className = '' }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M3.61 2.18A1.7 1.7 0 0 0 3 3.49v17.02c0 .5.22.96.61 1.31l9.72-9.82L3.61 2.18Z" />
    <path d="m14.02 12 2.98-3-11.1-6.32c-.35-.2-.7-.24-1.02-.14L14.02 12Z" />
    <path d="M17 15 14.02 12l-9.14 9.46c.32.1.67.06 1.02-.14L17 15Z" />
    <path d="m18.05 9.6-1.05-.6-2.98 3 2.98 3 1.05-.6c1.27-.72 1.27-4.08 0-4.8Z" />
  </svg>
);

const TOTAL_CAROUSEL_ITEMS = PROJECTS.length + 1;

export default function Projects() {
  const [activeIndex, setActiveIndex] = useState(0);
  const carouselRef = useRef<HTMLDivElement>(null);

  const handleScroll = () => {
    const el = carouselRef.current;
    if (!el) return;
    const step = el.firstElementChild ? (el.firstElementChild as HTMLElement).offsetWidth + 16 : 320;
    const idx = Math.round(el.scrollLeft / step);
    setActiveIndex(Math.min(Math.max(idx, 0), TOTAL_CAROUSEL_ITEMS - 1));
  };

  const scrollCarousel = (direction: -1 | 1) => {
    const el = carouselRef.current;
    if (!el) return;
    el.scrollBy({ left: direction * 330, behavior: 'smooth' });
  };

  return (
    <section id="projects" className="relative w-full py-16 sm:py-24 bg-background overflow-hidden">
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
                Production Showcase
              </span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl text-on-surface tracking-tight font-bold">
              Featured Mobile Applications
            </h2>
          </div>
          <p className="font-body text-sm sm:text-base text-on-surface-variant max-w-md leading-relaxed">
            Real Flutter applications and engineering repositories showcasing clean state management, offline caching, and hardware integration.
          </p>
        </motion.div>

        {/* Mobile Carousel Hint */}
        <div className="flex md:hidden items-center justify-between -mb-4">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-fixed text-on-primary-fixed text-[11px] font-label font-semibold">
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
            Swipe {TOTAL_CAROUSEL_ITEMS} Showcase Cards
          </span>
        </div>

        {/* Mobile Horizontal Snap Carousel */}
        <div className="md:hidden flex flex-col gap-3">
          <div
            ref={carouselRef}
            onScroll={handleScroll}
            className="flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-smooth no-scrollbar pb-2 -mx-4 px-4"
          >
            {PROJECTS.map((project) => (
              <div key={project.id} className="snap-center shrink-0 w-[86vw] max-w-[348px]">
                <ProjectCard project={project} />
              </div>
            ))}
            <div className="snap-center shrink-0 w-[86vw] max-w-[348px]">
              <ExploreGitHubCard />
            </div>
          </div>

          {/* Controls & Pagination Dots */}
          <div className="flex items-center justify-between px-1">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              {Array.from({ length: TOTAL_CAROUSEL_ITEMS }).map((_, idx) => (
                <span
                  key={idx}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    idx === activeIndex ? 'w-5 bg-primary' : 'w-1.5 bg-outline-variant'
                  }`}
                />
              ))}
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Previous project"
                onClick={() => scrollCarousel(-1)}
                className="w-9 h-9 rounded-full bg-surface-container-low border border-outline-variant/60 text-primary flex items-center justify-center shadow-xs active:scale-95 transition-transform"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                aria-label="Next project"
                onClick={() => scrollCarousel(1)}
                className="w-9 h-9 rounded-full bg-surface-container-low border border-outline-variant/60 text-primary flex items-center justify-center shadow-xs active:scale-95 transition-transform"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Desktop 2x2 Balanced Grid (3 Real Projects + Explore GitHub Card) */}
        <div className="hidden md:grid md:grid-cols-2 gap-6 lg:gap-8 items-stretch">
          {PROJECTS.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ delay: index * 0.08, type: 'spring', stiffness: 220, damping: 22 }}
              className="flex"
            >
              <ProjectCard project={project} />
            </motion.div>
          ))}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ delay: 0.24, type: 'spring', stiffness: 220, damping: 22 }}
            className="flex"
          >
            <ExploreGitHubCard />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project }: { project: ProjectItem }) {
  const isPrimary = project.tone === 'primary';

  return (
    <motion.article
      whileHover={{ y: -5 }}
      transition={{ type: 'spring', stiffness: 280, damping: 22 }}
      className="w-full h-full p-5 sm:p-8 rounded-2xl bg-surface-container-lowest border border-outline-variant/70 shadow-xs hover:shadow-terra-lg hover:border-primary/50 transition-all duration-300 flex flex-col justify-between gap-6 group"
    >
      <div className="flex flex-col gap-5">
        {/* Top Metadata Row */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <span
              className={`w-2.5 h-2.5 rounded-full shrink-0 ${
                project.demo ? 'bg-primary animate-ping' : 'bg-secondary animate-pulse'
              }`}
            />
            <span
              className={`font-label text-[11px] sm:text-xs font-bold uppercase tracking-wider truncate ${
                isPrimary ? 'text-primary' : 'text-secondary'
              }`}
            >
              {project.statusTag}
            </span>
          </div>

          <span
            className={`font-mono text-[11px] px-2.5 py-1 rounded-full font-bold shrink-0 ${
              isPrimary
                ? 'bg-primary-container text-on-primary-container'
                : 'bg-secondary-container text-on-secondary-container'
            }`}
          >
            {project.badgeText}
          </span>
        </div>

        {/* Visual Showcase Frame */}
        <ProjectVisual project={project} />

        {/* Title & Description */}
        <div className="flex flex-col gap-2">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="font-headline text-lg sm:text-xl font-bold text-on-surface group-hover:text-primary transition-colors">
              {project.title}
              {project.arabicTitle ? ` (${project.arabicTitle})` : ''}
            </h3>
            <span className="font-label text-[11px] text-on-surface-variant uppercase tracking-wider font-semibold">
              {project.subtitle}
            </span>
          </div>
          <p className="font-body text-xs sm:text-sm text-on-surface-variant leading-relaxed">
            {project.description}
          </p>
        </div>

        {/* Features List */}
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
          {project.features.map((feat) => (
            <li key={feat} className="flex items-start gap-2 text-xs text-on-surface-variant">
              <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0" />
              <span>{feat}</span>
            </li>
          ))}
        </ul>

        {/* Tech Badges */}
        <div className="flex flex-wrap gap-1.5">
          {project.tech.map((tech) => (
            <span
              key={tech}
              className="tech-tag px-3 py-1 rounded-full bg-surface-container-low border border-outline-variant/60 text-on-surface font-label text-xs font-semibold cursor-default"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Action Footer */}
      <div className="pt-4 flex items-center justify-between gap-3 border-t border-outline-variant/40">
        {project.demo ? (
          <motion.a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.demoLabel ?? 'Live App'} — Download ${project.title}`}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="btn-shimmer inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary hover:bg-primary-dark text-white font-label text-xs font-bold shadow-xs hover:shadow-md transition-all"
          >
            <GooglePlayIcon className="w-4 h-4" />
            <span>{project.demoLabel ?? 'Live App'}</span>
          </motion.a>
        ) : project.github ? (
          <motion.a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View source code for ${project.title} on GitHub`}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-surface-container-low hover:bg-surface-container border border-outline-variant/70 hover:border-primary text-on-surface hover:text-primary font-label text-xs font-bold shadow-xs transition-all"
          >
            <Github className="w-4 h-4" />
            <span>Source Repository</span>
          </motion.a>
        ) : null}

        <span className="font-mono text-xs text-on-surface-variant">{project.footerMeta}</span>
      </div>
    </motion.article>
  );
}

function ProjectVisual({ project }: { project: ProjectItem }) {
  if (project.visualType === 'weather') {
    return (
      <div className="w-full h-44 sm:h-52 rounded-xl overflow-hidden relative bg-gradient-to-br from-[#2b5446] via-[#3d6b56] to-[#638873] border border-outline-variant/40 p-4 sm:p-5 flex flex-col justify-between text-white">
        <div
          className="absolute inset-0 opacity-15 pointer-events-none"
          style={{
            backgroundImage: 'radial-gradient(circle at 80% 20%, rgba(255,255,255,0.45) 0%, transparent 45%)',
          }}
        />
        <div className="relative flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-mono bg-white/15 backdrop-blur-sm px-2.5 py-1 rounded-full border border-white/20">
            <MapPin className="w-3 h-3" />
            Alexandria, EG
          </span>
          <span className="text-[11px] font-mono text-white/85">BLoC • OpenWeather</span>
        </div>

        <div className="relative flex items-end justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-white/15 backdrop-blur-sm border border-white/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
              <CloudSun className="w-7 h-7 text-[#f8e0a8]" />
            </div>
            <div>
              <div className="font-display text-3xl font-bold leading-none">24°C</div>
              <div className="font-label text-xs text-white/85 mt-1">Clear Coastal Breeze</div>
            </div>
          </div>

          <div className="hidden sm:flex items-center gap-3 text-[11px] font-mono text-white/85 bg-black/15 px-3 py-1.5 rounded-lg border border-white/10">
            <span className="inline-flex items-center gap-1">
              <Droplets className="w-3.5 h-3.5" /> 58%
            </span>
            <span className="inline-flex items-center gap-1">
              <Wind className="w-3.5 h-3.5" /> 14 km/h
            </span>
          </div>
        </div>
      </div>
    );
  }

  const isIot = project.visualType === 'iot';

  return (
    <div
      className={`w-full h-44 sm:h-52 rounded-xl overflow-hidden relative flex items-center justify-center border border-outline-variant/40 ${
        isIot ? 'bg-[#111518]' : 'bg-[#0a4b38]'
      }`}
    >
      <img
        src={project.image}
        alt={project.imageAlt}
        loading="lazy"
        decoding="async"
        className={`w-full h-full transition-transform duration-500 ease-out group-hover:scale-105 ${
          isIot ? 'object-contain p-2' : 'object-cover object-center'
        }`}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent pointer-events-none" />
      <span className="absolute bottom-3 left-4 font-headline text-sm sm:text-base text-white font-bold transition-transform duration-300 group-hover:translate-x-1">
        {project.arabicTitle ? `${project.arabicTitle} • ${project.title}` : project.title}
      </span>
    </div>
  );
}

function ExploreGitHubCard() {
  return (
    <motion.a
      href={SITE_INFO.githubUrl}
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ y: -5 }}
      whileTap={{ scale: 0.985 }}
      transition={{ type: 'spring', stiffness: 280, damping: 22 }}
      className="w-full h-full p-6 sm:p-8 lg:p-10 rounded-2xl bg-gradient-to-br from-primary to-primary-dark text-white shadow-terra-lg hover:shadow-2xl border border-primary/25 transition-all duration-300 flex flex-col justify-between gap-8 group"
    >
      <div className="flex flex-col gap-5">
        <div className="flex items-center justify-between">
          <div className="w-12 h-12 rounded-2xl bg-white/15 border border-white/25 flex items-center justify-center group-hover:rotate-6 transition-transform duration-300">
            <Code2 className="w-6 h-6 text-white" />
          </div>
          <span className="font-mono text-xs px-3 py-1 rounded-full bg-white/15 border border-white/20 font-semibold">
            Open Source
          </span>
        </div>

        <div className="flex flex-col gap-3">
          <h3 className="font-display text-2xl sm:text-3xl font-bold leading-snug">
            Explore More Open Source Codebases
          </h3>
          <p className="font-body text-sm sm:text-base text-primary-container leading-relaxed">
            Browse additional Dart repositories, Flutter UI experiments, state management architectures, and coursework projects on my GitHub profile.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {['Flutter UI Kits', 'Dart OOP & DSA', 'Clean Architecture', 'API Clients'].map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 rounded-full bg-white/12 border border-white/20 font-label text-xs font-semibold text-white"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div className="pt-4 border-t border-white/20 flex items-center justify-between">
        <span className="btn-shimmer inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-surface-container-lowest text-primary font-label text-xs sm:text-sm font-bold shadow-md group-hover:bg-surface-container-low transition-colors">
          <Github className="w-4 h-4" />
          <span>github.com/dev-momensalman</span>
        </span>
        <ArrowUpRight className="w-5 h-5 text-white group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
      </div>
    </motion.a>
  );
}
