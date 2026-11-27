import { learning } from '../data/profile';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

export default function Learning() {
  return (
    <section id="learning" className="section">
      <div className="container-x">
        <SectionHeading
          eyebrow="Experience & learning"
          title="Always practicing, always building"
          description="Continuous improvement through problem-solving, open source and hackathons."
        />
        <ol className="grid gap-4 md:grid-cols-3">
          {learning.map((item, i) => (
            <Reveal as="li" key={item.title} delay={i * 90}>
              <div className="card card-hover h-full p-6">
                <span className="font-mono text-xs text-accent-soft">0{i + 1}</span>
                <h3 className="mt-3 font-semibold text-ink">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{item.text}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
