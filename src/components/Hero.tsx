import { useEffect, useState } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { ArrowDown, FileText } from 'lucide-react';
import { profile } from '../data/profile';
import { useSiteReady } from '../hooks/useSiteReady';

interface Props {
  onOpenCV: () => void;
}

const EASE = [0.22, 1, 0.36, 1] as const;
const REVEAL_RADIUS = 130;
const DISPLAY_FONT = "'Anton', 'Bebas Neue', Impact, 'Arial Narrow Bold', sans-serif";

/** True on devices with a real hover pointer (mouse / trackpad). */
function useCanHover() {
  const [yes, setYes] = useState(() => typeof window !== 'undefined' && window.matchMedia('(hover: hover)').matches);
  useEffect(() => {
    const mq = window.matchMedia('(hover: hover)');
    const on = () => setYes(mq.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  return yes;
}

export default function Hero({ onOpenCV }: Props) {
  const reduce = useReducedMotion();
  const ready = useSiteReady();
  const canHover = useCanHover();
  const [touched, setTouched] = useState(false);

  // scroll parallax: name drifts up slowly, photo drifts a touch slower
  const { scrollY } = useScroll();
  const nameY = useTransform(scrollY, [0, 700], [0, reduce ? 0 : -90]);
  const photoY = useTransform(scrollY, [0, 700], [0, reduce ? 0 : -40]);

  // Colour "lens": a circle that follows the pointer and reveals the colour photo over the grayscale one.
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 420, damping: 38, mass: 0.4 });
  const sy = useSpring(py, { stiffness: 420, damping: 38, mass: 0.4 });
  const radius = useSpring(0, { stiffness: 260, damping: 24 });
  const lens = useMotionTemplate`radial-gradient(circle ${radius}px at ${sx}px ${sy}px, #000 97%, transparent 100%)`;

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set(e.clientX - r.left);
    py.set(e.clientY - r.top);
    radius.set(REVEAL_RADIUS);
    if (!touched) setTouched(true);
  };
  const onLeave = () => radius.set(0);

  const fadeUp = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 28 },
    animate: reduce || ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 },
    transition: { duration: 0.9, delay, ease: EASE },
  });

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] flex-col overflow-hidden pt-24 lg:block lg:pt-0"
    >
      <div className="hero-glow pointer-events-none absolute inset-0" aria-hidden />
      <div className="grid-fade pointer-events-none absolute inset-0" aria-hidden />

      {/* giant name, sits behind the photo */}
      <motion.h1
        style={{ y: nameY, fontFamily: DISPLAY_FONT }}
        {...fadeUp(0.1)}
        className="relative z-0 select-none whitespace-nowrap bg-gradient-to-b from-white via-white to-slate-400/70 bg-clip-text px-[4vw] text-center font-normal uppercase leading-[0.9] text-transparent text-[min(27vw,9.5rem)] sm:text-[min(24vw,12rem)] lg:absolute lg:inset-x-0 lg:top-[5.6rem] lg:text-[min(13.4vw,15.5rem)]"
      >
        <span className="block lg:inline">Keshov</span>
        <span className="hidden lg:inline">&nbsp;</span>
        <span className="block lg:inline">Dhanuka</span>
        <span className="sr-only"> — {profile.headline}</span>
      </motion.h1>

      {/* cut-out portrait: grayscale, with a colour lens that follows the cursor */}
      <motion.div
        style={{ y: photoY }}
        initial={reduce ? false : { opacity: 0, scale: 0.94 }}
        animate={reduce || ready ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.94 }}
        transition={{ duration: 1.1, delay: 0.25, ease: EASE }}
        className="relative z-10 mx-auto -mt-[3.5rem] w-[min(62vw,19rem)] sm:-mt-[7rem] lg:absolute lg:bottom-0 lg:left-1/2 lg:mt-0 lg:h-[min(80svh,54rem)] lg:w-auto lg:-translate-x-1/2 aspect-[720/1200]"
      >
        {/* accent disc behind the head */}
        <div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-[3%] aspect-square w-[120%] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_35%_30%,rgb(96_165_250/0.55),rgb(37_99_235/0.28)_55%,transparent_72%)]"
        />
        <div
          className="relative h-full w-full"
          onPointerMove={onMove}
          onPointerLeave={onLeave}
          style={{
            WebkitMaskImage: 'linear-gradient(to bottom, #000 70%, transparent 99%)',
            maskImage: 'linear-gradient(to bottom, #000 70%, transparent 99%)',
          }}
        >
          {/* grayscale base */}
          <img
            src="/profile-cutout.webp"
            alt={`Portrait of ${profile.name} in a grey jacket and pink polo`}
            width={720}
            height={1200}
            draggable={false}
            fetchPriority="high"
            className="absolute inset-0 h-full w-full select-none object-contain grayscale contrast-[1.05]"
            style={{ filter: canHover ? 'grayscale(1) contrast(1.05)' : 'none' }}
          />
          {/* colour layer, revealed under the lens (always visible on touch devices) */}
          {canHover && (
            <motion.img
              src="/profile-cutout.webp"
              alt=""
              aria-hidden
              width={720}
              height={1200}
              draggable={false}
              className="pointer-events-none absolute inset-0 h-full w-full select-none object-contain"
              style={{ WebkitMaskImage: lens, maskImage: lens }}
            />
          )}
        </div>

        {canHover && (
          <p
            aria-hidden
            className={`pointer-events-none absolute bottom-[18%] left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-black/60 px-4 py-2 text-xs font-medium text-white ring-1 ring-white/15 backdrop-blur transition-opacity duration-500 ${
              touched ? 'opacity-0' : 'opacity-100'
            }`}
          >
            Move over the photo to see it in colour
          </p>
        )}
      </motion.div>

      {/* tagline + availability */}
      <div className="container-x relative z-20 mt-6 flex lg:max-w-none lg:px-[4vw] flex-col gap-8 pb-14 lg:pointer-events-none lg:absolute lg:inset-x-0 lg:bottom-0 lg:mt-0 lg:flex-row lg:items-end lg:justify-between lg:pb-16">
        <motion.div {...fadeUp(0.55)} className="max-w-sm [text-shadow:0_2px_20px_rgb(0_0_0/0.85)] lg:pointer-events-auto lg:max-w-[20rem]">
          <p className="text-xl font-medium leading-snug text-ink sm:text-2xl">
            Full stack developer building AI-powered web applications, from React interfaces to Node.js back ends.
          </p>
          <p className="mt-4 font-mono text-[0.7rem] tracking-[0.16em] text-subtle">
            KOLKATA, INDIA · 2× HACKATHON FINALIST
          </p>
        </motion.div>

        <motion.div {...fadeUp(0.7)} className="max-w-sm [text-shadow:0_2px_20px_rgb(0_0_0/0.85)] lg:pointer-events-auto lg:max-w-[17.5rem] lg:text-right">
          <p className="text-lg font-medium leading-snug text-ink">
            Open to full-time roles in product engineering, AI/ML and full-stack development.
          </p>
          <div className="mt-5 flex flex-wrap gap-3 lg:justify-end">
            <a href="#projects" className="btn btn-primary">
              View Projects <ArrowDown size={16} />
            </a>
            <button type="button" onClick={onOpenCV} className="btn btn-ghost">
              <FileText size={16} /> View CV
            </button>
            <a href="#contact" className="btn btn-ghost">
              Get in touch
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
