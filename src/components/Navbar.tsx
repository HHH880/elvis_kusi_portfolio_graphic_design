import { useState, useEffect } from 'react';
import { Menu, X, Sun, Moon } from 'lucide-react';

interface NavbarProps {
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;
}

export default function Navbar({ darkMode, setDarkMode }: NavbarProps) {
  const [isStuck, setIsStuck] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsStuck(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Work', href: '#work' },
    { name: 'Process', href: '#process' },
    { name: 'Skills', href: '#skills' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <>
      <nav
        id="nav"
        className={`fixed top-0 left-0 right-0 z-[200] px-6 sm:px-12 md:px-16 transition-all duration-500 flex items-center justify-between border-b ${
          isStuck
            ? 'py-4 sm:py-5 bg-[var(--cream)]/90 backdrop-blur-md border-[var(--border)] shadow-sm'
            : 'py-6 sm:py-8 bg-transparent border-transparent'
        }`}
      >
        <a
          href="#"
          id="nav-logo"
          className="font-serif text-lg sm:text-xl font-normal tracking-[0.2em] uppercase text-[var(--ink)] flex items-baseline gap-1"
        >
          <span>Elvis Kusi</span>
          <sup className="text-[9px] tracking-normal font-sans text-[var(--gold)] font-medium">®</sup>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-10">
          <ul className="flex items-center gap-8 list-none m-0 p-0">
            {navLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  className="text-[11px] font-normal tracking-[0.25em] uppercase text-[var(--muted)] hover:text-[var(--ink)] relative transition-colors duration-300 py-1 after:content-[''] after:absolute after:bottom-0 after:left-1/2 after:right-1/2 after:h-[1px] after:bg-[var(--gold)] hover:after:left-0 hover:after:right-0 after:transition-all after:duration-300"
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>

          {/* Dark mode toggle */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            id="theme-toggle"
            aria-label="Toggle dark mode"
            className="p-2 border border-[var(--border)] rounded-full text-[var(--ink)] hover:border-[var(--gold)] hover:text-[var(--gold)] transition-colors"
          >
            {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <a
            href="#contact"
            id="nav-hire-btn"
            className="text-[10px] tracking-[0.3em] uppercase font-medium text-[var(--ink)] border border-[var(--border2)] px-6 py-2.5 transition-all duration-300 hover:bg-[var(--ink)] hover:text-[var(--cream)] hover:border-[var(--ink)]"
          >
            Hire Me
          </a>
        </div>

        {/* Mobile controls */}
        <div className="flex md:hidden items-center gap-3">
          <button
            onClick={() => setDarkMode(!darkMode)}
            aria-label="Toggle dark mode"
            className="p-2 border border-[var(--border)] rounded-full text-[var(--ink)] hover:border-[var(--gold)]"
          >
            {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
          <button
            onClick={() => setMobileMenuOpen(true)}
            id="hamburger-btn"
            aria-label="Open Menu"
            className="p-2 text-[var(--ink)] focus:outline-none"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-overlay"
          className="fixed inset-0 z-[300] bg-[var(--cream)] flex flex-col items-center justify-center gap-8 animate-in fade-in duration-300"
        >
          <button
            onClick={() => setMobileMenuOpen(false)}
            id="close-mobile-nav"
            className="absolute top-6 right-6 text-xs tracking-[0.3em] uppercase text-[var(--muted)] flex items-center gap-2 p-2 hover:text-[var(--ink)]"
          >
            <X className="w-5 h-5" /> Close
          </button>

          <div className="text-[var(--gold)] text-xs tracking-[0.4em] uppercase mb-4">Navigation</div>

          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="font-serif text-3xl italic text-[var(--ink)] hover:text-[var(--gold)] transition-colors"
            >
              {link.name}
            </a>
          ))}

          <a
            href="#contact"
            onClick={() => setMobileMenuOpen(false)}
            className="mt-6 text-xs tracking-[0.3em] uppercase border border-[var(--gold)] text-[var(--gold)] px-8 py-3 hover:bg-[var(--gold)] hover:text-[var(--ink)] transition-colors"
          >
            Hire Me
          </a>
        </div>
      )}
    </>
  );
}
