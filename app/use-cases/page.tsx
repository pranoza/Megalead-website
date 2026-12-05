import type { Metadata } from 'next';
import Link from 'next/link';
import { Check, Filter, Search } from 'lucide-react';
import PageCtaBand from '@/components/PageCtaBand';
import PageHeader from '@/components/PageHeader';
import { USE_CASES_DATA } from '@/data/megalead-data';
import { buildBreadcrumbJsonLd, createPageMetadata } from '@/lib/seo';

export const dynamic = 'force-static';

export const metadata: Metadata = createPageMetadata({
  title: 'کاربردهای مگالید | پیدا کردن مشتری برای کسب‌وکارها',
  description:
    'چگونه طراحان سایت، متخصصان سئو محلی، آژانس‌های اینستاگرام و تیم‌های فروش از فیلترهای هوشمند مگالید برای یافتن مشتریان نیازمند خدمات خود استفاده می‌کنند.',
  path: '/use-cases',
  keywords: [
    'کاربردهای مگالید',
    'پیدا کردن مشتری طراحی سایت',
    'مشتری برای سئو محلی',
    'جذب مشتری ادمینی اینستاگرام',
    'بازاریابی مشاغل',
  ],
});

export default function UseCasesPage() {
  const breadcrumbs = [
    { name: 'خانه', href: '/' },
    { name: 'کاربردها', href: '/use-cases' },
  ];

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [buildBreadcrumbJsonLd(breadcrumbs)],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <PageHeader
        breadcrumbs={breadcrumbs}
        kicker="کاربردها بر پایه نیاز واقعی مشاغل"
        title="چگونه با فیلترهای هوشمند مگالید مشتری واقعی پیدا کنیم؟"
        description="مگالید به جای حدس‌زدن یا برچسب‌های تبلیغاتی، ۵ نشانه قابل سنجش را مستقیماً از اطلاعات گوگل مپ و وب‌سایت رسمی استخراج می‌کند تا دقیقاً همان کسب‌وکارهایی را جدا کنید که به خدمات شما نیاز دارند."
        actions={
          <>
            <Link
              href="/features"
              className="rounded-xl bg-slate-950 px-5 py-3 text-sm font-bold text-[#18c4a0] transition-colors hover:bg-slate-800"
            >
              مشاهده نحوه امتیازدهی و فیلترها
            </Link>
            <Link
              href="/pricing"
              className="rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-slate-900 transition-colors hover:bg-slate-50"
            >
              بررسی پلن‌های رایگان، حرفه‌ای و آژانس
            </Link>
          </>
        }
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-8">
            {USE_CASES_DATA.map((item, idx) => (
              <article
                key={item.id}
                id={item.id}
                className="grid grid-cols-1 gap-8 rounded-2xl border border-slate-200 bg-slate-50/60 p-6 sm:p-8 lg:grid-cols-12 lg:items-center"
              >
                <div className="lg:col-span-7">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#0c7a63]">
                    <span className="tabular-nums">۰{idx + 1}</span>
                    <span className="text-slate-300" aria-hidden="true">
                      ·
                    </span>
                    <span>{item.signalBadge}</span>
                  </div>

                  <h2 className="mt-2 text-xl font-extrabold text-slate-950 sm:text-2xl">
                    {item.audience}
                  </h2>
                  <p className="mt-1.5 text-sm font-bold text-slate-800">{item.headline}</p>
                  <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base">{item.summary}</p>

                  <ul className="mt-5 space-y-2.5">
                    {item.howItWorksInMegalead.map((step) => (
                      <li
                        key={step}
                        className="flex items-start gap-2.5 text-sm leading-6 text-slate-800"
                      >
                        <Check
                          className="mt-1 h-4 w-4 shrink-0 text-[#0c7a63]"
                          aria-hidden="true"
                        />
                        <span>{step}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-6 lg:col-span-5">
                  <div>
                    <span className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
                      <Filter className="h-3.5 w-3.5 text-[#0c7a63]" aria-hidden="true" />
                      فیلتر پیشنهادی در پنل مگالید
                    </span>
                    <p className="mt-2 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs font-semibold leading-6 text-slate-900">
                      {item.recommendedFilter}
                    </p>
                  </div>

                  <div className="border-t border-slate-100 pt-4">
                    <span className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
                      <Search className="h-3.5 w-3.5 text-[#0c7a63]" aria-hidden="true" />
                      هدف و نتیجه فیلتر
                    </span>
                    <p className="mt-1.5 text-sm font-bold leading-6 text-[#0c7a63]">
                      {item.scoreFocus}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <PageCtaBand
        title="فیلتر مناسب کسب‌وکار خود را در پنل مگالید امتحان کنید"
        description="با پلن رایگان مگالید (۱۰۰ کسب‌وکار در ماه) نخستین کمپین خود را اجرا کنید و از نماهای ذخیره‌شده و پیگیری تماس‌ها استفاده نمایید."
        secondaryLink={{ href: '/pricing', label: 'مشاهده پلن‌ها و تعرفه‌ها' }}
      />
    </>
  );
}
