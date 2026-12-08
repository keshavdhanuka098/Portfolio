import { useEffect, useRef, type CSSProperties, type ElementType, type ReactNode } from 'react';

// One shared observer for every reveal element (cheaper than one per element).
let sharedObserver: IntersectionObserver | null = null;
function getObserver() {
  if (!sharedObserver && 'IntersectionObserver' in window) {
    sharedObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            sharedObserver?.unobserve(entry.target);
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    );
  }
  return sharedObserver;
}

interface RevealProps {
  children: ReactNode;
  as?: ElementType;
  delay?: number;
  className?: string;
  variant?: 'up' | 'blur' | 'left' | 'scale';
}

/** Fades/slides content in once when it enters the viewport. Opacity + transform only. */
export default function Reveal({ children, as: Tag = 'div', delay = 0, className = '', variant = 'up' }: RevealProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = getObserver();
    if (!observer) {
      el.classList.add('in');
      return;
    }
    observer.observe(el);
    return () => observer.unobserve(el);
  }, []);

  return (
    <Tag ref={ref} className={`reveal reveal-${variant} ${className}`} style={{ '--d': `${delay}ms` } as CSSProperties}>
      {children}
    </Tag>
  );
}
