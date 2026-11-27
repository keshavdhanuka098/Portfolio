import { GraduationCap, Layers, Sparkles } from 'lucide-react';
import { profile } from '../data/profile';
import Portrait from './Portrait';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

const focus = [
  { icon: Layers, title: 'Full-stack development', text: 'React and TypeScript interfaces backed by Node.js, Express and MongoDB.' },
  { icon: Sparkles, title: 'AI-powered applications', text: 'Integrating AI APIs into practical, real-world products.' },
  { icon: GraduationCap, title: 'DSA & problem-solving', text: 'Arrays, trees, graphs, dynamic programming and greedy algorithms.' },
];

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container-x">
        <SectionHeading eyebrow="About" title="Building practical, production-oriented software" />

        <div className="grid items-center gap-12 lg:grid-cols-5 lg:gap-14">
          <div className="lg:col-span-2">
            <Portrait />
          </div>

          <div className="space-y-8 lg:col-span-3">
            <Reveal>
              <p className="text-base leading-relaxed text-muted sm:text-lg">{profile.summary}</p>
            </Reveal>

            <Reveal delay={120}>
              <div className="card p-6">
                <p className="eyebrow mb-4">Education</p>
                <p className="text-lg font-semibold text-ink">{profile.academic.degree}</p>
                <p className="mt-1 text-sm text-muted">{profile.academic.year}</p>
                <p className="mt-1 text-sm text-muted">{profile.academic.graduation}</p>
              </div>
            </Reveal>
          </div>
        </div>

        <ul className="mt-12 grid gap-4 md:grid-cols-3">
          {focus.map(({ icon: Icon, title, text }, i) => (
            <Reveal as="li" key={title} delay={i * 90}>
              <div className="card card-hover h-full p-6">
                <span className="mb-4 grid h-10 w-10 place-items-center rounded-lg bg-accent/10 text-accent-soft">
                  <Icon size={20} />
                </span>
                <h3 className="font-semibold text-ink">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
