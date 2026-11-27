import { useEffect, useState } from 'react';
import { profile } from '../data/profile';

const DURATION = 2400; // ms for the counter to reach 100

const bootLines = [
  'boot keshov.dev',
  'loading react · typescript · node.js',
  'mounting achievements · skills · projects',
  'ready',
];

/**
 * Boot-sequence loading screen: typed log lines, animated name reveal, a live 0-100 counter,
 * then a two-panel curtain split. Plays on every page load (also for reduced-motion users, where the animation is simply instant).
 */
export default function Loader() {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    if (!visible) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    let raf = 0;
    const startAt = performance.now();
    const step = (now: number) => {
      const p = Math.min(1, (now - startAt) / DURATION);
      // ease-out so the counter slows near 100
      setProgress(Math.round((1 - Math.pow(1 - p, 2.2)) * 100));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);

    const leave = window.setTimeout(() => setLeaving(true), DURATION + 250);
    const remove = window.setTimeout(() => {
      setVisible(false);
    }, DURATION + 1100);

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(leave);
      window.clearTimeout(remove);
      document.body.style.overflow = prevOverflow;
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <div role="status" aria-label="Loading portfolio" className={`loader fixed inset-0 z-[100] ${leaving ? 'is-leaving' : ''}`}>
      <div className="loader-panel loader-panel-top" />
      <div className="loader-panel loader-panel-bottom" />

      <div className="loader-content absolute inset-0 grid place-items-center px-6">
        <div className="w-full max-w-md">
          <ul className="font-mono text-xs leading-6 text-subtle sm:text-sm" aria-hidden>
            {bootLines.map((line, i) => (
              <li key={line} className="loader-line" style={{ animationDelay: `${150 + i * 480}ms` }}>
                <span className="text-accent-soft">&gt;</span> {line}
                {i === bootLines.length - 1 && <span className="ml-1 text-emerald-400">✓</span>}
              </li>
            ))}
          </ul>

          <h2 className="mt-8 text-4xl font-semibold tracking-tight text-ink sm:text-5xl" aria-label={profile.name}>
            {profile.name.split('').map((ch, i) => (
              <span key={i} aria-hidden className="loader-letter" style={{ animationDelay: `${300 + i * 55}ms` }}>
                {ch === ' ' ? ' ' : ch}
              </span>
            ))}
          </h2>
          <p className="loader-line mt-2 font-mono text-xs uppercase tracking-[0.2em] text-accent-soft" style={{ animationDelay: '1000ms' }}>
            Full Stack · AI · DSA
          </p>

          <div className="mt-10 flex items-end justify-between font-mono">
            <span className="text-xs uppercase tracking-[0.2em] text-subtle">Loading</span>
            <span className="text-3xl tabular-nums text-ink">
              {String(progress).padStart(3, '0')}
              <span className="text-base text-subtle">%</span>
            </span>
          </div>
          <div className="mt-3 h-px w-full bg-line-strong">
            <div className="h-full origin-left bg-accent" style={{ transform: `scaleX(${progress / 100})` }} />
          </div>
        </div>
      </div>
    </div>
  );
}
