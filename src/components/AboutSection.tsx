import { SERVICES } from '../data/portfolioData';
import { motion } from 'motion/react';

export default function AboutSection() {
  return (
    <section id="about" className="py-24 sm:py-32 px-6 sm:px-12 md:px-16 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left portrait column */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-5 relative max-w-md mx-auto lg:max-w-none"
        >
          <div className="relative border border-[var(--border)] bg-[var(--cream2)] aspect-[3/4] overflow-hidden group">
            <img
              src="https://raw.githubusercontent.com/HHH880/portfolio_graphic_Design/main/ME.jpeg"
              alt="Elvis Kusi"
              onError={(e) => {
                const target = e.currentTarget;
                if (!target.dataset.retried) {
                  target.dataset.retried = 'true';
                  target.src = '/ME.jpeg';
                }
              }}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute bottom-6 left-0 bg-[var(--ink)] text-[var(--cream)] px-5 py-2 text-[9px] tracking-[0.4em] uppercase font-medium">
              Elvis Kusi
            </div>
          </div>
          {/* Decorative frame corner accents */}
          <div className="absolute -top-3 -left-3 w-10 h-10 border-t border-l border-[var(--gold)] pointer-events-none" />
          <div className="absolute -bottom-3 -right-3 w-10 h-10 border-b border-r border-[var(--gold)] pointer-events-none" />
        </motion.div>

        {/* Right bio & services content */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-7 flex flex-col justify-center"
        >
          <div className="flex items-center gap-4 text-[10px] tracking-[0.45em] uppercase text-[var(--gold)] mb-3">
            <span className="text-[var(--muted2)] font-mono">01</span>
            <span className="w-8 h-[1px] bg-[var(--gold)]"></span>
            About Me
          </div>

          <h2 className="font-serif text-4xl sm:text-6xl font-normal leading-tight text-[var(--ink)] mb-8">
            The Art of <br />
            <em className="italic text-[var(--gold)]">Intentional</em> Design
          </h2>

          <p className="font-serif italic text-xl sm:text-2xl text-[var(--ink2)] leading-relaxed mb-6">
            Every brand deserves a voice that's impossible to ignore and impossible to forget.
          </p>

          <p className="text-sm sm:text-base font-light text-[var(--muted)] leading-relaxed mb-4">
            I'm <strong className="font-medium text-[var(--ink)]">Elvis Kusi</strong>, a graphic designer with a deep passion for creating purposeful, refined visual work. My practice spans <strong className="font-medium text-[var(--ink)]">brand identity</strong>, <strong className="font-medium text-[var(--ink)]">print & editorial design</strong>, and <strong className="font-medium text-[var(--ink)]">UI/UX</strong> — bringing the same level of craft and strategic thinking to every format.
          </p>

          <p className="text-sm sm:text-base font-light text-[var(--muted)] leading-relaxed mb-10">
            I believe great design lives at the intersection of beauty and function. Whether shaping a brand system from the ground up or designing a digital product, I obsess over the details that make the difference between good and extraordinary.
          </p>

          {/* Services breakdown */}
          <div className="border-t border-[var(--border)] pt-8">
            <div className="text-[10px] tracking-[0.4em] uppercase text-[var(--muted2)] mb-6">
              Core Services
            </div>

            <div className="divide-y divide-[var(--border)]">
              {SERVICES.map((svc) => (
                <div key={svc.num} className="py-5 flex gap-6 items-start group">
                  <span className="text-xs font-mono text-[var(--muted2)] pt-1">{svc.num}</span>
                  <div>
                    <h3 className="text-sm uppercase tracking-wider font-medium text-[var(--ink)] group-hover:text-[var(--gold)] transition-colors mb-1">
                      {svc.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[var(--muted)] font-light leading-relaxed">
                      {svc.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
