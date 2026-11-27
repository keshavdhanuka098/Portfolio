import { ArrowUpRight, Github, Activity, Gauge, ShieldCheck, Workflow } from 'lucide-react';
import { currentProject, projects, type Project } from '../data/projects';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

function ProjectLinks({ project }: { project: Project }) {
  if (!project.github && !project.live) return null;
  return (
    <div className="mt-auto flex flex-wrap gap-3 pt-6">
      {project.github && (
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-ghost !min-h-10"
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

function Tags({ tags }: { tags: string[] }) {
  return (
    <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies">
      {tags.map((t) => (
        <li key={t} className="chip font-mono !text-[0.7rem]">
          {t}
        </li>
      ))}
    </ul>
  );
}

const capabilityIcons = [Gauge, Workflow, Activity, ShieldCheck];

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container-x">
        <SectionHeading
          eyebrow="Projects"
          title="Selected work"
          description="Full-stack and AI-powered applications, from career guidance to health tech and fintech."
        />

        {/* Currently building */}
        <Reveal>
          <article className="card card-hover mb-5 overflow-hidden border-accent/30 p-7 sm:p-9">
            <div className="grid gap-8 lg:grid-cols-5 lg:gap-12">
              <div className="flex flex-col lg:col-span-3">
                <span className="inline-flex w-fit items-center gap-2 rounded-md bg-accent/15 px-2.5 py-1 font-mono text-[0.7rem] font-semibold tracking-[0.14em] text-accent-soft ring-1 ring-accent/30">
                  <span className="pulse-dot relative inline-block h-1.5 w-1.5 rounded-full bg-accent-soft text-accent-soft" aria-hidden />
                  CURRENTLY BUILDING · IN PROGRESS
                </span>
                <h3 className="mt-5 text-3xl font-semibold tracking-tight text-ink">{currentProject.title}</h3>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-muted">{currentProject.description}</p>
                <Tags tags={currentProject.tags} />
                <ProjectLinks project={currentProject} />
              </div>

              <ul className="grid content-start gap-3 sm:grid-cols-2 lg:col-span-2 lg:grid-cols-1">
                {currentProject.highlights.map((h, i) => {
                  const Icon = capabilityIcons[i % capabilityIcons.length];
                  return (
                    <li key={h} className="flex items-center gap-3 rounded-xl border border-line bg-bg/60 px-4 py-3.5">
                      <Icon size={18} className="shrink-0 text-accent-soft" />
                      <span className="text-sm font-medium text-ink">{h}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </article>
        </Reveal>

        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, i) => (
            <Reveal as="li" key={p.id} delay={(i % 3) * 90}>
              <article className="card card-hover flex h-full flex-col p-7">
                <h3 className="text-xl font-semibold tracking-tight text-ink">{p.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{p.description}</p>
                <ul className="mt-5 space-y-2 text-sm text-muted">
                  {p.highlights.map((h) => (
                    <li key={h} className="flex gap-2.5">
                      <span className="mt-[0.45rem] h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden />
                      {h}
                    </li>
                  ))}
                </ul>
                <Tags tags={p.tags} />
                <ProjectLinks project={p} />
              </article>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
