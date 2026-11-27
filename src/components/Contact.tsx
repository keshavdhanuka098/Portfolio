import { ArrowUpRight, Check, Copy, Github, Instagram, Linkedin, Mail, MapPin, Phone, type LucideIcon } from 'lucide-react';
import { contact } from '../data/profile';
import { useCopy } from '../hooks/useCopy';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

interface Channel {
  label: string;
  value: string;
  href: string;
  icon: LucideIcon;
  external: boolean;
}

const channels: Channel[] = [
  { label: 'Phone', value: contact.phone.label, href: contact.phone.href, icon: Phone, external: false },
  { label: 'GitHub', value: contact.github.label, href: contact.github.href, icon: Github, external: true },
  { label: 'LinkedIn', value: contact.linkedin.label, href: contact.linkedin.href, icon: Linkedin, external: true },
  { label: 'Instagram', value: contact.instagram.label, href: contact.instagram.href, icon: Instagram, external: true },
];

export default function Contact() {
  const { copied, copy } = useCopy();

  return (
    <section id="contact" className="section">
      <div className="container-x">
        <SectionHeading
          eyebrow="Contact"
          title="Let's build something together"
          description="I'm open to internships, collaborations and professional opportunities in product engineering, AI/ML and full-stack development. If you're hiring, running a hackathon or have an idea worth building, I'd love to hear from you."
        />

        <div className="grid gap-5 lg:grid-cols-5">
          {/* Primary contact card */}
          <Reveal className="lg:col-span-3">
            <div className="card h-full border-accent/30 p-7 sm:p-9">
              <p className="eyebrow mb-4">Email</p>
              <a
                href={`mailto:${contact.email}`}
                className="break-all text-xl font-semibold tracking-tight text-ink transition-colors hover:text-accent-soft sm:text-2xl"
              >
                {contact.email}
              </a>

              <div className="mt-7 flex flex-wrap gap-3">
                <a href={`mailto:${contact.email}`} className="btn btn-primary">
                  <Mail size={16} /> Send an email
                </a>
                <button type="button" onClick={() => copy(contact.email)} className="btn btn-ghost" aria-label="Copy email address">
                  {copied ? <Check size={16} className="text-emerald-400" /> : <Copy size={16} />}
                  {copied ? 'Copied' : 'Copy email'}
                </button>
                <span role="status" aria-live="polite" className="sr-only">
                  {copied ? 'Email address copied to clipboard' : ''}
                </span>
              </div>

              <a
                href={contact.phone.href}
                className="mt-6 inline-flex items-center gap-3 text-base text-ink transition-colors hover:text-accent-soft"
              >
                <Phone size={18} className="text-accent-soft" />
                {contact.phone.label}
              </a>

              <div className="mt-6 flex items-start gap-3 border-t border-line pt-6 text-sm text-muted">
                <MapPin size={18} className="mt-0.5 shrink-0 text-accent-soft" />
                <div>
                  <p className="text-ink">{contact.location}</p>
                  <p className="mt-1 text-subtle">Open to remote and on-site opportunities.</p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Social links */}
          <ul className="grid gap-4 lg:col-span-2">
            {channels.map((c, i) => (
              <Reveal as="li" key={c.label} delay={(i + 1) * 80}>
                <a
                  href={c.href}
                  {...(c.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  aria-label={c.external ? `${c.label}: ${c.value} (opens in a new tab)` : `${c.label}: ${c.value}`}
                  className="card card-hover group flex items-center gap-4 p-5"
                >
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-accent/10 text-accent-soft">
                    <c.icon size={20} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-semibold text-ink">{c.label}</span>
                    <span className="block truncate text-sm text-muted">{c.value}</span>
                  </span>
                  <ArrowUpRight size={18} className="shrink-0 text-subtle transition-colors group-hover:text-accent-soft" />
                </a>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
