import type { Metadata } from 'next';
import Link from 'next/link';
import PageCtaBand from '@/components/PageCtaBand';
import PageHeader from '@/components/PageHeader';
import { PANEL_URL, PRIVACY_PERMISSIONS } from '@/data/megalead-data';
import { buildBreadcrumbJsonLd, createPageMetadata } from '@/lib/seo';

export const dynamic = 'force-static';

export const metadata: Metadata = createPageMetadata({
  title: 'سیاست حفظ حریم خصوصی مگالید | امنیت و دسترسی‌ها',
  description:
    'توضیح شفاف درباره اطلاعات جمع‌آوری‌شده، مجوزهای حداقلی افزونه کروم مگالید، نبود کلید محرمانه در فایل نصبی و امنیت نشست کاربران در پنل.',
  path: '/privacy',
  keywords: [
    'حریم خصوصی مگالید',
    'مجوزهای افزونه کروم',
    'امنیت افزونه کروم',
    'امنیت پنل مگالید',
  ],
});

export default function PrivacyPage() {
  const breadcrumbs = [
    { name: 'خانه', href: '/' },
    { name: 'سیاست حفظ حریم خصوصی', href: '/privacy' },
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
        kicker="شفافیت داده‌ها و مجوزهای مرورگر"
        title="سیاست حفظ حریم خصوصی مگالید"
        description="مگالید بر پایه اصل حداقل دسترسی ضروری طراحی شده است. در این صفحه توضیح می‌دهیم چه اطلاعاتی پردازش می‌شوند، افزونه کروم از چه مجوزهایی استفاده می‌کند و چگونه امنیت حساب کاربری شما در پنل مگالید حفظ می‌شود."
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-4xl space-y-10 px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
            <h2 className="text-xl font-extrabold text-slate-950">
              ۱. محدوده اطلاعات استخراج‌شده و نگهداری داده‌ها
            </h2>
            <p className="mt-3 text-sm leading-7 text-slate-600">
              افزونه کروم مگالید تنها زمانی که کاربر در پنل کناری فرآیند جمع‌آوری یا بررسی وب‌سایت
              را آغاز کند، اطلاعات عمومی کسب‌وکارهای نمایش‌داده‌شده در گوگل مپ و صفحات عمومی
              وب‌سایت رسمی همان کسب‌وکارها (مانند ایمیل عمومی، لینک شبکه‌های اجتماعی و صفحه تماس)
              را استخراج کرده و به حساب کاربری شما در پنل آنلاین مگالید منتقل می‌کند. یادداشت‌ها،
              برچسب‌ها و وضعیت پیگیری که خودتان ثبت می‌کنید تنها در فضای حساب کاربری شما نگهداری
              می‌شوند.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
            <h2 className="text-xl font-extrabold text-slate-950">
              ۲. توضیح دقیق مجوزهای افزونه در مرورگر کروم
            </h2>
            <p className="mt-2 text-sm leading-7 text-slate-600">
              هر مجوز در ساختار افزونه دقیقاً برای عملکرد مشخص زیر استفاده می‌شود:
            </p>
            <div className="mt-5 space-y-3">
              {PRIVACY_PERMISSIONS.map((item) => (
                <div
                  key={item.permission}
                  className="rounded-xl border border-slate-200 bg-slate-50/70 p-4"
                >
                  <div className="text-sm font-bold text-[#0c7a63]">{item.permission}</div>
                  <p className="mt-1.5 text-sm leading-6 text-slate-700">{item.purpose}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
            <h2 className="text-xl font-extrabold text-slate-950">
              ۳. نبود اطلاعات شخصی در بسته نصبی و امنیت نشست وب
            </h2>
            <ul className="mt-3 list-disc space-y-2.5 pr-5 text-sm leading-7 text-slate-600">
              <li>
                فایل نصبی قابل دانلود افزونه کروم برای همه کاربران یکسان است و هیچ‌گونه رمز عبور،
                کد اختصاصی یا اطلاعات شخصی در آن قرار ندارد.
              </li>
              <li>
                ورود به{' '}
                <a
                  href={PANEL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#0c7a63] hover:underline"
                >
                  پنل کاربری مگالید
                </a>{' '}
                از طریق نشست امن وب محافظت می‌شود و کلیدهای اتصال بدون دسترسی از محیط‌های عمومی
                نگهداری می‌گردند.
              </li>
              <li>
                اتصال افزونه به پنل از طریق کد همگام‌سازی مخصوص مرورگر انجام می‌شود و شما می‌توانید در
                هر لحظه از بخش مرورگرهای متصل در پنل کاربری، دسترسی هر مرورگر را لغو کرده و گزارش
                همگام‌سازی‌ها را مشاهده کنید.
              </li>
            </ul>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6 sm:p-8">
            <h2 className="text-lg font-extrabold text-slate-950">اسناد مرتبط</h2>
            <div className="mt-3 flex flex-wrap gap-5 text-sm font-semibold">
              <Link href="/terms" className="text-[#0c7a63] hover:underline">
                شرایط استفاده از مگالید ←
              </Link>
              <Link href="/chrome-extension" className="text-slate-700 hover:underline">
                مشخصات فنی افزونه کروم ←
              </Link>
            </div>
          </div>
        </div>
      </section>

      <PageCtaBand
        title="آماده شروع کار با اطمینان کامل هستید؟"
        description="افزونه کروم مگالید را نصب کنید و مدیریت و پیگیری مشتریان خود را در پنل مگالید آغاز نمایید."
        secondaryLink={{ href: '/guide', label: 'راهنمای نصب و راه‌اندازی' }}
      />
    </>
  );
}
