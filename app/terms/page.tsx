import type { Metadata } from 'next';
import Link from 'next/link';
import PageCtaBand from '@/components/PageCtaBand';
import PageHeader from '@/components/PageHeader';
import { buildBreadcrumbJsonLd, createPageMetadata } from '@/lib/seo';

export const dynamic = 'force-static';

export const metadata: Metadata = createPageMetadata({
  title: 'شرایط استفاده از افزونه و پنل آنلاین مگالید',
  description:
    'قوانین و شرایط استفاده مسئولانه از افزونه کروم و پنل مگالید برای جمع‌آوری اطلاعات عمومی کسب‌وکارها و رعایت سهمیه ماهانه پلن‌های رایگان و حرفه‌ای.',
  path: '/terms',
  keywords: ['شرایط استفاده مگالید', 'قوانین استفاده از اطلاعات عمومی', 'مقررات پنل مگالید'],
});

export default function TermsPage() {
  const breadcrumbs = [
    { name: 'خانه', href: '/' },
    { name: 'شرایط استفاده', href: '/terms' },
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
        kicker="ضوابط استفاده مسئولانه"
        title="شرایط استفاده از افزونه و پنل آنلاین مگالید"
        description="استفاده از افزونه کروم و پنل آنلاین مگالید به معنای پذیرش اصول استفاده مسئولانه از داده‌های عمومی کسب‌وکارها و رعایت قوانین مرتبط با ارتباطات تجاری است."
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-4xl space-y-6 px-4 sm:px-6 lg:px-8">
          <article className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
            <h2 className="text-lg font-extrabold text-slate-950">
              ۱. استفاده مسئولانه از اطلاعات عمومی کسب‌وکارها
            </h2>
            <p className="mt-2.5 text-sm leading-7 text-slate-600">
              مگالید ابزاری برای جمع‌آوری و سازمان‌دهی اطلاعات عمومی منتشرشده توسط کسب‌وکارها در
              صفحات عمومی نقشه و وب‌سایت رسمی آن‌هاست. مسئولیت نحوه تماس، مکاتبه تجاری و رعایت
              قوانین ارتباطات و حفظ حریم خصوصی در هر کمپین بر عهده کاربر است.
            </p>
          </article>

          <article className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
            <h2 className="text-lg font-extrabold text-slate-950">
              ۲. امنیت حساب کاربری و مرورگرهای متصل
            </h2>
            <p className="mt-2.5 text-sm leading-7 text-slate-600">
              کاربر مسئول نگهداری از حساب کاربری و کدهای همگام‌سازی صادرشده برای مرورگرهای خود است.
              در صورت جابه‌جایی سیستم یا عدم نیاز به یک مرورگر، باید دسترسی مربوط به آن مرورگر از
              داخل پنل آنلاین لغو شود.
            </p>
          </article>

          <article className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
            <h2 className="text-lg font-extrabold text-slate-950">
              ۳. سهمیه پلن‌ها و نحوه ارتقا
            </h2>
            <p className="mt-2.5 text-sm leading-7 text-slate-600">
              تمامی حساب‌های جدید در پلن رایگان دارای سهمیه مشخص (۱۰۰ کسب‌وکار در ماه، ۵ کمپین، ۱
              مرورگر متصل، ۳ نمای ذخیره‌شده و سقف ۳۰۰ ردیف در هر فایل اکسل) هستند. ارتقا به پلن‌های
              حرفه‌ای و آژانس با ثبت درخواست و هماهنگی مستقیم فعال می‌گردد.
            </p>
          </article>

          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6">
            <div className="flex flex-wrap gap-5 text-sm font-semibold">
              <Link href="/privacy" className="text-[#0c7a63] hover:underline">
                مطالعه سیاست حفظ حریم خصوصی ←
              </Link>
              <Link href="/pricing" className="text-slate-700 hover:underline">
                مشاهده جزئیات پلن‌ها و محدودیت‌ها ←
              </Link>
            </div>
          </div>
        </div>
      </section>

      <PageCtaBand
        title="آماده تجربه مگالید با پلن رایگان هستید؟"
        description="افزونه کروم را نصب کرده و در محیط واقعی گوگل مپ و پنل مگالید آزمایش کنید."
        secondaryLink={{ href: '/chrome-extension', label: 'مشخصات افزونه کروم' }}
      />
    </>
  );
}
