import { ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[var(--ink)] text-[var(--cream)] py-12 px-6 sm:px-12 md:px-16 border-t border-[var(--border)]">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="font-serif text-lg tracking-[0.2em] uppercase text-[var(--cream3)]">
          Elvis <em className="italic text-[var(--gold2)]">Kusi</em>
        </div>

        <div className="text-[10px] tracking-[0.25em] uppercase text-[var(--muted2)] text-center">
          © {new Date().getFullYear()} Elvis Kusi · All Rights Reserved
        </div>

        <button
          onClick={scrollToTop}
          id="back-to-top"
          className="text-[9px] uppercase tracking-[0.3em] text-[var(--muted2)] hover:text-[var(--gold2)] flex items-center gap-2 border border-[var(--border)] px-4 py-2 hover:border-[var(--gold2)] transition-colors"
        >
          <span>Top</span>
          <ArrowUp className="w-3.5 h-3.5" />
        </button>
      </div>
    </footer>
  );
}
