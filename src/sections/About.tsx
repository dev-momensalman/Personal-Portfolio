import { motion } from 'framer-motion';
import {
  GitBranch,
  RefreshCw,
  Fingerprint,
  BarChart3,
  GraduationCap,
  Laptop,
  MapPin,
  Quote,
  Code2,
} from 'lucide-react';
import { GEO_HUBS, PILLARS } from '../data/portfolioData';

const pillarIcons = {
  architecture: GitBranch,
  sync: RefreshCw,
  ux: Fingerprint,
  analytics: BarChart3,
} as const;

const hubIcons = {
  school: GraduationCap,
  laptop: Laptop,
  pin: MapPin,
} as const;

const hubColors = {
  primary: 'bg-primary-container text-on-primary-container',
  secondary: 'bg-secondary-container text-on-secondary-container',
  tertiary: 'bg-tertiary-container text-on-tertiary-container',
} as const;

export default function About() {
  return (
    <section
      id="about"
      className="relative w-full py-16 sm:py-24 bg-surface-container-low border-y border-outline-variant/50 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 flex flex-col gap-12 sm:gap-16">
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
                Engineering Background
              </span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl text-on-surface tracking-tight font-bold">
              Bridging Architectural Rigor with Mobile Fluidity
            </h2>
          </div>
          <p className="font-body text-sm sm:text-base text-on-surface-variant max-w-md leading-relaxed">
            Grounded in Computer Engineering fundamentals and shaped through cross-platform mobile delivery.
          </p>
        </motion.div>

        {/* Bento Grid: Journey & Geo-Nexus */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
          {/* Biography & Workspace Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ y: -4 }}
            className="lg:col-span-7 p-6 sm:p-8 lg:p-10 rounded-2xl bg-surface-container-lowest border border-outline-variant/70 shadow-xs hover:shadow-terra-lg hover:border-primary/40 transition-all duration-300 flex flex-col justify-between gap-6"
          >
            <div className="flex flex-col gap-5">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-primary-container text-on-primary-container flex items-center justify-center">
                    <Code2 className="w-5 h-5" />
                  </div>
                  <h3 className="font-headline text-lg sm:text-xl font-bold text-on-surface">
                    The Developer’s Journey
                  </h3>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-secondary-container text-on-secondary-container font-label text-[11px] font-bold">
                  2023 – Present
                </span>
              </div>

              {/* Workspace Portrait (User Uploaded Photo) */}
              <div className="relative h-52 sm:h-64 rounded-xl overflow-hidden border border-outline-variant/60 bg-surface-container group">
                <img
                  src={`${import.meta.env.BASE_URL}workspace-portrait.webp`}
                  alt="Momen Salman working on Flutter mobile engineering projects beside his laptop"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#232826]/70 via-[#232826]/10 to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 text-white">
                  <span className="font-label text-xs font-semibold tracking-wide bg-[#232826]/65 backdrop-blur-md px-3 py-1 rounded-full border border-white/15">
                    Real-world Flutter &amp; Dart Engineering Workspace
                  </span>
                </div>
              </div>

              <div className="space-y-3.5 font-body text-sm sm:text-base text-on-surface-variant leading-relaxed">
                <p>
                  I’m a <span className="font-semibold text-on-surface">Mobile App Developer</span> and{' '}
                  <span className="font-semibold text-on-surface">Computer Engineering student</span> at the High
                  Institute of Engineering and Technology (BHI), dedicated to building cross-platform Android and iOS
                  applications with <span className="font-semibold text-primary">Flutter &amp; Dart</span>.
                </p>
                <p>
                  From my roots in the Red Sea to academic study in El Behira and mobile training in Alexandria, I
                  combine algorithmic engineering discipline with clean UI/UX craft and{' '}
                  <span className="font-semibold text-on-surface">Power BI data analytics</span> to ship products
                  that feel effortless and dependable.
                </p>
              </div>
            </div>

            {/* Quote Box */}
            <div className="p-4 sm:p-5 rounded-xl bg-surface-container-low border-l-4 border-primary flex items-start gap-3.5">
              <Quote className="w-6 h-6 text-primary shrink-0 mt-0.5" />
              <p className="font-body text-xs sm:text-sm text-on-surface font-medium italic leading-relaxed">
                "Clean architecture is not an academic chore; it is the foundation that lets mobile apps evolve cleanly,
                perform smoothly at 60fps, and scale without regressions."
              </p>
            </div>
          </motion.div>

          {/* Geographic & Academic Nexus Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ y: -4 }}
            className="lg:col-span-5 p-6 sm:p-8 lg:p-10 rounded-2xl bg-surface-container-lowest border border-outline-variant/70 shadow-xs hover:shadow-terra-lg hover:border-primary/40 transition-all duration-300 flex flex-col justify-between gap-6"
          >
            <div className="flex flex-col gap-3">
              <h3 className="font-headline text-lg sm:text-xl font-bold text-on-surface">
                Geographic &amp; Academic Nexus
              </h3>
              <p className="font-body text-sm text-on-surface-variant leading-relaxed">
                Tracing engineering milestones across Egypt’s academic, industrial, and mobile tech hubs:
              </p>
            </div>

            <div className="flex flex-col gap-3.5">
              {GEO_HUBS.map((hub) => {
                const Icon = hubIcons[hub.iconName];
                return (
                  <motion.div
                    key={hub.title}
                    whileHover={{ x: 4 }}
                    transition={{ type: 'spring', stiffness: 350, damping: 25 }}
                    className="flex items-center gap-3.5 p-3.5 rounded-xl bg-surface-container-low border border-outline-variant/50 hover:border-primary/40 hover:bg-surface-container-lowest transition-colors"
                  >
                    <div
                      className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${hubColors[hub.tone]}`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="flex flex-col min-w-0">
                      <span className="font-label text-sm font-bold text-on-surface truncate">
                        {hub.title}
                      </span>
                      <span className="font-body text-xs text-on-surface-variant leading-snug">
                        {hub.subtitle}
                      </span>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            <div className="pt-3 flex flex-wrap items-center justify-between gap-2 text-on-surface-variant font-label text-xs border-t border-outline-variant/50">
              <span>Status: Engineering Student &amp; Active Dev</span>
              <span className="text-primary font-bold">B.Sc. 2023 – 2027</span>
            </div>
          </motion.div>
        </div>

        {/* 4 Pillars of Craft */}
        <div className="flex flex-col gap-6 sm:gap-8">
          <h3 className="font-headline text-xl sm:text-2xl font-bold text-on-surface">
            The 4 Pillars of My Mobile Craft
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {PILLARS.map((pillar, index) => {
              const Icon = pillarIcons[pillar.iconName];
              const isPrimary = pillar.tone === 'primary';
              return (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{
                    delay: index * 0.06,
                    type: 'spring',
                    stiffness: 260,
                    damping: 22,
                  }}
                  whileHover={{ y: -5, scale: 1.01 }}
                  className="p-5 sm:p-6 rounded-2xl bg-surface-container-lowest border border-outline-variant/60 shadow-xs hover:shadow-terra-lg hover:border-primary/45 transition-all duration-300 flex flex-col gap-3.5 group"
                >
                  <div
                    className={`w-11 h-11 rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3 ${
                      isPrimary
                        ? 'bg-primary-container text-on-primary-container'
                        : 'bg-tertiary-container text-on-tertiary-container'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <h4 className="font-headline text-base sm:text-lg font-bold text-on-surface group-hover:text-primary transition-colors">
                    {pillar.title}
                  </h4>
                  <p className="font-body text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                    {pillar.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
