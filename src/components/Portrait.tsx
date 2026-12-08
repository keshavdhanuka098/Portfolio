import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform, type Variants } from 'motion/react';

const EASE = [0.22, 1, 0.36, 1] as const;

/** Entrance: scale 0.75 → 1, rise, soft 3D tilt settling flat, blur clearing early so the face is sharp quickly. */
const photo: Variants = {
  hidden: { opacity: 0, scale: 0.75, y: 48, rotateX: 14, rotateY: -10, filter: 'blur(12px)' },
  show: {
    opacity: 1,
    scale: 1,
    y: 0,
    rotateX: 0,
    rotateY: 0,
    filter: 'blur(0px)',
    transition: {
      duration: 1.2,
      ease: EASE,
      opacity: { duration: 0.8, ease: 'easeOut' },
      filter: { duration: 0.9, ease: 'easeOut' },
    },
  },
};

const ring: Variants = {
  hidden: { pathLength: 0, opacity: 0 },
  show: { pathLength: 1, opacity: 1, transition: { duration: 1.8, delay: 0.45, ease: EASE } },
};

const glow: Variants = {
  hidden: { opacity: 0, scale: 0.8 },
  show: { opacity: 1, scale: 1, transition: { duration: 1.6, delay: 0.3, ease: 'easeOut' } },
};

/**
 * Scroll-revealed circular portrait. Plays once (viewport.once) when ~35% is visible.
 * Parallax lives on a separate outer layer from the entrance so the two transforms never fight.
 * With prefers-reduced-motion the final state renders immediately: no tilt, blur, ring draw or parallax.
 */
export default function Portrait() {
  const reduce = useReducedMotion();
  const trackRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({ target: trackRef, offset: ['start end', 'end start'] });
  const rawY = useTransform(scrollYProgress, [0, 1], [26, -26]);
  const parallaxY = useSpring(rawY, { stiffness: 110, damping: 26, mass: 0.5 });

  return (
    <div ref={trackRef} className="mx-auto w-[min(72vw,18rem)] sm:w-72 lg:w-80">
      <motion.div style={reduce ? undefined : { y: parallaxY }}>
        <div style={{ perspective: 1000 }}>
          <motion.figure
            className="group relative m-0 aspect-square"
            variants={photo}
            initial={reduce ? 'show' : 'hidden'}
            whileInView="show"
            viewport={{ once: true, amount: 0.35 }}
          >
            {/* Soft ambient glow */}
            <motion.div
              variants={glow}
              aria-hidden
              className="pointer-events-none absolute -inset-[18%] rounded-full"
              style={{ background: 'radial-gradient(closest-side, rgb(59 130 246 / 0.22), transparent 72%)' }}
            />

            {/* Photo: hover = slight scale + brighter glow (hover-capable devices only) */}
            <div className="relative h-full w-full overflow-hidden rounded-full bg-surface-2 shadow-[0_24px_60px_-24px_rgb(0_0_0/0.9)] ring-1 ring-line transition-[transform,box-shadow] duration-500 ease-out group-hover:scale-[1.03] group-hover:shadow-[0_0_56px_rgb(59_130_246/0.32)]">
              <img
                src="/profile.webp"
                alt="Portrait of Keshov Dhanuka in a grey jacket and pink polo on a beach"
                width={315}
                height={316}
                loading="lazy"
                decoding="async"
                draggable={false}
                className="block h-full w-full object-cover"
              />
            </div>

            {/* Thin circular border that draws itself */}
            <svg
              viewBox="0 0 100 100"
              aria-hidden
              className="pointer-events-none absolute -inset-[6%] h-[112%] w-[112%] -rotate-90"
            >
              <defs>
                <linearGradient id="portrait-ring" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="var(--color-accent-soft)" />
                  <stop offset="100%" stopColor="var(--color-accent)" stopOpacity="0.25" />
                </linearGradient>
              </defs>
              <circle cx="50" cy="50" r="49.4" fill="none" stroke="rgb(255 255 255 / 0.06)" strokeWidth="0.4" />
              <motion.circle
                variants={ring}
                cx="50"
                cy="50"
                r="49.4"
                fill="none"
                stroke="url(#portrait-ring)"
                strokeWidth="0.5"
                strokeLinecap="round"
              />
            </svg>
          </motion.figure>
        </div>
      </motion.div>
    </div>
  );
}
