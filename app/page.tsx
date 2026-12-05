import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, Check, CheckCircle2, Chrome, Cloud, Layers, ShieldCheck, Sparkles } from 'lucide-react';
import LivePreviewPanel from '@/components/LivePreviewPanel';
import { InstallModalButton } from '@/components/ModalTriggers';
import PageCtaBand from '@/components/PageCtaBand';
import {
  CORE_HIGHLIGHTS,
  PANEL_URL,
  REAL_PRICING_PLANS,
  USE_CASES_DATA,
  WORKFLOW_STEPS,
} from '@/data/megalead-data';
import { createPageMetadata, getSiteUrl } from '@/lib/seo';

export const dynamic = 'force-static';

export const metadata: Metadata = createPageMetadata({
  title: 'مگالید | استخراج شماره و اطلاعات مشاغل از گوگل مپ',
  description:
    'با افزونه کروم و پنل آنلاین مگالید شماره تماس، ایمیل و آدرس کسب‌وکارها را از گوگل مپ جمع‌آوری کنید، سایت آن‌ها را بررسی کرده و فایل اکسل مرتب بگیرید.',
  path: '/',
  keywords: [
    'استخراج شماره از گوگل مپ',
    'جمع آوری اطلاعات مشاغل',
    'خروجی اکسل از گوگل مپ',
    'پیدا کردن مشتری طراحی سایت',
    'بانک اطلاعات اصناف',
    'افزونه کروم مگالید',
  ],
});

export default function HomePage() {
  const siteUrl = getSiteUrl();
  const freePlan = REAL_PRICING_PLANS[0];

  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        name: 'مگالید',
        url: siteUrl,
        logo: `${siteUrl}/assets/icon-megalead.png`,
      },
      {
        '@type': 'WebSite',
        name: 'مگالید',
        url: siteUrl,
        inLanguage: 'fa',
        description:
          'افزونه کروم و پنل آنلاین مگالید برای جمع‌آوری شماره تماس و اطلاعات کسب‌وکارها از گوگل مپ و دریافت فایل اکسل مرتب.',
      },
      {
        '@type': 'SoftwareApplication',
        name: 'مگالید',
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Google Chrome, Web',
        inLanguage: 'fa',
        url: siteUrl,
        description:
          'استخراج شماره تماس و اطلاعات مشاغل از گوگل مپ، بررسی سایت رسمی برای یافتن ایمیل و شبکه‌های اجتماعی، امتیازدهی ۰ تا ۱۰۰ و دریافت خروجی اکسل فارسی.',
        offers: {
          '@type': 'Offer',
          name: 'پلن رایگان (۱۰۰ کسب‌وکار در ماه و تا ۳۰۰ ردیف در هر فایل اکسل)',
          price: '0',
          priceCurrency: 'IRR',
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <section className="relative overflow-hidden border-b border-slate-200/80 bg-gradient-to-b from-slate-50 via-white to-white pt-12 pb-16 sm:pt-16 sm:pb-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-96 bg-[radial-gradient(ellipse_at_top,rgba(24,196,160,0.09),transparent_65%)]"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl text-center">
            <p className="text-sm font-semibold text-[#0c7a63]">
              افزونه مرورگر کروم و پنل آنلاین مدیریت مشتریان
            </p>

            <h1 className="text-balance mt-4 text-3xl leading-[1.35] font-extrabold tracking-tight text-slate-950 sm:text-5xl sm:leading-[1.25]">
              استخراج شماره و اطلاعات مشاغل از گوگل مپ با خروجی اکسل آماده تماس
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
              شهر و صنف مورد نظر خود را در کنار نقشه جستجو کنید تا شماره تماس، آدرس و امتیاز
              کسب‌وکارها جمع‌آوری شود؛ سپس ایمیل و شبکه‌های اجتماعی وب‌سایت رسمی آن‌ها را پیدا کرده
              و فهرست نهایی را بدون موارد تکراری در فایل اکسل دریافت کنید.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
              <InstallModalButton label="شروع رایگان و دانلود افزونه کروم" variant="primary" />
              <a
                href="#live-preview"
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-slate-900 transition-colors duration-150 hover:border-slate-400 hover:bg-slate-50 sm:text-base"
              >
                <span>پیش‌نمایش پنل کاربری</span>
              </a>
            </div>

            <p className="mt-4 text-xs text-slate-500">
              پلن رایگان بلافاصله پس از ثبت‌نام: ۱۰۰ کسب‌وکار در ماه · ۵ کمپین · ۱ مرورگر متصل · تا
              ۳۰۰ ردیف در هر فایل اکسل
            </p>
          </div>

          <LivePreviewPanel />
        </div>
      </section>

      <section aria-label="ارکان اصلی مگالید" className="border-b border-slate-200/80 bg-white py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-0 md:divide-x md:divide-x-reverse md:divide-slate-200">
            {CORE_HIGHLIGHTS.map((item) => (
              <div key={item.title} className="md:px-8 first:md:pr-0 last:md:pl-0">
                <div className="text-2xl font-extrabold text-[#0c7a63] sm:text-3xl">{item.value}</div>
                <h2 className="mt-2 text-base font-bold text-slate-950">{item.title}</h2>
                <p className="mt-1.5 text-sm leading-6 text-slate-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-50/70 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#0c7a63]">مراحل کار با ابزار</p>
              <h2 className="text-balance mt-2 text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
                از جستجوی دسته‌ای روی نقشه تا دریافت فایل اکسل در سه گام
              </h2>
            </div>
            <Link
              href="/guide"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-bold text-[#0c7a63] hover:text-[#095c4b]"
            >
              <span>مشاهده راهنمای کامل نصب و استفاده</span>
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {WORKFLOW_STEPS.map((item, idx) => (
              <article
                key={item.step}
                className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8"
              >
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                  <span className="text-sm font-extrabold text-[#0c7a63]">{item.step}</span>
                  <span className="tabular-nums text-xs font-semibold text-slate-400">
                    ۰{idx + 1} از ۰۳
                  </span>
                </div>
                <h3 className="mt-5 text-base font-bold leading-7 text-slate-950">{item.title}</h3>
                <p className="mt-2.5 text-sm leading-7 text-slate-600">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-slate-200/80 bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#0c7a63]">ساختار یکپارچه و دقیق</p>
            <h2 className="text-balance mt-2 text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
              هماهنگی کامل افزونه کروم با پنل آنلاین مگالید
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
              <div>
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-950 text-[#18c4a0]">
                  <Chrome className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-5 text-xl font-extrabold text-slate-950">
                  افزونه کروم روی صفحه گوگل مپ
                </h3>
                <p className="mt-2.5 text-sm leading-7 text-slate-600">
                  باز شدن مستقیم در پنل کناری گوگل مپ با جستجوی دسته‌ای کلیدواژه‌ها، استخراج تمام
                  مشخصات عمومی نقشه و بررسی صفحه تماس و درباره ما در وب‌سایت رسمی کسب‌وکارها تنها
                  با مجوز موردی شما.
                </p>
                <ul className="mt-5 space-y-2.5 text-sm text-slate-700">
                  <li className="flex items-start gap-2">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-[#0c7a63]" aria-hidden="true" />
                    <span>دکمه‌های شروع، توقف موقت، ادامه و پایان با شمارشگر زنده پیشرفت</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-[#0c7a63]" aria-hidden="true" />
                    <span>یافتن ایمیل، ۶ شبکه اجتماعی، لینک صفحه تماس، فرم ارتباطی و عنوان سایت</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-[#0c7a63]" aria-hidden="true" />
                    <span>پشتیبانی کامل از زبان فارسی و انگلیسی، حالت روشن و تاریک و اتصال یک‌کلیکی</span>
                  </li>
                </ul>
              </div>
              <div className="mt-7 border-t border-slate-100 pt-5">
                <Link
                  href="/chrome-extension"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0c7a63] hover:text-[#095c4b]"
                >
                  <span>بررسی جزئیات فنی و امنیتی افزونه کروم</span>
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-[#18c4a0]/40 bg-slate-950 p-6 text-white sm:p-8">
              <div>
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-900 text-[#18c4a0]">
                  <Cloud className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-5 text-xl font-extrabold text-white">
                  پنل آنلاین مدیریت و پیگیری مشتریان مگالید
                </h3>
                <p className="mt-2.5 text-sm leading-7 text-slate-300">
                  مدیریت کمپین‌ها، امتیازدهی ۰ تا ۱۰۰، تشخیص ۵ نشانه فرصت فروش، حذف تکراری هوشمند
                  بین کمپین‌ها بدون پاک شدن یادداشت‌ها، فیلتر ترکیبی و دریافت خروجی اکسل بیش از ۳۰
                  ستونه.
                </p>
                <ul className="mt-5 space-y-2.5 text-sm text-slate-200">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[#18c4a0]" aria-hidden="true" />
                    <span>پیگیری ۶ مرحله‌ای مشتریان (از جدید تا موفق و بایگانی) همراه با تغییر گروهی</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[#18c4a0]" aria-hidden="true" />
                    <span>ذخیره فیلترهای ترکیبی بر اساس وضعیت، نشانه نیاز، شهر، ایمیل و امتیاز</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[#18c4a0]" aria-hidden="true" />
                    <span>فایل اکسل استاندارد با نمایش بدون مشکل حروف فارسی و ایمن‌سازی سلول‌ها</span>
                  </li>
                </ul>
              </div>
              <div className="mt-7 border-t border-slate-800 pt-5">
                <Link
                  href="/features"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-[#18c4a0] hover:text-white"
                >
                  <span>مشاهده فهرست کامل امکانات افزونه و پنل آنلاین</span>
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-slate-200/80 bg-slate-50/70 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#0c7a63]">پیدا کردن مشتریان نیازمند</p>
              <h2 className="text-balance mt-2 text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
                کاربرد مگالید برای مشاغل مختلف بر اساس ۵ نشانه نیاز کسب‌وکار
              </h2>
            </div>
            <Link
              href="/use-cases"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-bold text-[#0c7a63] hover:text-[#095c4b]"
            >
              <span>بررسی کامل کاربردها و فیلترها</span>
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {USE_CASES_DATA.map((item) => (
              <article
                key={item.id}
                className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7"
              >
                <p className="text-xs font-semibold text-[#0c7a63]">{item.signalBadge}</p>
                <h3 className="mt-2 text-lg font-extrabold text-slate-950">{item.audience}</h3>
                <p className="mt-1 text-sm font-semibold text-slate-800">{item.headline}</p>
                <p className="mt-2.5 text-sm leading-7 text-slate-600">{item.summary}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-slate-200/80 bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 rounded-2xl border border-slate-200 bg-slate-50/70 p-6 sm:p-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="text-sm font-semibold text-[#0c7a63]">شروع رایگان بلافاصله پس از ثبت‌نام</p>
              <h2 className="text-balance mt-2 text-2xl font-extrabold text-slate-950 sm:text-3xl">
                ابتدا با پلن رایگان کیفیت اطلاعات را امتحان کنید و سپس ارتقا دهید
              </h2>
              <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base">
                {freePlan.subtitle}. تمام امکانات اصلی شامل افزونه پنل کناری، بررسی وب‌سایت رسمی،
                امتیازدهی و پیگیری ۶ مرحله‌ای مشتریان در پلن رایگان فعال است.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3.5">
                <a
                  href={PANEL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-xl bg-[#18c4a0] px-5 py-3 text-sm font-bold text-slate-950 transition-colors hover:bg-[#14ae8d]"
                >
                  ثبت‌نام رایگان در پنل مگالید
                </a>
                <Link
                  href="/pricing"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-slate-900 transition-colors hover:bg-slate-50"
                >
                  <span>مقایسه پلن‌های رایگان، حرفه‌ای و آژانس</span>
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-5">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div>
                  <h3 className="text-base font-extrabold text-slate-950">{freePlan.name}</h3>
                  <p className="text-xs text-slate-500">{freePlan.priceNote}</p>
                </div>
                <span className="text-lg font-extrabold text-[#0c7a63]">{freePlan.priceLabel}</span>
              </div>
              <dl className="mt-4 space-y-2.5 text-sm">
                <div className="flex items-center justify-between">
                  <dt className="text-slate-500">سهمیه کسب‌وکار ماهانه</dt>
                  <dd className="tabular-nums font-bold text-slate-950">
                    {freePlan.quotas.monthlyLeads}
                  </dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-slate-500">تعداد کمپین‌ها</dt>
                  <dd className="tabular-nums font-bold text-slate-950">
                    {freePlan.quotas.campaigns}
                  </dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-slate-500">مرورگر متصل</dt>
                  <dd className="tabular-nums font-bold text-slate-950">
                    {freePlan.quotas.connectedBrowsers}
                  </dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-slate-500">نماهای ذخیره‌شده</dt>
                  <dd className="tabular-nums font-bold text-slate-950">
                    {freePlan.quotas.savedViews}
                  </dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-slate-500">محدودیت خروجی اکسل</dt>
                  <dd className="tabular-nums font-bold text-[#0c7a63]">
                    {freePlan.quotas.csvExportLimit}
                  </dd>
                </div>
              </dl>
              <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-4 text-xs text-slate-500">
                <Link
                  href="/faq"
                  className="inline-flex items-center gap-1 font-semibold text-[#0c7a63] hover:underline"
                >
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>سوالات متداول</span>
                </Link>
                <Link
                  href="/privacy"
                  className="inline-flex items-center gap-1 font-semibold text-slate-600 hover:underline"
                >
                  <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>شفافیت دسترسی‌ها و حریم خصوصی</span>
                </Link>
                <Link
                  href="/features"
                  className="inline-flex items-center gap-1 font-semibold text-slate-600 hover:underline"
                >
                  <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>تمام امکانات</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <PageCtaBand
        title="آماده ساخت اولین کمپین جمع‌آوری اطلاعات در مگالید هستید؟"
        description="افزونه کروم را دانلود و روی مرورگر خود بارگذاری کنید و بلافاصله با پلن رایگان (۱۰۰ کسب‌وکار در ماه) کیفیت اطلاعات را بسنجید."
        primaryLabel="دانلود و نصب افزونه کروم"
        secondaryLink={{ href: '/guide', label: 'مشاهده راهنمای گام‌به‌گام' }}
      />
    </>
  );
}
