import { motion } from 'framer-motion';
import { Calendar, MapPin } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolioData';

const dotColor = {
  primary: 'bg-primary text-white glow-aura',
  secondary: 'bg-secondary text-white',
  tertiary: 'bg-tertiary text-white',
} as const;

const subtitleColor = {
  primary: 'text-primary',
  secondary: 'text-secondary',
  tertiary: 'text-tertiary',
} as const;

export default function Experience() {
  return (
    <section
      id="experience"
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
                Career Progression
              </span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl text-on-surface tracking-tight font-bold">
              Professional Experience &amp; Traineeships
            </h2>
          </div>
          <p className="font-body text-sm sm:text-base text-on-surface-variant max-w-md leading-relaxed">
            Hands-on training spanning cross-platform mobile development, business intelligence, and industrial telemetry.
          </p>
        </motion.div>

        {/* Vertical Editorial Timeline */}
        <div className="relative flex flex-col gap-8 sm:gap-10 before:absolute before:top-4 before:bottom-4 before:left-3 sm:before:left-6 before:w-0.5 before:bg-outline-variant">
          {EXPERIENCES.map((exp, index) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{
                delay: index * 0.08,
                type: 'spring',
                stiffness: 240,
                damping: 22,
              }}
              className="relative pl-10 sm:pl-16"
            >
              {/* Centered Timeline Node */}
              <div
                className={`absolute left-[1px] sm:left-[13px] top-3 w-6 h-6 rounded-full flex items-center justify-center shadow-xs ${dotColor[exp.tone]}`}
              >
                {exp.current ? (
                  <span className="w-2.5 h-2.5 rounded-full bg-surface-container-lowest animate-ping" />
                ) : (
                  <span className="w-2 h-2 rounded-full bg-surface-container-lowest" />
                )}
              </div>

              {/* Card */}
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                className="w-full p-5 sm:p-8 rounded-2xl bg-surface-container-lowest border border-outline-variant/70 shadow-xs hover:shadow-terra-lg hover:border-primary/45 transition-all duration-300 flex flex-col gap-4"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex flex-col gap-1">
                    <span
                      className={`font-label text-[11px] sm:text-xs uppercase tracking-wider font-bold ${subtitleColor[exp.tone]}`}
                    >
                      {exp.type} • {exp.location}
                    </span>
                    <h3 className="font-headline text-lg sm:text-xl font-bold text-on-surface">
                      {exp.title}
                    </h3>
                    <span className={`font-body text-sm font-semibold ${subtitleColor[exp.tone]}`}>
                      {exp.company}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    {exp.current && (
                      <span className="px-3 py-1 rounded-full bg-primary-container text-on-primary-container font-label text-xs font-bold glow-aura">
                        Active / Current
                      </span>
                    )}
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container-low border border-outline-variant/60 text-on-surface-variant font-mono text-xs">
                      <Calendar className="w-3.5 h-3.5" />
                      {exp.period}
                    </span>
                  </div>
                </div>

                <p className="font-body text-sm sm:text-base text-on-surface-variant leading-relaxed">
                  {exp.summary}
                </p>

                <ul className="grid sm:grid-cols-2 gap-2">
                  {exp.highlights.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2 text-xs sm:text-sm text-on-surface-variant"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-outline-variant/40">
                  <div className="flex flex-wrap gap-2">
                    {exp.tags.map((tag) => (
                      <span
                        key={tag}
                        className="tech-tag px-3 py-1 rounded-lg bg-surface-container-low border border-outline-variant/50 text-on-surface font-label text-xs font-semibold cursor-default"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-label text-on-surface-variant">
                    <MapPin className="w-3.5 h-3.5 text-primary" />
                    {exp.location}
                  </span>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
