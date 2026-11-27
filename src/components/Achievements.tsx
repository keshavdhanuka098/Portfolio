import { MapPin, Target, Trophy, Users } from 'lucide-react';
import { achievements, type Achievement } from '../data/achievements';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

function StatusBadge({ status }: { status: Achievement['status'] }) {
  const finalist = status === 'FINALIST';
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 font-mono text-[0.7rem] font-semibold tracking-[0.14em] ${
        finalist ? 'bg-accent/15 text-accent-soft ring-1 ring-accent/30' : 'bg-white/5 text-muted ring-1 ring-line-strong'
      }`}
    >
      {finalist ? <Trophy size={12} /> : <Users size={12} />}
      {status}
    </span>
  );
}

function Venue({ a }: { a: Achievement }) {
  return (
    <p className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted">
      <span className="inline-flex items-center gap-1.5">
        <MapPin size={14} className="text-subtle" /> {a.venue}
      </span>
      {a.organizer && <span className="text-subtle">Organizer: {a.organizer}</span>}
    </p>
  );
}

export default function Achievements() {
  const [featured, ...rest] = achievements;

  return (
    <section id="achievements" className="section">
      <div className="container-x">
        <SectionHeading
          eyebrow="Achievements"
          title="Hackathons"
          description="Building and presenting working prototypes under tight deadlines."
        />

        <div className="grid gap-5 lg:grid-cols-3">
          {/* Featured: Hackyard Build 2026 */}
          <Reveal className="lg:col-span-2">
            <article className="card relative h-full overflow-hidden border-accent/30 p-7 sm:p-9">
              <div
                className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-accent/15 blur-3xl"
                aria-hidden
              />
              <div className="relative">
                <div className="flex flex-wrap items-center gap-3">
                  <StatusBadge status={featured.status} />
                  <span className="font-mono text-xs uppercase tracking-[0.16em] text-subtle">Featured</span>
                </div>
                <h3 className="mt-5 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">{featured.title}</h3>
                <Venue a={featured} />
                <p className="mt-6 max-w-xl text-base leading-relaxed text-muted">{featured.description}</p>
              </div>
            </article>
          </Reveal>

          {/* Highlight tile */}
          <Reveal delay={100}>
            <div className="card flex h-full flex-col justify-between p-7 sm:p-9">
              <Trophy size={22} className="text-accent-soft" />
              <div className="mt-8">
                <p className="text-6xl font-semibold leading-none tracking-tight text-ink sm:text-7xl">2×</p>
                <p className="mt-3 font-mono text-sm font-semibold tracking-[0.14em] text-accent-soft">HACKATHON FINALIST</p>
                <p className="mt-3 text-sm text-muted">IIT Guwahati and Jadavpur University, 2026.</p>
              </div>
            </div>
          </Reveal>

          {rest.map((a, i) => (
            <Reveal key={a.id} delay={i * 90} className="lg:col-span-1 first:lg:col-span-1">
              <article className="card card-hover h-full p-7">
                <div className="flex items-center justify-between gap-3">
                  <StatusBadge status={a.status} />
                  {a.status === 'PARTICIPANT' && <Target size={18} className="text-subtle" />}
                </div>
                <h3 className="mt-5 text-xl font-semibold tracking-tight text-ink">{a.title}</h3>
                <Venue a={a} />
                <p className="mt-4 text-sm leading-relaxed text-muted">{a.description}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
