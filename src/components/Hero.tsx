import { ArrowDown, FileText, GraduationCap, MapPin, Trophy } from 'lucide-react';
import { profile } from '../data/profile';
import Reveal from './Reveal';

interface Props {
  onOpenCV: () => void;
}

export default function Hero({ onOpenCV }: Props) {
  return (
    <section id="home" className="relative flex min-h-[100svh] items-center overflow-hidden pb-16 pt-28 md:pt-32">
      <div className="hero-glow pointer-events-none absolute inset-0" aria-hidden />
      <div className="grid-fade pointer-events-none absolute inset-0" aria-hidden />

      <div className="container-x relative">
        <Reveal>
          <p className="eyebrow mb-6 flex items-center gap-3">
            <span className="h-px w-8 bg-accent" aria-hidden />
            Portfolio
          </p>
        </Reveal>

        <Reveal delay={80}>
          <h1 className="text-[2.75rem] font-semibold leading-[1.04] tracking-tight text-ink sm:text-6xl lg:text-7xl">
            {profile.name}
          </h1>
        </Reveal>

        <Reveal delay={160}>
          <p className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-lg font-medium text-accent-soft sm:text-xl">
            {profile.roles.map((role, i) => (
              <span key={role} className="flex items-center gap-3">
                {i > 0 && <span className="hidden h-4 w-px bg-line-strong sm:block" aria-hidden />}
                {role}
              </span>
            ))}
          </p>
          <span className="sr-only">{profile.headline}</span>
        </Reveal>

        <Reveal delay={240}>
          <p className="mt-7 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">{profile.intro}</p>
        </Reveal>

        <Reveal delay={320} className="mt-8 flex flex-wrap gap-x-5 gap-y-3 text-sm text-muted">
          <span className="inline-flex items-center gap-2">
            <GraduationCap size={16} className="text-accent-soft" />
            {profile.academic.degree} · {profile.academic.year}
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="font-mono text-xs text-subtle">▸</span>
            {profile.academic.graduation}
          </span>
          <span className="inline-flex items-center gap-2">
            <MapPin size={16} className="text-accent-soft" />
            Kolkata, India
          </span>
        </Reveal>

        <Reveal delay={400} className="mt-10 flex flex-wrap items-center gap-3">
          <a href="#projects" className="btn btn-primary">
            View Projects <ArrowDown size={16} />
          </a>
          <a href="#contact" className="btn btn-ghost">
            Get in touch
          </a>
          <button type="button" onClick={onOpenCV} className="btn btn-ghost">
            <FileText size={16} /> View CV
          </button>
        </Reveal>

        <Reveal delay={480} className="mt-12">
          <a
            href="#achievements"
            className="group inline-flex items-center gap-3 rounded-xl border border-line bg-surface px-4 py-3 transition-colors hover:border-accent/50"
          >
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-accent/10 text-accent-soft">
              <Trophy size={18} />
            </span>
            <span className="text-left">
              <span className="block font-mono text-xs font-semibold tracking-[0.14em] text-ink">2× HACKATHON FINALIST</span>
              <span className="block text-xs text-muted">Hackyard Build 2026 · IIT Guwahati &amp; SRIJAN 2026 · Jadavpur University</span>
            </span>
          </a>
        </Reveal>
      </div>
    </section>
  );
}
