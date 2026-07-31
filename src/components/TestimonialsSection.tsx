import { TESTIMONIALS } from '../data/portfolioData';
import { motion } from 'motion/react';
import { Quote } from 'lucide-react';

export default function TestimonialsSection() {
  return (
    <section className="py-24 sm:py-32 bg-[var(--cream2)] border-y border-[var(--border)]">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 md:px-16">
        <div className="flex items-center gap-4 text-[10px] tracking-[0.45em] uppercase text-[var(--gold)] mb-3">
          <span className="text-[var(--muted2)] font-mono">04</span>
          <span className="w-8 h-[1px] bg-[var(--gold)]"></span>
          Endorsements
        </div>

        <h2 className="font-serif text-4xl sm:text-6xl font-normal leading-none text-[var(--ink)] mb-16">
          Client <br />
          <em className="italic text-[var(--gold)]">Words</em>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t, idx) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className="bg-[var(--cream)] border border-[var(--border)] p-8 sm:p-10 relative flex flex-col justify-between hover:border-[var(--gold)] transition-colors duration-300 shadow-sm"
            >
              <Quote className="w-8 h-8 text-[var(--gold3)] mb-6 opacity-60" />

              <p className="font-serif italic text-sm sm:text-base text-[var(--ink2)] leading-relaxed mb-8 relative z-10">
                "{t.quote}"
              </p>

              <div>
                <div className="w-8 h-[1px] bg-[var(--gold)] mb-4" />
                <h3 className="text-xs uppercase tracking-[0.25em] font-medium text-[var(--ink)]">
                  {t.name}
                </h3>
                <p className="text-xs text-[var(--muted)] font-light mt-0.5">
                  {t.role}, {t.company}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
