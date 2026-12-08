import { useEffect, useRef, useState } from 'react';
import {
  cubicBezier,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from 'motion/react';
import { ArrowUpRight, Github } from 'lucide-react';
import { projects, type Project } from '../data/projects';
import SectionHeading from './SectionHeading';

/** Pinned, scroll-driven timeline on desktop; a plain stacked list on phones / reduced motion. */
function useIsDesktop() {
  const query = '(min-width: 1024px) and (min-height: 600px)';
  const [yes, setYes] = useState(() => typeof window !== 'undefined' && window.matchMedia(query).matches);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const on = () => setYes(mq.matches);
    on();
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  return yes;
}

// "RoyalThrottle" -> "Royal Throttle" so the giant title can wrap instead of overflowing.
const displayTitle = (t: string) => t.replace(/([a-z])([A-Z])/g, '$1 $2');

function Links({ project }: { project: Project }) {
  const hot = !!project.ongoing;
  return (
    <div className="flex flex-wrap gap-3">
      {project.github && (
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className={`btn !min-h-10 ${hot ? 'bg-white text-[#0b1530] hover:bg-white/90' : 'btn-ghost'}`}
          aria-label={`${project.title} on GitHub (opens in a new tab)`}
        >
          <Github size={16} /> GitHub
        </a>
      )}
      {project.live && (
        <a
          href={project.live}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-primary !min-h-10"
          aria-label={`${project.title} live demo (opens in a new tab)`}
        >
          Live Demo <ArrowUpRight size={16} />
        </a>
      )}
    </div>
  );
}

function CardBody({ project, index, total, showTitle }: { project: Project; index: number; total: number; showTitle: boolean }) {
  const hot = !!project.ongoing;
  const chips = project.stack.flatMap((g) => g.items);
  return (
    <div className="relative">
      <div className="flex items-center justify-between gap-4">
        <span className={`font-mono text-[0.7rem] tracking-[0.2em] ${hot ? 'text-white/70' : 'text-subtle'}`}>
          PROJECT {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
        </span>
        {hot ? (
          <span className="inline-flex items-center gap-2 rounded-full bg-black/25 px-2.5 py-1 font-mono text-[0.65rem] font-bold tracking-[0.14em] text-white ring-1 ring-white/30">
            <span className="pulse-dot relative inline-block h-1.5 w-1.5 rounded-full bg-white text-white" aria-hidden />
            ONGOING
          </span>
        ) : (
          <span className="rounded-full px-2.5 py-1 font-mono text-[0.65rem] tracking-[0.14em] text-subtle ring-1 ring-line-strong">
            SHIPPED
          </span>
        )}
      </div>

      {showTitle && <h3 className="mt-5 text-3xl font-bold tracking-tight text-ink">{project.title}</h3>}
      <p
        className={`${showTitle ? 'mt-1' : 'mt-5'} text-lg font-bold uppercase leading-snug tracking-wide ${
          hot ? 'text-white' : 'text-accent-soft'
        }`}
      >
        {project.tagline}
      </p>
      <p className={`mt-2 text-sm leading-relaxed ${hot ? 'text-white/80' : 'text-muted'}`}>{project.description}</p>

      <ol className="mt-4 space-y-1.5">
        {project.highlights.map((h, i) => (
          <li key={h} className={`flex items-start gap-3 text-sm font-medium ${hot ? 'text-white' : 'text-ink'}`}>
            <span
              className={`mt-px inline-flex h-5 min-w-5 items-center justify-center rounded-[5px] px-1 font-mono text-[0.6rem] font-bold ${
                hot ? 'bg-black/30 text-white' : 'bg-accent/15 text-accent-soft'
              }`}
            >
              {String(i + 1).padStart(2, '0')}
            </span>
            {h}
          </li>
        ))}
      </ol>

      <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Tech stack">
        {chips.map((t) => (
          <li
            key={t}
            className={`rounded-md px-2 py-0.5 font-mono text-[0.65rem] ${
              hot ? 'bg-white/15 text-white' : 'bg-white/[0.05] text-muted ring-1 ring-line'
            }`}
          >
            {t}
          </li>
        ))}
      </ul>

      <div className={`mt-5 flex items-center justify-between gap-3 border-t pt-4 ${hot ? 'border-white/20' : 'border-line'}`}>
        <Links project={project} />
      </div>
    </div>
  );
}

const cardSkin = (hot: boolean) =>
  hot
    ? 'border-white/20 !bg-[linear-gradient(135deg,#2f6df0_0%,#1d4ed8_55%,#172a7a_100%)] shadow-[0_40px_120px_-30px_rgb(59_130_246/0.75)]'
    : '!bg-[#0e0e12] shadow-[0_40px_100px_-40px_rgb(0_0_0/0.9)]';

/* ---------- desktop: scroll-driven timeline ---------- */

// enter decelerates into place, hold is linear, exit accelerates away
const easeEnter = cubicBezier(0.16, 1, 0.3, 1);
const easeExit = cubicBezier(0.55, 0, 0.9, 0.45);
const linear = (t: number) => t;
const EASE_FULL = [easeEnter, linear, easeExit];

function TimelineItem({
  project,
  index,
  total,
  progress,
  mx,
  my,
}: {
  project: Project;
  index: number;
  total: number;
  progress: MotionValue<number>;
  mx: MotionValue<number>;
  my: MotionValue<number>;
}) {
  const hot = !!project.ongoing;
  const last = index === total - 1;
  const cardLeft = index % 2 === 0; // card on the left, giant title on the right (and vice versa)
  const s = cardLeft ? -1 : 1; // side of the card relative to the centre line

  // u runs 0..total; card `index` is centred while u is roughly index-0.1 .. index+0.4
  const u = useTransform(progress, (p) => p * total);
  const r = last ? [index - 0.7, index - 0.1, total] : [index - 0.7, index - 0.1, index + 0.55, index + 1.15];
  const ease = last ? EASE_FULL.slice(0, 2) : EASE_FULL;
  const map = (a: number | string, b: number | string, c: number | string, d: number | string) =>
    (last ? [a, b, b] : [a, b, c, d]) as number[];
  const tween = (out: number[]) => useTransform(u, r, out, { ease });

  const y = tween(map('75vh', '0vh', '0vh', '-70vh'));
  const x = tween(map(s * 60, 0, 0, s * -90));
  const rotateX = tween(map(38, 5, 5, -34));
  const rotateYBase = tween(map(s * -34, s * -9, s * -9, s * 26));
  const rotateZ = tween(map(s * 7, s * -2.2, s * -2.2, s * 9));
  const scale = tween(map(0.86, 1, 1, 0.88));

  // pointer parallax: the card leans slightly toward the cursor
  const rotateY = useTransform([rotateYBase, mx], ([a, b]: number[]) => a + b * 5);
  const rotateXm = useTransform([rotateX, my], ([a, b]: number[]) => a - b * 4);

  // Cards fade out a little before they finish travelling; titles use a tighter window so a
  // title never lands on top of the card that is still leaving the same side.
  const opacity = useTransform(
    u,
    last ? [index - 0.7, index - 0.1, total] : [index - 0.7, index - 0.1, index + 0.4, index + 0.95],
    last ? [0, 1, 1] : [0, 1, 1, 0],
  );
  const titleOpacity = useTransform(
    u,
    last ? [index - 0.05, index + 0.2, total] : [index - 0.05, index + 0.2, index + 0.3, index + 0.55],
    last ? [0, 1, 1] : [0, 1, 1, 0],
  );
  const titleX = useTransform(u, r, map(-s * 90, 0, 0, -s * 90), { ease });
  const titleScale = useTransform(u, r, map(0.94, 1, 1, 0.94));
  const ghostY = useTransform(u, [index - 0.5, index + 1], [60, -60]);

  const visibility = useTransform(opacity, (o) => (o < 0.02 ? 'hidden' : 'visible'));
  const pointerEvents = useTransform(opacity, (o) => (o > 0.6 ? 'auto' : 'none'));

  return (
    <motion.div style={{ visibility, pointerEvents }} className="absolute inset-0 flex items-center">
      <div className="container-x grid w-full grid-cols-2 items-center gap-16">
        {/* giant title */}
        <motion.div
          style={{ x: titleX, scale: titleScale, opacity: titleOpacity, willChange: 'transform, opacity' }}
          className={`relative flex items-center gap-5 ${cardLeft ? 'order-2 justify-start' : 'order-1 justify-end text-right'}`}
        >
          <motion.span
            aria-hidden
            style={{ y: ghostY, WebkitTextStroke: '1px rgb(255 255 255 / 0.09)' }}
            className={`pointer-events-none absolute -top-[7.5rem] select-none font-black leading-none text-transparent ${
              cardLeft ? '-left-6' : '-right-6'
            }`}
          >
            <span style={{ fontSize: 'clamp(9rem, 17vw, 16rem)' }}>{String(index + 1).padStart(2, '0')}</span>
          </motion.span>
          <span
            aria-hidden
            className={`relative h-[4.2rem] w-1.5 shrink-0 rounded-full bg-accent shadow-[0_0_24px_rgb(59_130_246/0.8)] ${
              cardLeft ? '' : 'order-2'
            }`}
          />
          <h3
            className="relative bg-gradient-to-b from-white via-white to-blue-200/70 bg-clip-text font-black uppercase leading-[0.88] tracking-tight text-transparent"
            style={{ fontSize: 'clamp(3rem, 6.2vw, 6.25rem)' }}
          >
            {displayTitle(project.title)}
          </h3>
        </motion.div>

        {/* tilted card */}
        <motion.article
          style={{
            opacity,
            x,
            y,
            rotateX: rotateXm,
            rotateY,
            rotateZ,
            scale,
            transformPerspective: 1400,
            willChange: 'transform, opacity',
          }}
          className={`card group relative overflow-hidden p-7 !transition-none ${cardSkin(hot)} ${
            cardLeft ? 'order-1' : 'order-2'
          }`}
        >
          <div aria-hidden className="pointer-events-none absolute inset-0 bg-[linear-gradient(115deg,rgb(255_255_255/0.10),transparent_38%)]" />
          <CardBody project={project} index={index} total={total} showTitle={false} />
        </motion.article>
      </div>
    </motion.div>
  );
}

/** Section backdrop: calm slate with a fine grid and one soft cool light. Restrained on purpose. */
function Backdrop({ progress }: { progress: MotionValue<number> }) {
  const gridY = useTransform(progress, [0, 1], [0, -240]);
  const glowX = useTransform(progress, [0, 0.5, 1], ['30%', '70%', '40%']);

  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 overflow-hidden bg-[#080a0f]"
      style={{ maskImage: 'linear-gradient(to bottom, transparent, #000 10%, #000 90%, transparent)' }}
    >
      {/* soft light that follows the scroll */}
      <motion.div
        style={{ left: glowX }}
        className="absolute top-[42%] h-[44rem] w-[60rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(56_104_190/0.16),transparent)]"
      />

      {/* fine grid, barely there */}
      <motion.div
        style={{
          y: gridY,
          backgroundImage:
            'linear-gradient(rgb(255 255 255 / 0.035) 1px, transparent 1px), linear-gradient(90deg, rgb(255 255 255 / 0.035) 1px, transparent 1px)',
          backgroundSize: '72px 72px',
          maskImage: 'radial-gradient(ellipse 80% 75% at 50% 50%, #000 25%, transparent 100%)',
        }}
        className="absolute inset-x-0 -top-[250px] bottom-0"
      />

      {/* vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,rgb(0_0_0/0.55)_100%)]" />
    </div>
  );
}

function Timeline() {
  const ref = useRef<HTMLDivElement>(null);
  const total = projects.length;
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  // Spring-smoothed progress drives every visual: wheel "steps" turn into continuous motion.
  const smooth = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.35, restDelta: 0.0005 });

  const [active, setActive] = useState(0);
  useMotionValueEvent(smooth, 'change', (p) => setActive(Math.min(total - 1, Math.floor(p * total + 0.15))));

  // While the scene is pinned, tell the global 3D background to stop rendering (frees the GPU for this).
  useMotionValueEvent(scrollYProgress, 'change', (p) => {
    const root = document.documentElement;
    if (p > 0.003 && p < 0.997) root.dataset.pinned = '1';
    else delete root.dataset.pinned;
  });
  useEffect(() => () => void delete document.documentElement.dataset.pinned, []);

  // pointer parallax
  const mxRaw = useMotionValue(0);
  const myRaw = useMotionValue(0);
  const mx = useSpring(mxRaw, { stiffness: 80, damping: 18 });
  const my = useSpring(myRaw, { stiffness: 80, damping: 18 });
  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse') return;
    mxRaw.set((e.clientX / window.innerWidth - 0.5) * 2);
    myRaw.set((e.clientY / window.innerHeight - 0.5) * 2);
  };

  const fill = useTransform(smooth, [0, 1], ['0%', '100%']);
  const dotTop = useTransform(smooth, [0, 1], ['6%', '94%']);

  const jump = (i: number) => {
    const el = ref.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const span = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + ((i + 0.15) / total) * span, behavior: 'smooth' });
  };

  return (
    <div ref={ref} style={{ height: `${total * 120}vh` }} className="relative">
      <div className="sticky top-0 h-screen overflow-hidden" onPointerMove={onMove}>
        <Backdrop progress={smooth} />

        {/* centre line + travelling light */}
        <div aria-hidden className="absolute bottom-0 left-1/2 top-0 w-px -translate-x-1/2 bg-white/10" />
        <motion.div
          aria-hidden
          style={{ height: fill }}
          className="absolute left-1/2 top-0 w-[2px] -translate-x-1/2 bg-gradient-to-b from-accent/0 via-accent to-accent-soft shadow-[0_0_18px_rgb(59_130_246/0.9)]"
        />
        <motion.div
          aria-hidden
          style={{ top: dotTop }}
          className="absolute left-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent-soft shadow-[0_0_24px_6px_rgb(96_165_250/0.8)]"
        />

        {projects.map((p, i) => (
          <TimelineItem key={p.id} project={p} index={i} total={total} progress={smooth} mx={mx} my={my} />
        ))}

        {/* step navigation */}
        <div className="absolute bottom-7 left-1/2 flex -translate-x-1/2 items-center gap-2 font-mono text-xs text-subtle">
          {projects.map((p, i) => (
            <button
              key={p.id}
              type="button"
              onClick={() => jump(i)}
              aria-label={`Go to ${p.title}`}
              aria-current={i === active}
              className="group flex h-6 items-center px-1"
            >
              <span
                className={`block h-1.5 rounded-full transition-all duration-300 ${
                  i === active ? 'w-8 bg-accent-soft' : 'w-1.5 bg-white/25 group-hover:bg-white/50'
                }`}
              />
            </button>
          ))}
          <span className="ml-2 tabular-nums" aria-hidden>
            {String(active + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
          </span>
        </div>
      </div>
    </div>
  );
}

/* ---------- phones / reduced motion: simple list ---------- */

function StackedList() {
  return (
    <div className="container-x flex flex-col gap-6">
      {projects.map((p, i) => (
        <motion.article
          key={p.id}
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '0px 0px -8% 0px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className={`card overflow-hidden p-6 sm:p-8 ${cardSkin(!!p.ongoing)}`}
        >
          <CardBody project={p} index={i} total={projects.length} showTitle />
        </motion.article>
      ))}
    </div>
  );
}

export default function Projects() {
  const desktop = useIsDesktop();
  const reduce = useReducedMotion();

  return (
    <section id="projects" className="section !pb-0">
      <div className="container-x">
        <SectionHeading
          eyebrow="Projects"
          title="Selected work"
          description="Two systems I am building right now, and two I have shipped. Scroll to travel the timeline."
        />
      </div>
      {desktop && !reduce ? <Timeline /> : <StackedList />}
    </section>
  );
}
