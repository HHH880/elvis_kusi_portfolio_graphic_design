import { useEffect, useState } from 'react';

export default function CustomCursor({ enabled }: { enabled: boolean }) {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (!enabled) return;

    let animationFrameId: number;
    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;

    const handleMouseMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.closest('a, button, input, textarea, select, .interactive-card, [role="button"]')
      ) {
        setIsHovered(true);
      } else {
        setIsHovered(false);
      }
    };

    const updatePosition = () => {
      currentX += (targetX - currentX) * 0.15;
      currentY += (targetY - currentY) * 0.15;
      setPos({ x: currentX, y: currentY });
      animationFrameId = requestAnimationFrame(updatePosition);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseOver);
    animationFrameId = requestAnimationFrame(updatePosition);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
      cancelAnimationFrame(animationFrameId);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-[9999] overflow-hidden hidden md:block"
    >
      <div
        className={`absolute top-0 left-0 w-2.5 h-2.5 bg-[var(--gold)] rounded-full transition-transform duration-300 ease-out ${
          isHovered ? 'scale-[2.2] opacity-80' : 'scale-100 opacity-60'
        }`}
        style={{
          transform: `translate3d(${pos.x - 5}px, ${pos.y - 5}px, 0)`,
        }}
      />
      <div
        className={`absolute top-0 left-0 transition-transform duration-300 ease-out ${
          isHovered ? 'scale-125 -rotate-12' : 'scale-100 rotate-0'
        }`}
        style={{
          transform: `translate3d(${pos.x - 4}px, ${pos.y - 28}px, 0)`,
        }}
      >
        <svg
          viewBox="0 0 28 28"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-7 h-7 drop-shadow-md"
        >
          <path
            d="M6 22 L18 4 L24 8 L12 26 Z"
            fill="var(--ink)"
            stroke="var(--ink)"
            strokeWidth="0.5"
            strokeLinejoin="round"
          />
          <path
            d="M18 4 L21 6 L11 23 L9.5 22.5 Z"
            fill="var(--ink2)"
            stroke="none"
          />
          <path
            d="M6 22 L9.5 22.5 L12 26 L6 22 Z"
            fill="var(--gold)"
            stroke="var(--gold)"
            strokeWidth="0.3"
            strokeLinejoin="round"
          />
          <line
            x1="8"
            y1="22.8"
            x2="10.5"
            y2="25"
            stroke="var(--gold2)"
            strokeWidth="0.6"
            strokeLinecap="round"
          />
          <circle cx="11.8" cy="25.8" r="1" fill="var(--gold)" opacity="0.8" />
        </svg>
      </div>
    </div>
  );
}
