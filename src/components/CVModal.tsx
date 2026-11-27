import { useEffect, useRef } from 'react';
import { Download, ExternalLink, X } from 'lucide-react';
import { profile } from '../data/profile';

interface Props {
  open: boolean;
  onClose: () => void;
}

/**
 * Accessible dialog that shows the CV (a rendered image of the PDF so it displays on every
 * device) with buttons to download the original PDF or open it in a new tab.
 */
export default function CVModal({ open, onClose }: Props) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!open) return;
    returnFocus.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (e.key !== 'Tab' || !dialogRef.current) return;
      // Keep keyboard focus inside the dialog.
      const focusable = dialogRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])');
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
      returnFocus.current?.focus?.();
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="cv-backdrop fixed inset-0 z-[90] flex items-end justify-center bg-black/80 p-0 backdrop-blur-sm sm:items-center sm:p-6"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="cv-title"
        className="cv-dialog flex max-h-[100dvh] w-full max-w-3xl flex-col overflow-hidden rounded-t-2xl border border-line-strong bg-surface sm:max-h-[92dvh] sm:rounded-2xl"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-4 py-3 sm:px-5">
          <h2 id="cv-title" className="text-base font-semibold text-ink">
            {profile.name} — CV
          </h2>
          <div className="flex items-center gap-2">
            <a href={profile.cvUrl} download="Keshov_Dhanuka_CV.pdf" className="btn btn-primary !min-h-10">
              <Download size={16} /> Download PDF
            </a>
            <a
              href={profile.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost !min-h-10 max-sm:hidden"
              aria-label="Open CV PDF in a new tab"
            >
              <ExternalLink size={16} /> Open
            </a>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Close CV"
              className="grid h-10 w-10 place-items-center rounded-lg border border-line text-ink transition-colors hover:bg-white/5"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        <div className="overflow-y-auto overscroll-contain bg-bg p-3 sm:p-5">
          <img
            src="/cv-preview.png"
            alt="Keshov Dhanuka's CV: education, technical skills, professional summary, achievements, projects and contact details"
            width={1240}
            height={1754}
            className="mx-auto block h-auto w-full max-w-[52rem] rounded-lg bg-white"
          />
        </div>
      </div>
    </div>
  );
}
