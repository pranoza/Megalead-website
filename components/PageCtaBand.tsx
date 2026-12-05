import Link from 'next/link';
import { PANEL_URL } from '@/data/megalead-data';
import { InstallModalButton } from './ModalTriggers';

interface PageCtaBandProps {
  title: string;
  description: string;
  primaryLabel?: string;
  secondaryLink?: {
    href: string;
    label: string;
  };
}

export default function PageCtaBand({
  title,
  description,
  primaryLabel = 'دانلود و نصب افزونه کروم',
  secondaryLink,
}: PageCtaBandProps) {
  return (
    <section className="relative overflow-hidden border-t border-slate-200/80 bg-slate-950 py-14 text-white sm:py-18">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(24,196,160,0.14),transparent_65%)]"
      />
      <div className="relative mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
        <h2 className="text-balance text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
          {title}
        </h2>
        <p className="mx-auto mt-3.5 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
          {description}
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
          <InstallModalButton label={primaryLabel} variant="primary" showDownloadIcon={false} showArrowIcon />

          {secondaryLink ? (
            <Link
              href={secondaryLink.href}
              className="inline-flex items-center whitespace-nowrap rounded-xl border border-slate-700 bg-slate-900 px-6 py-3.5 text-sm font-semibold text-slate-100 transition-colors duration-150 hover:bg-slate-800 sm:text-base"
            >
              {secondaryLink.label}
            </Link>
          ) : (
            <a
              href={PANEL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center whitespace-nowrap rounded-xl border border-slate-700 bg-slate-900 px-6 py-3.5 text-sm font-semibold text-slate-100 transition-colors duration-150 hover:bg-slate-800 sm:text-base"
            >
              ورود به پنل کاربری مگالید
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
