import { motion } from 'framer-motion';
import {
  GraduationCap,
  MapPin,
  Code2,
  Cpu,
  Database,
  Network,
  Layers,
  Terminal,
  Award,
} from 'lucide-react';
import { EDUCATION } from '../data/portfolioData';

const areaIcons = [Code2, Layers, Terminal, Cpu, Database, Network];

export default function Education() {
  return (
    <section
      id="education"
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
                Academic Foundations
              </span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl text-on-surface tracking-tight font-bold">
              Computer Engineering Degree
            </h2>
          </div>
          <p className="font-body text-sm sm:text-base text-on-surface-variant max-w-md leading-relaxed">
            Combining deep computer science theory with engineering fundamentals to build dependable software systems.
          </p>
        </motion.div>

        {/* Mosaic Details Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
          {/* Degree Detail Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ y: -4 }}
            className="lg:col-span-8 p-6 sm:p-8 lg:p-10 rounded-2xl bg-surface-container-lowest border border-outline-variant/70 shadow-xs hover:shadow-terra-lg hover:border-primary/45 transition-all duration-300 flex flex-col justify-between gap-8"
          >
            <div className="flex flex-col gap-6">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-primary-container text-on-primary-container flex items-center justify-center shrink-0">
                    <GraduationCap className="w-7 h-7" />
                  </div>
                  <div className="flex flex-col">
                    <h3 className="font-headline text-xl sm:text-2xl font-bold text-on-surface">
                      {EDUCATION.degree}
                    </h3>
                    <span className="font-body text-sm text-primary font-semibold">
                      {EDUCATION.institution}
                    </span>
                  </div>
                </div>

                <span className="px-4 py-1.5 rounded-full bg-surface-container-low border border-outline-variant/60 text-primary font-mono text-xs font-bold glow-aura">
                  {EDUCATION.period}
                </span>
              </div>

              <p className="font-body text-sm sm:text-base text-on-surface-variant leading-relaxed">
                {EDUCATION.description}
              </p>

              {/* Coursework Grid */}
              <div className="flex flex-col gap-3">
                <span className="font-label text-xs uppercase tracking-wider text-on-surface-variant font-bold">
                  Core Coursework &amp; Competencies
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {EDUCATION.coreAreas.map((area, idx) => {
                    const Icon = areaIcons[idx % areaIcons.length];
                    return (
                      <motion.div
                        key={area}
                        whileHover={{ x: 3 }}
                        transition={{ type: 'spring', stiffness: 350, damping: 24 }}
                        className="p-3.5 rounded-xl bg-surface-container-low border border-outline-variant/50 hover:border-primary/45 hover:bg-surface-container-lowest flex items-center gap-3 transition-colors"
                      >
                        <Icon className="w-4 h-4 text-primary shrink-0" />
                        <span className="font-label text-xs font-bold text-on-surface leading-snug">
                          {area}
                        </span>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="pt-4 flex flex-wrap items-center justify-between gap-2 text-on-surface-variant font-body text-xs border-t border-outline-variant/40">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-primary shrink-0" />
                Campus: {EDUCATION.location} • Department of Computer Engineering
              </span>
            </div>
          </motion.div>

          {/* Engineering Focus & Achievements Sidebar */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ y: -4 }}
            className="lg:col-span-4 p-6 sm:p-8 lg:p-10 rounded-2xl bg-surface-container-lowest border border-outline-variant/70 shadow-xs hover:shadow-terra-lg hover:border-primary/45 transition-all duration-300 flex flex-col justify-between gap-6"
          >
            <div className="flex flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <h3 className="font-headline text-lg font-bold text-on-surface">Engineering Focus</h3>
                <p className="font-body text-sm text-on-surface-variant leading-relaxed">
                  Applying academic engineering principles directly to mobile cross-platform systems:
                </p>
              </div>

              <div className="flex flex-col gap-3">
                {EDUCATION.focusAreas.map((item, idx) => (
                  <div
                    key={item.title}
                    className="p-4 rounded-xl bg-surface-container-low border border-outline-variant/50 flex flex-col gap-1.5"
                  >
                    <span
                      className={`font-label text-xs uppercase tracking-wider font-bold ${
                        idx === 0 ? 'text-primary' : 'text-secondary'
                      }`}
                    >
                      {item.title}
                    </span>
                    <p className="font-body text-xs text-on-surface-variant leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>

              <div className="flex flex-col gap-2 pt-1">
                <div className="flex items-center gap-2 text-xs font-label uppercase tracking-wider text-on-surface-variant font-bold">
                  <Award className="w-4 h-4 text-primary" />
                  <span>Academic Highlights</span>
                </div>
                <ul className="space-y-1.5">
                  {EDUCATION.achievements.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-xs text-on-surface-variant">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-3 flex items-center justify-between font-mono text-xs text-on-surface-variant border-t border-outline-variant/40">
              <span>Computer Engineering</span>
              <span className="text-primary font-bold">Expected 2027</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
