import { useEffect, useRef, useState } from 'react';
import { profile } from '../data/profile';
import { markSiteReady } from '../hooks/useSiteReady';

const MIN_TIME = 2000; // ms the sequence always plays, so it never flashes by
const MAX_WAIT = 4500; // ms: never block on a slow asset longer than this
const DISPLAY_FONT = "'Anton', 'Bebas Neue', Impact, 'Arial Narrow Bold', sans-serif";

const bootLines = ['boot keshov.dev', 'loading fonts + portrait', 'mounting projects · skills · story', 'ready'];

/** Resolves when the display font and the hero portrait are ready (or after MAX_WAIT). */
function preloadAssets(): Promise<void> {
  const font = document.fonts?.load('1em Anton').catch(() => undefined) ?? Promise.resolve();
  const photo = new Promise<void>((res) => {
    const img = new Image();
    img.src = '/profile-cutout.webp';
    if (img.decode) img.decode().then(() => res(), () => res());
    else {
      img.onload = () => res();
      img.onerror = () => res();
    }
  });
  const cap = new Promise<void>((res) => window.setTimeout(res, MAX_WAIT));
  return Promise.race([Promise.all([font, photo]).then(() => undefined), cap]);
}

/**
 * Loading screen: giant name rising out of masks, a big live counter tied to real asset loading,
 * a glowing progress line, then a two-panel curtain split while the hero animates in underneath.
 */
export default function Loader() {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const assetsReady = useRef(false);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    preloadAssets().then(() => {
      assetsReady.current = true;
    });

    let raf = 0;
    let shown = 0;
    let last = performance.now();
    let done = false;
    const t0 = performance.now();
    const step = (now: number) => {
      const elapsed = now - t0;
      const dt = Math.min(100, now - last);
      last = now;
      // Time drives it up to 88%; the last stretch only unlocks once assets are ready and the minimum time passed.
      const timed = 88 * (1 - Math.pow(1 - Math.min(1, elapsed / MIN_TIME), 2.4));
      const target = assetsReady.current && elapsed >= MIN_TIME ? 100 : timed;
      shown += (target - shown) * (1 - Math.exp(-dt / 110));
      if (target === 100 && shown > 99.4) shown = 100;
      setProgress(Math.round(shown));
      if (shown >= 100 && !done) {
        done = true;
        window.setTimeout(() => {
          setLeaving(true);
          markSiteReady();
        }, 220);
        window.setTimeout(() => setVisible(false), 220 + 1000);
        return;
      }
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(raf);
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  useEffect(() => {
    if (!visible) document.body.style.overflow = '';
  }, [visible]);

  if (!visible) return null;
  const [first, last] = profile.name.toUpperCase().split(' ');

  const word = (w: string, base: number) =>
    w.split('').map((ch, i) => (
      <span key={i} aria-hidden className="loader-mask">
        <span className="loader-rise" style={{ animationDelay: `${base + i * 50}ms` }}>
          {ch}
        </span>
      </span>
    ));

  return (
    <div role="status" aria-label="Loading portfolio" className={`loader fixed inset-0 z-[100] ${leaving ? 'is-leaving' : ''}`}>
      <div className="loader-panel loader-panel-top" />
      <div className="loader-panel loader-panel-bottom" />

      <div className="loader-content absolute inset-0 flex flex-col justify-between px-6 py-7 sm:px-10 sm:py-9">
        {/* top row: boot log + tag */}
        <div className="flex items-start justify-between gap-6">
          <ul className="font-mono text-[0.7rem] leading-6 text-subtle sm:text-xs" aria-hidden>
            {bootLines.map((line, i) => (
              <li key={line} className="loader-line" style={{ animationDelay: `${150 + i * 420}ms` }}>
                <span className="text-accent-soft">&gt;</span> {line}
                {i === bootLines.length - 1 && progress >= 100 && <span className="ml-1 text-emerald-400">✓</span>}
              </li>
            ))}
          </ul>
          <span className="loader-line hidden font-mono text-xs tracking-[0.2em] text-subtle sm:block" style={{ animationDelay: '300ms' }}>
            PORTFOLIO · {new Date().getFullYear()}
          </span>
        </div>

        {/* centre: giant name */}
        <h2
          aria-label={profile.name}
          className="select-none text-center font-normal uppercase leading-[0.92] text-white"
          style={{ fontFamily: DISPLAY_FONT, fontSize: 'clamp(4.2rem, 17vw, 13rem)' }}
        >
          <span className="block">{word(first, 250)}</span>
          <span className="block">{word(last, 520)}</span>
        </h2>

        {/* bottom: role + counter + progress */}
        <div>
          <div className="flex items-end justify-between gap-6">
            <p className="loader-line font-mono text-[0.7rem] uppercase tracking-[0.2em] text-accent-soft sm:text-xs" style={{ animationDelay: '1000ms' }}>
              Full Stack · AI · DSA
            </p>
            <span
              className="tabular-nums leading-none text-ink"
              style={{ fontFamily: DISPLAY_FONT, fontSize: 'clamp(3.5rem, 11vw, 8rem)' }}
              aria-hidden
            >
              {String(progress).padStart(3, '0')}
              <span className="ml-1 align-top text-[0.35em] text-subtle">%</span>
            </span>
          </div>
          <div className="mt-4 h-[2px] w-full overflow-hidden bg-white/10">
            <div
              className="h-full origin-left bg-gradient-to-r from-accent to-accent-soft shadow-[0_0_14px_rgb(96_165_250/0.9)]"
              style={{ transform: `scaleX(${progress / 100})` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
