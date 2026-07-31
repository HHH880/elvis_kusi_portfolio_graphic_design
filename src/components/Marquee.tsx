export default function Marquee() {
  const items = [
    'Brand Identity',
    'Print & Editorial',
    'UI / UX Design',
    'Typography',
    'Packaging Design',
    'Art Direction',
    'Visual Strategy',
    'Logo Systems',
  ];

  const repeated = [...items, ...items, ...items, ...items];

  return (
    <div className="bg-[var(--ink)] text-[var(--cream)] py-3 overflow-hidden border-y border-[var(--border)]">
      <div className="flex whitespace-nowrap animate-marquee">
        {repeated.map((item, index) => (
          <div
            key={index}
            className="flex items-center gap-8 px-8 text-[10px] font-normal tracking-[0.45em] uppercase text-[var(--cream3)] opacity-80 shrink-0"
          >
            <span>{item}</span>
            <span className="text-[var(--gold)] text-xs opacity-60">◇</span>
          </div>
        ))}
      </div>
    </div>
  );
}
