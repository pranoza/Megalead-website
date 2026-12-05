import type { Metadata } from 'next';
import Link from 'next/link';
import {
  Check,
  Cloud,
  Download,
  Globe,
  Layers,
  PanelRight,
  Shield,
  Sparkles,
} from 'lucide-react';
import { InstallModalButton } from '@/components/ModalTriggers';
import PageCtaBand from '@/components/PageCtaBand';
import PageHeader from '@/components/PageHeader';
import {
  CHROME_EXTENSION_FEATURES,
  EXTENSION_DOWNLOAD_URL,
  RealFeatureItem,
} from '@/data/megalead-data';
import { buildBreadcrumbJsonLd, createPageMetadata, getSiteUrl } from '@/lib/seo';

export const dynamic = 'force-static';

export const metadata: Metadata = createPageMetadata({
  title: 'افزونه کروم مگالید | جمع‌آوری اطلاعات از گوگل مپ',
  description:
    'نصب افزونه کروم مگالید کنار صفحه گوگل مپ برای جستجوی دسته‌ای اصناف، یافتن ایمیل و شبکه‌های اجتماعی از سایت کسب‌وکارها و همگام‌سازی یک‌کلیکی با پنل.',
  path: '/chrome-extension',
  keywords: [
    'افزونه کروم مگالید',
    'افزونه استخراج از گوگل مپ',
    'جمع آوری شماره مشاغل',
    'استخراج ایمیل از سایت',
    'نصب افزونه کروم مگالید',
  ],
});

function renderExtIcon(iconName: RealFeatureItem['iconName']) {
  const cls = 'h-5 w-5 text-[#18c4a0]';
  switch (iconName) {
    case 'sidebar':
      return <PanelRight className={cls} aria-hidden="true" />;
    case 'layers':
      return <Layers className={cls} aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles className={cls} aria-hidden="true" />;
    case 'globe':
      return <Globe className={cls} aria-hidden="true" />;
    case 'cloud':
      return <Cloud className={cls} aria-hidden="true" />;
    default:
      return <Shield className={cls} aria-hidden="true" />;
  }
}

export default function ChromeExtensionPage() {
  const siteUrl = getSiteUrl();
  const breadcrumbs = [
    { name: 'خانه', href: '/' },
    { name: 'افزونه کروم', href: '/chrome-extension' },
  ];

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      buildBreadcrumbJsonLd(breadcrumbs),
      {
        '@type': 'SoftwareApplication',
        name: 'افزونه کروم مگالید',
        applicationCategory: 'BrowserApplication',
        applicationSubCategory: 'BrowserExtension',
        operatingSystem: 'Google Chrome',
        softwareRequirements: 'Google Chrome',
        url: `${siteUrl}/chrome-extension`,
        downloadUrl: EXTENSION_DOWNLOAD_URL,
        inLanguage: 'fa',
        description:
          'افزونه کروم مگالید در پنل کناری مرورگر برای جستجوی دسته‌ای در گوگل مپ، استخراج اطلاعات عمومی کسب‌وکارها و بررسی سایت رسمی آن‌ها با اتصال یک‌کلیکی به پنل آنلاین.',
        offers: {
          '@type': 'Offer',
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <PageHeader
        breadcrumbs={breadcrumbs}
        kicker="افزونه اختصاصی مرورگر کروم"
        title="افزونه کروم مگالید؛ استخراج و بررسی وب‌سایت کنار صفحه گوگل مپ"
        description="بدون ترک صفحه نقشه یا باز کردن زبانه‌های متعدد، شهرها و اصناف مورد نظر خود را به‌صورت دسته‌ای در پنل کناری کروم اجرا کنید، وب‌سایت رسمی کسب‌وکارها را برای یافتن ایمیل و شبکه‌های اجتماعی اسکن نمایید و با یک کلیک با پنل آنلاین مگالید همگام‌سازی کنید."
        actions={
          <>
            <a
              href={EXTENSION_DOWNLOAD_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#18c4a0] px-6 py-3.5 text-sm font-bold text-slate-950 transition-colors hover:bg-[#14ae8d] sm:text-base"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>دانلود مستقیم بسته افزونه</span>
            </a>
            <InstallModalButton
              label="راهنمای سریع نصب روی کروم"
              variant="outline"
              showDownloadIcon={false}
            />
            <Link href="/guide" className="text-sm font-semibold text-[#0c7a63] hover:underline">
              آموزش کامل گام‌به‌گام ←
            </Link>
          </>
        }
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="text-balance text-2xl font-extrabold text-slate-950 sm:text-3xl">
              قابلیت‌های واقعی افزونه در مرورگر کروم
            </h2>
            <p className="mt-2.5 text-sm leading-7 text-slate-600 sm:text-base">
              تمامی ویژگی‌های زیر مستقیماً داخل پنل کناری افزونه پیاده‌سازی شده‌اند و با حساب کاربری
              شما همگام کار می‌کنند.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {CHROME_EXTENSION_FEATURES.map((item) => (
              <article
                key={item.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-950">
                      {renderExtIcon(item.iconName)}
                    </span>
                    <span className="tabular-nums text-xs font-bold text-slate-400">
                      {item.index}
                    </span>
                  </div>
                  <h3 className="mt-5 text-base font-bold text-slate-950">{item.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-slate-600">{item.description}</p>
                </div>
                <ul className="mt-5 space-y-2 border-t border-slate-100 pt-4 text-xs text-slate-700">
                  {item.details.map((detail) => (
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

      <section className="border-t border-slate-200/80 bg-slate-50/70 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
              <h2 className="text-xl font-extrabold text-slate-950">
                اطلاعات استخراج‌شده از گوگل مپ
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                تمامی مشخصات عمومی درج‌شده در صفحه رسمی کسب‌وکار روی نقشه:
              </p>
              <div className="mt-5 grid grid-cols-2 gap-3 text-sm text-slate-800">
                {[
                  'نام کسب‌وکار',
                  'دسته‌بندی صنفی',
                  'شماره تلفن',
                  'نشانی وب‌سایت',
                  'آدرس کامل',
                  'شهر و کشور',
                  'امتیاز کاربران در نقشه',
                  'تعداد نظرات ثبت‌شده',
                  'ساعات کاری مجموعه',
                  'توضیحات صفحه گوگل مپ',
                  'لینک مستقیم صفحه نقشه',
                  'کلیدواژه و کمپین مبدأ',
                ].map((field) => (
                  <div
                    key={field}
                    className="flex items-center gap-2 rounded-lg border border-slate-100 bg-slate-50 px-3 py-2 text-xs font-medium"
                  >
                    <Check className="h-3.5 w-3.5 shrink-0 text-[#0c7a63]" aria-hidden="true" />
                    <span>{field}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
              <h2 className="text-xl font-extrabold text-slate-950">
                اطلاعات استخراج‌شده از وب‌سایت رسمی
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                بررسی صفحه اصلی، صفحه تماس با ما و صفحه درباره ما در همان دامنه:
              </p>
              <div className="mt-5 grid grid-cols-1 gap-3 text-sm text-slate-800 sm:grid-cols-2">
                {[
                  'ایمیل اصلی و ایمیل‌های عمومی',
                  'لینک صفحه تماس با ما',
                  'تشخیص وجود فرم تماس در سایت',
                  'عنوان صفحه اصلی وب‌سایت',
                  'توضیحات معرفی وب‌سایت',
                  'پروفایل اینستاگرام و لینکدین',
                  'پروفایل فیس‌بوک و یوتیوب',
                  'پروفایل تیک‌تاک و شبکه ایکس',
                ].map((field) => (
                  <div
                    key={field}
                    className="flex items-center gap-2 rounded-lg border border-slate-100 bg-slate-50 px-3 py-2 text-xs font-medium"
                  >
                    <Check className="h-3.5 w-3.5 shrink-0 text-[#0c7a63]" aria-hidden="true" />
                    <span>{field}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-8 rounded-2xl border border-[#18c4a0]/35 bg-white p-6 sm:p-8">
            <h2 className="text-lg font-extrabold text-slate-950">
              شفافیت امنیتی و مجوزهای محدود افزونه
            </h2>
            <p className="mt-2 text-sm leading-7 text-slate-600">
              در فایل نصبی افزونه مگالید هیچ رمز عبور یا اطلاعات شخصی ذخیره نمی‌شود. افزونه تنها
              مجوزهای ضروری برای نمایش پنل کناری، ذخیره تنظیمات محلی و خواندن تب بازشده نقشه را
              درخواست می‌کند و دسترسی پیش‌فرض آن به گوگل مپ محدود است. برای اسکن وب‌سایت رسمی
              کسب‌وکارها نیز مجوز موردی مرورگر تنها با تایید شما و فقط برای دامنه‌های موجود در
              همان فهرست فعال می‌شود.
            </p>
            <div className="mt-4 flex flex-wrap gap-4 text-xs font-semibold">
              <Link href="/privacy" className="text-[#0c7a63] hover:underline">
                مطالعه سیاست کامل حفظ حریم خصوصی ←
              </Link>
              <Link href="/features" className="text-slate-700 hover:underline">
                مشاهده امکانات پنل آنلاین ←
              </Link>
            </div>
          </div>
        </div>
      </section>

      <PageCtaBand
        title="افزونه کروم مگالید را همین حالا نصب کنید"
        description="فایل بسته افزونه را دانلود کرده و طبق راهنمای ۴ مرحله‌ای روی مرورگر کروم بارگذاری کنید."
        secondaryLink={{ href: '/guide', label: 'راهنمای کامل نصب و راه‌اندازی' }}
      />
    </>
  );
}
