import { motion } from 'motion/react';

export default function ProcessSection() {
  const steps = [
    {
      num: '01',
      title: 'Discover',
      desc: 'I begin by listening. Understanding your brand, your audience, and the core problem you need solved. The right questions at the start prevent costly revisions at the end.',
    },
    {
      num: '02',
      title: 'Define',
      desc: 'Research becomes direction. I establish a clear creative strategy — mood, positioning, and aesthetic intent — before a single design decision is made.',
    },
    {
      num: '03',
      title: 'Design',
      desc: 'Iterative creation with structured feedback. Concepts evolve with your input through clear rounds of review — purposeful, refined, and meticulous.',
    },
    {
      num: '04',
      title: 'Deliver',
      desc: 'Production-ready files, comprehensive guidelines, and everything you need to maintain your new visual identity with confidence for years to come.',
    },
  ];

  return (
    <section id="process" className="py-24 sm:py-32 px-6 sm:px-12 md:px-16 max-w-7xl mx-auto">
      <div className="flex items-center gap-4 text-[10px] tracking-[0.45em] uppercase text-[var(--gold)] mb-3">
        <span className="text-[var(--muted2)] font-mono">03</span>
        <span className="w-8 h-[1px] bg-[var(--gold)]"></span>
        How I Work
      </div>

      <h2 className="font-serif text-4xl sm:text-6xl font-normal leading-none text-[var(--ink)] mb-16">
        My Creative <br />
        <em className="italic text-[var(--gold)]">Process</em>
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border border-[var(--border)] divide-y md:divide-y-0 md:divide-x divide-[var(--border)] bg-[var(--cream)]">
        {steps.map((step, idx) => (
          <motion.div
            key={step.num}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: idx * 0.15 }}
            className="p-8 sm:p-10 relative group hover:bg-[var(--cream2)] transition-colors duration-300 flex flex-col justify-between"
          >
            <div>
              <div className="font-serif text-5xl sm:text-6xl italic text-[var(--border)] group-hover:text-[var(--gold2)] transition-colors duration-300 mb-6 font-normal">
                {step.num}
              </div>
              <h3 className="text-xs uppercase tracking-[0.3em] font-medium text-[var(--ink)] mb-3">
                {step.title}
              </h3>
              <p className="text-xs sm:text-sm text-[var(--muted)] font-light leading-relaxed">
                {step.desc}
              </p>
            </div>

            <div className="w-full h-[2px] bg-[var(--gold)] scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-500 mt-8" />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
