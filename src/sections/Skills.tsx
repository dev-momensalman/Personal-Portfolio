import { motion } from 'framer-motion';
import { Smartphone, Layers, Cloud, Database, Palette, Terminal } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';

const skillIcons = {
  mobile: Smartphone,
  architecture: Layers,
  cloud: Cloud,
  database: Database,
  design: Palette,
  tools: Terminal,
} as const;

export default function Skills() {
  return (
    <section id="skills" className="relative w-full py-16 sm:py-24 bg-background overflow-hidden">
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
                Technical Matrix
              </span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl text-on-surface tracking-tight font-bold">
              Production-Grade Skillset
            </h2>
          </div>
          <p className="font-body text-sm sm:text-base text-on-surface-variant max-w-md leading-relaxed">
            A structured overview of technologies used across production Flutter applications and engineering coursework.
          </p>
        </motion.div>

        {/* Skills Matrix Grid (6 Categories) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-7">
          {SKILL_CATEGORIES.map((category, index) => {
            const Icon = skillIcons[category.iconName];
            const isPrimary = category.tone === 'primary';
            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{
                  delay: index * 0.06,
                  type: 'spring',
                  stiffness: 240,
                  damping: 22,
                }}
                whileHover={{ y: -5 }}
                className="p-6 sm:p-7 rounded-2xl bg-surface-container-lowest border border-outline-variant/70 shadow-xs hover:shadow-terra-lg hover:border-primary/45 transition-all duration-300 flex flex-col justify-between gap-5 group"
              >
                <div className="flex flex-col gap-5">
                  {/* Top Row */}
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3 ${
                          isPrimary
                            ? 'bg-primary-container text-on-primary-container'
                            : 'bg-secondary-container text-on-secondary-container'
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <h3 className="font-headline text-base sm:text-lg font-bold text-on-surface">
                        {category.title}
                      </h3>
                    </div>

                    <span
                      className={`font-label text-[11px] px-2.5 py-1 rounded-full font-bold shrink-0 ${
                        isPrimary
                          ? 'bg-primary-container text-on-primary-container'
                          : 'bg-surface-container-high text-on-surface'
                      }`}
                    >
                      {category.badge}
                    </span>
                  </div>

                  {/* Skill Pills */}
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <span
                        key={skill}
                        className="tech-tag px-3 py-1.5 rounded-full bg-surface-container-low border border-outline-variant/60 text-on-surface font-label text-xs font-semibold cursor-default"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Proficiency Bar (GPU transform scaleX) */}
                <div className="pt-2 flex flex-col gap-1.5">
                  <div className="flex justify-between font-label text-xs text-on-surface-variant font-medium">
                    <span>Proficiency Level</span>
                    <span className="font-bold text-primary">{category.proficiencyLabel}</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-surface-container-high overflow-hidden">
                    <motion.div
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: category.proficiencyPercent / 100 }}
                      viewport={{ once: true, amount: 'some' }}
                      transition={{ duration: 0.8, delay: 0.1 + index * 0.05, ease: [0.16, 1, 0.3, 1] }}
                      className="h-full w-full origin-left bg-primary rounded-full"
                    />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
