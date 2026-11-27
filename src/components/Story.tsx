import { useEffect, useRef, useState } from 'react';
import { storyChapters } from '../data/story';
import SectionHeading from './SectionHeading';

/**
 * Scroll-driven story. On large screens a panel stays pinned (CSS sticky) while the chapters
 * scroll past; the active chapter is detected with IntersectionObserver (no scroll listeners).
 * The active chapter index is also exposed as `data-chapter` on <html> so the 3D scene can react.
 */
export default function Story() {
  const [active, setActive] = useState(0);
  const stepRefs = useRef<Array<HTMLLIElement | null>>([]);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const steps = stepRefs.current.filter((el): el is HTMLLIElement => !!el);
    if (!('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.index));
        }
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: 0 },
    );
    steps.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  // Tell the 3D scene which chapter is active, only while the story section is in view.
  useEffect(() => {
    const section = sectionRef.current;
    if (!section || !('IntersectionObserver' in window)) return;
    const root = document.documentElement;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) root.dataset.chapter = String(active);
      else delete root.dataset.chapter;
    });
    io.observe(section);
    if (root.dataset.chapter !== undefined) root.dataset.chapter = String(active);
    return () => {
      io.disconnect();
      delete root.dataset.chapter;
    };
  }, [active]);

  const chapter = storyChapters[active];

  return (
    <section id="story" ref={sectionRef} className="section">
      <div className="container-x">
        <SectionHeading eyebrow="My story" title="From fundamentals to shipped products" />

        <div className="grid gap-10 lg:grid-cols-5 lg:gap-16">
          {/* Pinned panel (desktop) */}
          <div className="hidden lg:col-span-2 lg:block">
            <div className="sticky top-28">
              <p className="font-mono text-7xl font-semibold leading-none text-ink/90" key={chapter.id}>
                <span className="story-swap inline-block">0{active + 1}</span>
              </p>
              <p className="mt-3 font-mono text-xs uppercase tracking-[0.18em] text-subtle">of 0{storyChapters.length}</p>

              <ol className="mt-10" aria-hidden>
                {storyChapters.map((c, i) => (
                  <li key={c.id} className="relative flex items-center gap-4 pb-9 last:pb-0">
                    {i < storyChapters.length - 1 && (
                      <span className={`story-link absolute left-[5px] top-3 h-full w-px ${i < active ? 'bg-accent' : 'bg-line-strong'}`} />
                    )}
                    <span
                      className={`story-dot relative z-10 h-[11px] w-[11px] shrink-0 rounded-full border ${
                        i <= active ? 'border-accent bg-accent' : 'border-line-strong bg-bg'
                      } ${i === active ? 'story-dot-active' : ''}`}
                    />
                    <span className={`text-sm transition-colors duration-300 ${i === active ? 'font-semibold text-ink' : 'text-subtle'}`}>
                      {c.label}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* Scrolling chapters */}
          <ol className="space-y-6 lg:col-span-3 lg:space-y-[28vh] lg:pb-[10vh]">
            {storyChapters.map((c, i) => (
              <li
                key={c.id}
                ref={(el) => {
                  stepRefs.current[i] = el;
                }}
                data-index={i}
                className={`story-step card p-7 sm:p-9 ${i === active ? 'story-step-active' : ''}`}
              >
                <p className="font-mono text-xs text-accent-soft lg:hidden">
                  0{i + 1} · {c.label}
                </p>
                <h3 className="mt-2 text-2xl font-semibold tracking-tight text-ink lg:mt-0 lg:text-3xl">{c.title}</h3>
                <p className="mt-4 text-base leading-relaxed text-muted">{c.text}</p>
                <ul className="mt-6 space-y-3 border-t border-line pt-6">
                  {c.points.map((p) => (
                    <li key={p} className="flex gap-3 text-sm text-ink/90">
                      <span className="mt-[0.5rem] h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden />
                      {p}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
