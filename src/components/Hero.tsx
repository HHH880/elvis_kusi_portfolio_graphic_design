import { motion } from 'motion/react';
import { ArrowDown } from 'lucide-react';

export default function Hero() {
  return (
    <section
      id="hero"
      className="min-h-screen relative overflow-hidden flex flex-col justify-between pt-32 pb-12 px-6 sm:px-12 md:px-16 max-w-7xl mx-auto"
    >
      {/* Decorative center grid lines */}
      <div className="absolute top-0 left-1/2 w-[1px] h-full bg-[var(--border)] opacity-40 pointer-events-none -translate-x-1/2 hidden md:block" />
      <div className="absolute top-1/2 left-0 right-0 h-[1px] bg-[var(--border)] opacity-30 pointer-events-none hidden md:block" />

      {/* Decorative large monogram behind text */}
      <div className="absolute right-6 sm:right-16 top-1/2 -translate-y-1/2 font-serif text-[120px] sm:text-[180px] md:text-[240px] italic text-[var(--cream3)] opacity-60 leading-none select-none pointer-events-none">
        EK
      </div>

      {/* Main hero title content */}
      <div className="relative z-10 my-auto pt-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="inline-flex items-center gap-3 text-xs sm:text-sm tracking-[0.45em] uppercase text-[var(--gold)] font-normal mb-6"
        >
          <span className="w-8 h-[1px] bg-[var(--gold)] inline-block"></span>
          Brand · Editorial · Digital
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="font-serif text-5xl sm:text-7xl md:text-9xl font-normal leading-[0.9] tracking-tight text-[var(--ink)]"
        >
          Design <br />
          <em className="font-serif italic text-[var(--gold)]">that</em> <br />
          Speaks.
        </motion.h1>
      </div>

      {/* Hero footer elements */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.7 }}
        className="relative z-10 grid grid-cols-1 md:grid-cols-3 items-end gap-8 pt-12 border-t border-[var(--border)]/60"
      >
        <p className="text-sm font-light text-[var(--muted)] max-w-sm leading-relaxed">
          I'm <strong className="font-normal text-[var(--ink)]">Elvis Kusi</strong> — a graphic designer who crafts visual identities, editorial systems, and digital experiences that leave a lasting impression.
        </p>

        <div className="hidden md:flex flex-col items-center gap-2 text-[9px] tracking-[0.4em] uppercase text-[var(--muted2)]">
          <div className="w-[1px] h-12 bg-[var(--border)] relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full bg-[var(--gold)] animate-marquee" />
          </div>
          <span className="flex items-center gap-1">
            Scroll <ArrowDown className="w-3 h-3 text-[var(--gold)] animate-bounce" />
          </span>
        </div>

        <div className="flex flex-col items-start md:items-end gap-2 text-left md:text-right">
          <div className="inline-flex items-center gap-2 border border-[var(--border2)] px-4 py-2 text-[10px] tracking-[0.25em] uppercase text-[var(--muted)]">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-gpulse"></span>
            Available for projects
          </div>
          <div className="text-xs text-[var(--muted2)] tracking-widest font-light">
            Based in Ghana · Remote Worldwide
          </div>
        </div>
      </motion.div>
    </section>
  );
}
