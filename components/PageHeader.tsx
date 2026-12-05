import Link from 'next/link';
import { ChevronLeft } from 'lucide-react';
import { BreadcrumbItem } from '@/lib/seo';

interface PageHeaderProps {
  breadcrumbs: BreadcrumbItem[];
  kicker: string;
  title: string;
  description: string;
  actions?: React.ReactNode;
}

export default function PageHeader({
  breadcrumbs,
  kicker,
  title,
  description,
  actions,
}: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden border-b border-slate-200/80 bg-gradient-to-b from-slate-50 via-white to-white pt-8 pb-12 sm:pt-12 sm:pb-16">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-[radial-gradient(ellipse_at_top,rgba(24,196,160,0.08),transparent_65%)]"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav aria-label="مسیر راهنما" className="mb-6 flex flex-wrap items-center gap-1.5 text-xs text-slate-500">
          {breadcrumbs.map((item, idx) => {
            const isLast = idx === breadcrumbs.length - 1;
            return (
              <span key={item.href} className="inline-flex items-center gap-1.5">
                {idx > 0 && <ChevronLeft className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />}
                {isLast ? (
                  <span className="font-semibold text-slate-900" aria-current="page">
                    {item.name}
                  </span>
                ) : (
                  <Link href={item.href} className="transition-colors hover:text-[#0c7a63]">
                    {item.name}
                  </Link>
                )}
              </span>
            );
          })}
        </nav>

        <div className="max-w-3xl">
          <p className="text-sm font-semibold text-[#0c7a63]">{kicker}</p>
          <h1 className="text-balance mt-2.5 text-3xl leading-[1.35] font-extrabold tracking-tight text-slate-950 sm:text-4xl sm:leading-[1.25]">
            {title}
          </h1>
          <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base sm:leading-8">
            {description}
          </p>
          {actions && <div className="mt-7 flex flex-wrap items-center gap-3.5">{actions}</div>}
        </div>
      </div>
    </section>
  );
}
