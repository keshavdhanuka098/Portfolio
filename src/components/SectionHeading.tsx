import Reveal from './Reveal';
import SplitWords from './SplitWords';

interface Props {
  eyebrow: string;
  title: string;
  description?: string;
}

export default function SectionHeading({ eyebrow, title, description }: Props) {
  return (
    <Reveal className="mb-12 max-w-2xl md:mb-16">
      <p className="eyebrow mb-3 flex items-center gap-3">
        <span className="eyebrow-line h-px w-8 bg-accent" aria-hidden />
        {eyebrow}
      </p>
      <h2 className="text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
        <SplitWords text={title} />
      </h2>
      {description && <p className="reveal-fade mt-4 text-base leading-relaxed text-muted sm:text-lg">{description}</p>}
    </Reveal>
  );
}
