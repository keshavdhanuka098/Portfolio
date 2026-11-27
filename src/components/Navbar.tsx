import { useEffect, useRef, useState } from 'react';
import { FileText, Menu, X } from 'lucide-react';
import { navItems, profile, sectionIds } from '../data/profile';
import { useActiveSection } from '../hooks/useActiveSection';

interface Props {
  onOpenCV: () => void;
}

export default function Navbar({ onOpenCV }: Props) {
  const active = useActiveSection(sectionIds);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const sentinel = useRef<HTMLDivElement>(null);

  // Detect "scrolled past top" with an observer on a sentinel instead of a scroll listener.
  useEffect(() => {
    const el = sentinel.current;
    if (!el || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(([e]) => setScrolled(!e.isIntersecting), { threshold: 0 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Close the mobile menu on Escape and lock background scroll while open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  return (
    <>
      <div ref={sentinel} aria-hidden className="pointer-events-none absolute top-0 h-8 w-px" />
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
          scrolled || open ? 'border-b border-line bg-bg/90 backdrop-blur-md' : 'border-b border-transparent'
        }`}
      >
        <nav aria-label="Primary" className="container-x flex h-16 items-center justify-between">
          <a href="#home" className="flex items-center gap-2.5 font-semibold tracking-tight text-ink" onClick={() => setOpen(false)}>
            <span className="grid h-8 w-8 place-items-center rounded-lg border border-line-strong bg-surface font-mono text-xs text-accent-soft">
              KD
            </span>
            <span className="hidden sm:inline">{profile.name}</span>
          </a>

          <ul className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => {
              const isActive = active === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={isActive ? 'true' : undefined}
                    className={`relative rounded-lg px-3 py-2 text-sm transition-colors ${
                      isActive ? 'text-ink' : 'text-muted hover:text-ink'
                    }`}
                  >
                    {item.label}
                    <span
                      className={`absolute inset-x-3 -bottom-px h-px bg-accent transition-opacity duration-200 ${
                        isActive ? 'opacity-100' : 'opacity-0'
                      }`}
                    />
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2">
            <button type="button" onClick={onOpenCV} className="btn btn-ghost !min-h-10 !px-3.5">
              <FileText size={16} /> CV
            </button>
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-lg border border-line text-ink transition-colors hover:bg-white/5 lg:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
          </div>
        </nav>

        {open && (
          <div id="mobile-menu" className="container-x pb-6 lg:hidden">
            <ul className="flex flex-col gap-1 border-t border-line pt-4">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={() => setOpen(false)}
                    aria-current={active === item.id ? 'true' : undefined}
                    className={`block rounded-lg px-3 py-3 text-base transition-colors ${
                      active === item.id ? 'bg-white/5 text-ink' : 'text-muted hover:text-ink'
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </header>
    </>
  );
}
