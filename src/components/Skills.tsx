import { Code2, Database, Globe, Layout, Network, Server, Wrench, type LucideIcon } from 'lucide-react';
import { skillCategories, type SkillIcon } from '../data/skills';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

const icons: Record<SkillIcon, LucideIcon> = {
  code: Code2,
  layout: Layout,
  globe: Globe,
  server: Server,
  network: Network,
  database: Database,
  wrench: Wrench,
};

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container-x">
        <SectionHeading
          eyebrow="Technical stack"
          title="Tools and technologies I work with"
          description="Organized by area. These are the technologies used across my projects and coursework."
        />

        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((cat, i) => {
            const Icon = icons[cat.icon];
            return (
              <Reveal as="li" key={cat.title} delay={(i % 3) * 80}>
                <div className="card card-hover h-full p-6">
                  <div className="mb-5 flex items-center gap-3">
                    <span className="grid h-10 w-10 place-items-center rounded-lg bg-accent/10 text-accent-soft">
                      <Icon size={20} />
                    </span>
                    <h3 className="font-semibold text-ink">{cat.title}</h3>
                  </div>
                  <ul className="flex flex-wrap gap-2">
                    {cat.items.map((item) => (
                      <li key={item} className="chip">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
