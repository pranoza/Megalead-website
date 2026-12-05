import type { Metadata } from 'next';
import Link from 'next/link';
import {
  Check,
  Cloud,
  FileSpreadsheet,
  Filter,
  Globe,
  Layers,
  PanelRight,
  Shield,
  Sparkles,
} from 'lucide-react';
import PageCtaBand from '@/components/PageCtaBand';
import PageHeader from '@/components/PageHeader';
import {
  CHROME_EXTENSION_FEATURES,
  CLOUD_PANEL_FEATURES,
  FOLLOW_UP_OPTIONS,
  RealFeatureItem,
  SIGNAL_LABELS,
  toPersianDigits,
} from '@/data/megalead-data';
import { buildBreadcrumbJsonLd, createPageMetadata, getSiteUrl } from '@/lib/seo';

export const dynamic = 'force-static';

export const metadata: Metadata = createPageMetadata({
  title: 'امکانات مگالید | جستجوی مشاغل، امتیازدهی و خروجی اکسل',
  description:
    'آشنایی با امکانات افزونه کروم و پنل آنلاین مگالید: امتیازدهی ۰ تا ۱۰۰، تشخیص ۵ نیاز کسب‌وکار، حذف تکراری بین کمپین‌ها، پیگیری ۶ مرحله‌ای و فایل اکسل فارسی.',
  path: '/features',
  keywords: [
    'امکانات مگالید',
    'امتیازدهی مشتریان',
    'حذف تکراری مشاغل',
    'مدیریت پیگیری تماس',
    'خروجی اکسل گوگل مپ',
    'پنل آنلاین مگالید',
  ],
});

function renderFeatureIcon(iconName: RealFeatureItem['iconName']) {
  const cls = 'h-5 w-5 text-[#18c4a0]';
  switch (iconName) {
    case 'sidebar':
      return <PanelRight className={cls} aria-hidden="true" />;
    case 'globe':
      return <Globe className={cls} aria-hidden="true" />;
    case 'cloud':
      return <Cloud className={cls} aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles className={cls} aria-hidden="true" />;
    case 'spreadsheet':
      return <FileSpreadsheet className={cls} aria-hidden="true" />;
    case 'layers':
      return <Layers className={cls} aria-hidden="true" />;
    case 'filter':
      return <Filter className={cls} aria-hidden="true" />;
    default:
      return <Shield className={cls} aria-hidden="true" />;
  }
}

export default function FeaturesPage() {
  const siteUrl = getSiteUrl();
  const breadcrumbs = [
    { name: 'خانه', href: '/' },
    { name: 'امکانات', href: '/features' },
  ];

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      buildBreadcrumbJsonLd(breadcrumbs),
      {
        '@type': 'SoftwareApplication',
        name: 'افزونه کروم و پنل آنلاین مگالید',
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Google Chrome, Web',
        url: `${siteUrl}/features`,
        inLanguage: 'fa',
        description:
          'سامانه یکپارچه جمع‌آوری اطلاعات مشاغل از گوگل مپ، بررسی سایت رسمی، امتیازدهی ۰ تا ۱۰۰، حذف تکراری هوشمند، پیگیری ۶ مرحله‌ای و دریافت فایل اکسل فارسی.',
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
        kicker="امکانات کامل محصول"
        title="تمامی قابلیت‌های افزونه کروم و پنل آنلاین مگالید"
        description="مگالید از دو بخش مکمل تشکیل شده است: افزونه کروم برای جمع‌آوری اطلاعات از گوگل مپ و وب‌سایت رسمی کسب‌وکارها، و پنل آنلاین مگالید برای امتیازدهی، حذف تکراری بین کمپین‌ها، پیگیری تماس‌ها و دریافت فایل اکسل فارسی."
        actions={
          <>
            <Link
              href="/chrome-extension"
              className="rounded-xl bg-slate-950 px-5 py-3 text-sm font-bold text-[#18c4a0] transition-colors hover:bg-slate-800"
            >
              جزئیات افزونه کروم
            </Link>
            <Link
              href="/pricing"
              className="rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-slate-900 transition-colors hover:bg-slate-50"
            >
              مقایسه پلن‌ها و سهمیه‌ها
            </Link>
          </>
        }
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#0c7a63]">بخش اول</p>
            <h2 className="mt-1.5 text-2xl font-extrabold text-slate-950 sm:text-3xl">
              امکانات پنل آنلاین و مدیریت مشتریان مگالید
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {CLOUD_PANEL_FEATURES.map((feature) => (
              <article
                key={feature.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-950">
                      {renderFeatureIcon(feature.iconName)}
                    </span>
                    <span className="tabular-nums text-xs font-bold text-slate-400">
                      {feature.index}
                    </span>
                  </div>
                  <h3 className="mt-5 text-base font-bold text-slate-950">{feature.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-slate-600">{feature.description}</p>
                </div>
                <ul className="mt-5 space-y-2 border-t border-slate-100 pt-4 text-xs leading-5 text-slate-700">
                  {feature.details.map((detail) => (
                    <li key={detail} className="flex items-start gap-2">
                      <Check
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0c7a63]"
                        aria-hidden="true"
                      />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6 sm:p-8">
              <h3 className="text-lg font-extrabold text-slate-950">
                ۵ نشانه خودکار فرصت فروش
              </h3>
              <p className="mt-1.5 text-xs text-slate-600">
                جداسازی خودکار کسب‌وکارهایی که بیشترین تناسب را با خدمات شما دارند:
              </p>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-800">
                {Object.entries(SIGNAL_LABELS).map(([key, label], index) => (
                  <li
                    key={key}
                    className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5"
                  >
                    <span className="font-semibold">{label}</span>
                    <span className="tabular-nums text-xs font-medium text-[#0c7a63]">
                      نشانه {toPersianDigits(index + 1)}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6 sm:p-8">
              <h3 className="text-lg font-extrabold text-slate-950">
                ۶ مرحله پیگیری مشتریان و سطح‌بندی امتیازها
              </h3>
              <p className="mt-1.5 text-xs text-slate-600">
                ثبت وضعیت تماس با هر کسب‌وکار همراه با یادداشت، برچسب اختصاصی و تغییرات گروهی:
              </p>
              <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                {FOLLOW_UP_OPTIONS.map((stage) => (
                  <div
                    key={stage}
                    className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-center text-xs font-bold text-slate-900"
                  >
                    {stage}
                  </div>
                ))}
              </div>
              <div className="mt-6 rounded-xl border border-slate-200 bg-white p-4 text-xs leading-6 text-slate-700">
                <p className="font-bold text-slate-950">سطوح امتیازدهی شفاف پرونده (۰ تا ۱۰۰):</p>
                <p className="mt-1">
                  بالا (۷۰ به بالا) · متوسط (۴۰ تا ۶۹) · پایین (زیر ۴۰) همراه با نمایش ریز امتیاز
                  بر اساس راه‌های تماس موجود، تکمیل بودن حضور آنلاین و اعتبار در گوگل مپ.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-slate-200/80 bg-slate-50/70 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#0c7a63]">بخش دوم</p>
              <h2 className="mt-1.5 text-2xl font-extrabold text-slate-950 sm:text-3xl">
                امکانات افزونه کروم در پنل کناری گوگل مپ
              </h2>
            </div>
            <Link
              href="/chrome-extension"
              className="text-sm font-bold text-[#0c7a63] hover:underline"
            >
              صفحه تخصصی افزونه کروم ←
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {CHROME_EXTENSION_FEATURES.map((feature) => (
              <article
                key={feature.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-950">
                      {renderFeatureIcon(feature.iconName)}
                    </span>
                    <span className="tabular-nums text-xs font-bold text-slate-400">
                      {feature.index}
                    </span>
                  </div>
                  <h3 className="mt-5 text-base font-bold text-slate-950">{feature.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-slate-600">{feature.description}</p>
                </div>
                <ul className="mt-5 space-y-2 border-t border-slate-100 pt-4 text-xs leading-5 text-slate-700">
                  {feature.details.map((detail) => (
                    <li key={detail} className="flex items-start gap-2">
                      <Check
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0c7a63]"
                        aria-hidden="true"
                      />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <PageCtaBand
        title="آماده استفاده از پنل آنلاین و افزونه کروم هستید؟"
        description="با پلن رایگان شروع کنید و تمام قابلیت‌های استخراج، امتیازدهی و پیگیری مشتریان را در عمل امتحان کنید."
        secondaryLink={{ href: '/use-cases', label: 'مشاهده کاربردها و فرصت‌های فروش' }}
      />
    </>
  );
}
