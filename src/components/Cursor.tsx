import { useEffect, useRef } from 'react';

/**
 * Custom cursor: an exact-position dot plus a trailing ring that grows over interactive elements.
 * Only runs for fine pointers (mouse/trackpad). Touch devices and reduced-motion keep the native
 * cursor. The native cursor is hidden only after the first real mouse move, so it can never vanish
 * without a replacement. Also feeds --mx/--my to cards (spotlight) and --tx/--ty to buttons (magnetic).
 */
export default function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const root = document.documentElement;
    const d = dot.current!;
    const r = ring.current!;

    let x = -100, y = -100, rx = -100, ry = -100;
    let raf = 0;
    let shown = false;
    let magnet: HTMLElement | null = null;

    const INTERACTIVE = 'a[href], button, summary, [role="button"], input, textarea, select, label';

    const loop = () => {
      rx += (x - rx) * (calm ? 1 : 0.18);
      ry += (y - ry) * (calm ? 1 : 0.18);
      d.style.transform = `translate3d(${x}px,${y}px,0)`;
      r.style.transform = `translate3d(${rx}px,${ry}px,0)`;
      raf = requestAnimationFrame(loop);
    };

    const show = () => {
      if (shown) return;
      shown = true;
      root.classList.add('has-cursor');
      d.style.opacity = '1';
      r.style.opacity = '1';
      raf = requestAnimationFrame(loop);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      x = e.clientX;
      y = e.clientY;
      if (!shown) {
        rx = x;
        ry = y;
        show();
      }

      const target = e.target as Element | null;
      const hot = !!target?.closest(INTERACTIVE);
      const onCard = !hot && !!target?.closest('.card');
      r.dataset.state = hot ? 'hover' : onCard ? 'card' : '';
      d.dataset.state = hot ? 'hover' : '';

      const card = target?.closest<HTMLElement>('.card');
      if (card) {
        const b = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${e.clientX - b.left}px`);
        card.style.setProperty('--my', `${e.clientY - b.top}px`);
      }

      const btn = target?.closest<HTMLElement>('.btn') ?? null;
      if (magnet && magnet !== btn) {
        magnet.style.setProperty('--tx', '0px');
        magnet.style.setProperty('--ty', '0px');
      }
      magnet = btn;
      if (btn && !calm) {
        const b = btn.getBoundingClientRect();
        btn.style.setProperty('--tx', `${(e.clientX - (b.left + b.width / 2)) * 0.18}px`);
        btn.style.setProperty('--ty', `${(e.clientY - (b.top + b.height / 2)) * 0.28}px`);
      }
    };

    const down = () => (r.dataset.press = '1');
    const up = () => delete r.dataset.press;
    const leave = () => {
      d.style.opacity = '0';
      r.style.opacity = '0';
    };
    const enter = () => {
      if (!shown) return;
      d.style.opacity = '1';
      r.style.opacity = '1';
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', down);
    window.addEventListener('pointerup', up);
    document.documentElement.addEventListener('mouseleave', leave);
    document.documentElement.addEventListener('mouseenter', enter);
    return () => {
      cancelAnimationFrame(raf);
      root.classList.remove('has-cursor');
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', down);
      window.removeEventListener('pointerup', up);
      document.documentElement.removeEventListener('mouseleave', leave);
      document.documentElement.removeEventListener('mouseenter', enter);
    };
  }, []);

  return (
    <>
      <div ref={ring} className="cursor-ring" aria-hidden />
      <div ref={dot} className="cursor-dot" aria-hidden />
    </>
  );
}
