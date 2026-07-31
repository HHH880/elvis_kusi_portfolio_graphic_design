import { SKILLS, SOFTWARE_TOOLS, SPECIALIZATIONS } from '../data/portfolioData';
import { motion } from 'motion/react';

export default function SkillsSection() {
  return (
    <section id="skills" className="py-24 sm:py-32 px-6 sm:px-12 md:px-16 max-w-7xl mx-auto">
      <div className="flex items-center gap-4 text-[10px] tracking-[0.45em] uppercase text-[var(--gold)] mb-3">
        <span className="text-[var(--muted2)] font-mono">05</span>
        <span className="w-8 h-[1px] bg-[var(--gold)]"></span>
        Expertise
      </div>

      <h2 className="font-serif text-4xl sm:text-6xl font-normal leading-none text-[var(--ink)] mb-16">
        Skills & <br />
        <em className="italic text-[var(--gold)]">Tools</em>
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
        {/* Left column: Proficiency Bars */}
        <div className="lg:col-span-6 space-y-6">
          <div className="text-[10px] tracking-[0.4em] uppercase text-[var(--muted2)] pb-3 border-b border-[var(--border)]">
            Design Proficiency
          </div>

          <div className="space-y-6 pt-2">
            {SKILLS.map((sk) => (
              <div key={sk.name} className="space-y-2">
                <div className="flex justify-between items-center text-xs uppercase tracking-widest font-medium text-[var(--ink2)]">
                  <span>{sk.name}</span>
                  <span className="text-[var(--gold)] font-mono">{sk.percentage}%</span>
                </div>
                <div className="h-[2px] bg-[var(--border2)] w-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${sk.percentage}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, ease: 'easeOut' }}
                    className="h-full bg-gradient-to-r from-[var(--gold)] to-[var(--gold2)]"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right column: Software & Specializations */}
        <div className="lg:col-span-6 space-y-10">
          <div>
            <div className="text-[10px] tracking-[0.4em] uppercase text-[var(--muted2)] pb-3 border-b border-[var(--border)] mb-6">
              Software Mastery
            </div>
            <div className="flex flex-wrap gap-2.5">
              {SOFTWARE_TOOLS.map((tool) => (
                <span
                  key={tool}
                  className="text-[10px] tracking-[0.2em] uppercase px-4 py-2 border border-[var(--border)] text-[var(--muted)] hover:border-[var(--gold)] hover:text-[var(--gold)] hover:bg-[var(--gold)]/5 transition-colors cursor-default"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>

          <div>
            <div className="text-[10px] tracking-[0.4em] uppercase text-[var(--muted2)] pb-3 border-b border-[var(--border)] mb-6">
              Specializations
            </div>
            <div className="flex flex-wrap gap-2.5">
              {SPECIALIZATIONS.map((spec) => (
                <span
                  key={spec}
                  className="text-[10px] tracking-[0.2em] uppercase px-4 py-2 border border-[var(--border)] text-[var(--muted)] hover:border-[var(--gold)] hover:text-[var(--gold)] hover:bg-[var(--gold)]/5 transition-colors cursor-default"
                >
                  {spec}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
