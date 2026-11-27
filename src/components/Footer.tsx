import { ArrowUp, Github, Instagram, Linkedin, Mail, Phone } from 'lucide-react';
import { contact, navItems, profile } from '../data/profile';

const socials = [
  { label: 'GitHub', href: contact.github.href, icon: Github, external: true },
  { label: 'LinkedIn', href: contact.linkedin.href, icon: Linkedin, external: true },
  { label: 'Instagram', href: contact.instagram.href, icon: Instagram, external: true },
  { label: 'Email', href: `mailto:${contact.email}`, icon: Mail, external: false },
  { label: 'Phone', href: contact.phone.href, icon: Phone, external: false },
];

interface Props {
  onOpenCV: () => void;
}

export default function Footer({ onOpenCV }: Props) {
  return (
    <footer className="border-t border-line">
      <div className="container-x py-12">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <p className="text-lg font-semibold text-ink">{profile.name}</p>
            <p className="mt-2 text-sm text-muted">{profile.headline}</p>
            <ul className="mt-5 flex gap-2">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    {...(s.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    aria-label={s.external ? `${s.label} (opens in a new tab)` : s.label}
                    className="grid h-10 w-10 place-items-center rounded-lg border border-line text-muted transition-colors hover:border-accent/50 hover:text-ink"
                  >
                    <s.icon size={18} />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="Footer">
            <ul className="grid grid-cols-2 gap-x-10 gap-y-2 text-sm">
              {navItems.map((n) => (
                <li key={n.id}>
                  <a href={`#${n.id}`} className="text-muted transition-colors hover:text-ink">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-10 flex flex-col-reverse gap-4 border-t border-line pt-6 text-sm text-subtle sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {profile.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <button type="button" onClick={onOpenCV} className="text-muted transition-colors hover:text-ink">
              View CV
            </button>
            <a href="#home" className="inline-flex items-center gap-2 text-muted transition-colors hover:text-ink">
              Back to top <ArrowUp size={14} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
