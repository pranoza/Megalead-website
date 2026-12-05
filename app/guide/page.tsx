import type { Metadata } from 'next';
import Link from 'next/link';
import { Download, ExternalLink } from 'lucide-react';
import { CopyCodeBox } from '@/components/ModalTriggers';
import PageCtaBand from '@/components/PageCtaBand';
import PageHeader from '@/components/PageHeader';
import { EXTENSION_DOWNLOAD_URL, GUIDE_STEPS, PANEL_URL } from '@/data/megalead-data';
import { buildBreadcrumbJsonLd, createPageMetadata, getSiteUrl } from '@/lib/seo';

export const dynamic = 'force-static';

export const metadata: Metadata = createPageMetadata({
  title: 'راهنمای نصب افزونه کروم و شروع کار با مگالید',
  description:
    'آموزش گام‌به‌گام نصب افزونه مگالید روی مرورگر کروم، اتصال یک‌کلیکی به پنل کاربری، جستجوی دسته‌ای گوگل مپ، بررسی سایت مشاغل و دانلود اکسل.',
  path: '/guide',
  keywords: [
    'راهنمای نصب افزونه مگالید',
    'نصب افزونه کروم',
    'آموزش استخراج از گوگل مپ',
    'شروع کار با مگالید',
    'خروجی اکسل از گوگل مپ',
  ],
});

export default function GuidePage() {
  const siteUrl = getSiteUrl();
  const breadcrumbs = [
    { name: 'خانه', href: '/' },
    { name: 'راهنما', href: '/guide' },
  ];

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      buildBreadcrumbJsonLd(breadcrumbs),
      {
        '@type': 'HowTo',
        name: 'نصب افزونه کروم مگالید و استخراج اطلاعات گوگل مپ تا خروجی اکسل',
        description:
          'راهنمای گام‌به‌گام دانلود و بارگذاری افزونه مگالید روی کروم، اتصال به پنل کاربری، اجرای جستجوی دسته‌ای، بررسی وب‌سایت رسمی و دریافت فایل اکسل.',
        inLanguage: 'fa',
        url: `${siteUrl}/guide`,
        step: GUIDE_STEPS.map((step, index) => ({
          '@type': 'HowToStep',
          position: index + 1,
          name: step.title,
          text: step.description,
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
        kicker="راهنمای نصب و راه‌اندازی گام‌به‌گام"
        title="آموزش نصب افزونه کروم مگالید تا دریافت نخستین فایل اکسل"
        description="در ۶ گام ساده، افزونه مگالید را از طریق پوشه بازشده روی مرورگر کروم نصب کنید، به حساب کاربری خود متصل شوید و جستجوی دسته‌ای و بررسی وب‌سایت مشاغل را آغاز نمایید."
        actions={
          <>
            <a
              href={EXTENSION_DOWNLOAD_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#18c4a0] px-6 py-3.5 text-sm font-bold text-slate-950 transition-colors hover:bg-[#14ae8d]"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>دانلود فایل فشرده افزونه</span>
            </a>
            <a
              href={PANEL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3.5 text-sm font-bold text-slate-900 transition-colors hover:bg-slate-50"
            >
              <span>ورود به پنل کاربری مگالید</span>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          </>
        }
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <ol className="space-y-6">
            {GUIDE_STEPS.map((step) => (
              <li
                key={step.number}
                className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-slate-50/60 p-6 sm:p-7"
              >
                <span className="tabular-nums flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-slate-950 text-sm font-extrabold text-[#18c4a0]">
                  {step.number}
                </span>
                <div className="min-w-0 flex-1">
                  <h2 className="text-base font-extrabold text-slate-950 sm:text-lg">
                    {step.title}
                  </h2>
                  <p className="mt-2 text-sm leading-7 text-slate-600 sm:text-base">
                    {step.description}
                  </p>
                  {step.hasChromeUrl && <CopyCodeBox value="chrome://extensions" />}
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
            <h2 className="text-lg font-extrabold text-slate-950">گام‌های بعدی پس از نصب</h2>
            <div className="mt-4 flex flex-wrap gap-4 text-sm font-semibold">
              <Link href="/features" className="text-[#0c7a63] hover:underline">
                آشنایی با امتیازدهی ۰ تا ۱۰۰ و پیگیری مشتریان ←
              </Link>
              <Link href="/use-cases" className="text-[#0c7a63] hover:underline">
                پیشنهاد فیلتر بر اساس ۵ نشانه نیاز ←
              </Link>
              <Link href="/faq" className="text-slate-700 hover:underline">
                سوالات متداول کاربران ←
              </Link>
            </div>
          </div>
        </div>
      </section>

      <PageCtaBand
        title="به کمک یا بررسی دقیق‌تر نیاز دارید؟"
        description="پاسخ پرسش‌های مربوط به مجوزها، سهمیه ماهانه، حذف تکراری و دریافت فایل اکسل فارسی را در صفحه سوالات متداول ببینید."
        secondaryLink={{ href: '/faq', label: 'مشاهده سوالات متداول' }}
      />
    </>
  );
}
