import type { Metadata } from 'next';
import Link from 'next/link';
import { ChevronDown } from 'lucide-react';
import PageCtaBand from '@/components/PageCtaBand';
import PageHeader from '@/components/PageHeader';
import { FAQ_ITEMS } from '@/data/megalead-data';
import { buildBreadcrumbJsonLd, createPageMetadata } from '@/lib/seo';

export const dynamic = 'force-static';

export const metadata: Metadata = createPageMetadata({
  title: 'سوالات متداول مگالید | راهنمای داده‌ها، سهمیه و اکسل',
  description:
    'پاسخ شفاف به پرسش‌های پرتکرار درباره منبع اطلاعات گوگل مپ، مجوزهای افزونه کروم، سهمیه ماهانه پلن‌ها، حذف تکراری‌ها و دریافت فایل اکسل فارسی.',
  path: '/faq',
  keywords: [
    'سوالات متداول مگالید',
    'امنیت افزونه مگالید',
    'خروجی اکسل گوگل مپ',
    'حذف تکراری مشاغل',
  ],
});

export default function FaqPage() {
  const breadcrumbs = [
    { name: 'خانه', href: '/' },
    { name: 'سوالات متداول', href: '/faq' },
  ];

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      buildBreadcrumbJsonLd(breadcrumbs),
      {
        '@type': 'FAQPage',
        mainEntity: FAQ_ITEMS.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer,
          },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <PageHeader
        breadcrumbs={breadcrumbs}
        kicker="پاسخ به پرسش‌های پرتکرار"
        title="سوالات متداول درباره افزونه کروم و پنل آنلاین مگالید"
        description="توضیحات شفاف و دقیق درباره نحوه استخراج اطلاعات عمومی، سطح دسترسی افزونه کروم، نحوه محاسبه سهمیه ماهانه، حذف تکراری‌ها و ساختار فایل اکسل خروجی."
        actions={
          <>
            <Link
              href="/guide"
              className="rounded-xl bg-slate-950 px-5 py-3 text-sm font-bold text-[#18c4a0] transition-colors hover:bg-slate-800"
            >
              راهنمای نصب و شروع کار
            </Link>
            <Link
              href="/privacy"
              className="rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-slate-900 transition-colors hover:bg-slate-50"
            >
              سیاست حفظ حریم خصوصی
            </Link>
          </>
        }
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
            {FAQ_ITEMS.map((item, idx) => (
              <details key={item.id} open={idx === 0} className="group">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-5 text-right text-sm font-bold text-slate-950 transition-colors hover:bg-slate-50/70 sm:px-6 sm:text-base">
                  <span>{item.question}</span>
                  <ChevronDown
                    className="h-5 w-5 shrink-0 text-slate-500 transition-transform duration-200 group-open:rotate-180 group-open:text-[#0c7a63]"
                    aria-hidden="true"
                  />
                </summary>
                <div className="px-5 pb-5 text-sm leading-7 text-slate-600 sm:px-6">
                  {item.answer}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <PageCtaBand
        title="آماده آزمایش کیفیت اطلاعات هستید؟"
        description="پلن رایگان مگالید بلافاصله پس از ثبت‌نام با ۱۰۰ کسب‌وکار در ماه و خروجی اکسل استاندارد در دسترس شماست."
        secondaryLink={{ href: '/pricing', label: 'مشاهده پلن‌ها و تعرفه‌ها' }}
      />
    </>
  );
}
