import type { Metadata } from 'next';
import Link from 'next/link';
import { Check, ChevronDown } from 'lucide-react';
import { InstallModalButton, UpgradeModalButton } from '@/components/ModalTriggers';
import PageCtaBand from '@/components/PageCtaBand';
import PageHeader from '@/components/PageHeader';
import { FAQ_ITEMS, PANEL_URL, REAL_PRICING_PLANS } from '@/data/megalead-data';
import { buildBreadcrumbJsonLd, createPageMetadata } from '@/lib/seo';

export const dynamic = 'force-static';

export const metadata: Metadata = createPageMetadata({
  title: 'تعرفه و پلن‌های مگالید | پلن رایگان، حرفه‌ای و آژانس',
  description:
    'مقایسه کامل پلن رایگان (۱۰۰ کسب‌وکار در ماه)، پلن حرفه‌ای (۲٬۵۰۰ کسب‌وکار) و پلن آژانس (۲۵٬۰۰۰ کسب‌وکار) در مگالید همراه با خروجی اکسل فارسی.',
  path: '/pricing',
  keywords: [
    'تعرفه مگالید',
    'پلن رایگان مگالید',
    'سهمیه ماهانه مگالید',
    'پلن حرفه‌ای مگالید',
    'پلن آژانس مگالید',
  ],
});

export default function PricingPage() {
  const breadcrumbs = [
    { name: 'خانه', href: '/' },
    { name: 'تعرفه‌ها', href: '/pricing' },
  ];

  const pricingFaqs = FAQ_ITEMS.filter((item) => item.category === 'pricing');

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
        kicker="تعرفه‌ها و سهمیه واقعی سامانه"
        title="پلن‌های رایگان، حرفه‌ای و آژانس در مگالید"
        description="پس از ثبت‌نام در پنل مگالید، پلن رایگان بلافاصله با سهمیه ۱۰۰ کسب‌وکار در ماه و تا ۳۰۰ ردیف در هر خروجی اکسل برای شما فعال می‌شود. برای افزایش سقف ماهانه، کمپین‌ها، مرورگرهای متصل و دریافت خروجی اکسل نامحدود می‌توانید درخواست ارتقا به پلن حرفه‌ای یا آژانس ثبت کنید."
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:items-stretch">
            {REAL_PRICING_PLANS.map((plan) => {
              const isPro = Boolean(plan.isRecommended);
              return (
                <article
                  key={plan.id}
                  className={`flex flex-col justify-between rounded-2xl border p-6 sm:p-8 ${
                    isPro
                      ? 'border-[#18c4a0]/45 bg-slate-950 text-white'
                      : 'border-slate-200 bg-white text-slate-900'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h2 className="text-xl font-extrabold">{plan.name}</h2>
                      {isPro && (
                        <span className="text-xs font-semibold text-[#18c4a0]">پیشنهادی</span>
                      )}
                    </div>

                    <p
                      className={`mt-3 text-xs leading-6 ${
                        isPro ? 'text-slate-300' : 'text-slate-600'
                      }`}
                    >
                      {plan.subtitle}
                    </p>

                    <div
                      className={`mt-6 border-y py-4 ${
                        isPro ? 'border-slate-800' : 'border-slate-100'
                      }`}
                    >
                      <div className="text-2xl font-extrabold">{plan.priceLabel}</div>
                      <p
                        className={`mt-1 text-xs ${
                          isPro ? 'text-[#18c4a0]' : 'text-[#0c7a63]'
                        }`}
                      >
                        {plan.priceNote}
                      </p>
                    </div>

                    <dl
                      className={`mt-5 space-y-2.5 border-b pb-5 text-xs ${
                        isPro ? 'border-slate-800' : 'border-slate-100'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <dt className={isPro ? 'text-slate-400' : 'text-slate-500'}>
                          سهمیه ماهانه:
                        </dt>
                        <dd className="tabular-nums font-bold">{plan.quotas.monthlyLeads}</dd>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <dt className={isPro ? 'text-slate-400' : 'text-slate-500'}>کمپین‌ها:</dt>
                        <dd className="tabular-nums font-bold">{plan.quotas.campaigns}</dd>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <dt className={isPro ? 'text-slate-400' : 'text-slate-500'}>
                          مرورگر متصل:
                        </dt>
                        <dd className="tabular-nums font-bold">{plan.quotas.connectedBrowsers}</dd>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <dt className={isPro ? 'text-slate-400' : 'text-slate-500'}>
                          نمای ذخیره‌شده:
                        </dt>
                        <dd className="tabular-nums font-bold">{plan.quotas.savedViews}</dd>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <dt className={isPro ? 'text-slate-400' : 'text-slate-500'}>
                          خروجی اکسل:
                        </dt>
                        <dd
                          className={`tabular-nums font-bold ${
                            isPro ? 'text-[#18c4a0]' : 'text-[#0c7a63]'
                          }`}
                        >
                          {plan.quotas.csvExportLimit}
                        </dd>
                      </div>
                    </dl>

                    <ul className="mt-5 space-y-3">
                      {plan.highlights.map((feature) => (
                        <li
                          key={feature}
                          className={`flex items-start gap-2.5 text-xs leading-6 sm:text-sm ${
                            isPro ? 'text-slate-200' : 'text-slate-700'
                          }`}
                        >
                          <Check
                            className={`mt-1 h-4 w-4 shrink-0 ${
                              isPro ? 'text-[#18c4a0]' : 'text-[#0c7a63]'
                            }`}
                            aria-hidden="true"
                          />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8">
                    {plan.ctaType === 'install' ? (
                      <InstallModalButton
                        label={plan.ctaLabel}
                        variant="outline"
                        className="w-full py-3"
                        showDownloadIcon={false}
                      />
                    ) : (
                      <UpgradeModalButton
                        planName={plan.name}
                        label={plan.ctaLabel}
                        variant={isPro ? 'primary' : 'outline'}
                        className="w-full py-3"
                      />
                    )}
                  </div>
                </article>
              );
            })}
          </div>

          <div className="mt-14 overflow-x-auto rounded-2xl border border-slate-200 bg-white">
            <table className="w-full min-w-[680px] border-collapse text-right text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-xs font-bold text-slate-700">
                  <th className="py-4 pr-6 pl-4">شاخص و محدودیت سامانه</th>
                  <th className="px-4 py-4">پلن رایگان</th>
                  <th className="px-4 py-4 text-[#0c7a63]">پلن حرفه‌ای</th>
                  <th className="py-4 pr-4 pl-6">پلن آژانس</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs sm:text-sm">
                <tr>
                  <td className="py-4 pr-6 pl-4 font-semibold text-slate-900">
                    سهمیه کسب‌وکار ماهانه
                  </td>
                  <td className="tabular-nums px-4 py-4 text-slate-700">۱۰۰ کسب‌وکار</td>
                  <td className="tabular-nums px-4 py-4 font-bold text-slate-950">
                    ۲٬۵۰۰ کسب‌وکار
                  </td>
                  <td className="tabular-nums py-4 pr-4 pl-6 font-bold text-slate-950">
                    ۲۵٬۰۰۰ کسب‌وکار
                  </td>
                </tr>
                <tr>
                  <td className="py-4 pr-6 pl-4 font-semibold text-slate-900">تعداد کمپین مجاز</td>
                  <td className="tabular-nums px-4 py-4 text-slate-700">۵ کمپین</td>
                  <td className="tabular-nums px-4 py-4 font-bold text-slate-950">۵۰ کمپین</td>
                  <td className="tabular-nums py-4 pr-4 pl-6 font-bold text-slate-950">
                    ۵۰۰ کمپین
                  </td>
                </tr>
                <tr>
                  <td className="py-4 pr-6 pl-4 font-semibold text-slate-900">
                    تعداد مرورگر متصل هم‌زمان
                  </td>
                  <td className="tabular-nums px-4 py-4 text-slate-700">۱ مرورگر</td>
                  <td className="tabular-nums px-4 py-4 font-bold text-slate-950">۳ مرورگر</td>
                  <td className="tabular-nums py-4 pr-4 pl-6 font-bold text-slate-950">
                    ۱۰ مرورگر
                  </td>
                </tr>
                <tr>
                  <td className="py-4 pr-6 pl-4 font-semibold text-slate-900">
                    نماهای ذخیره‌شده
                  </td>
                  <td className="tabular-nums px-4 py-4 text-slate-700">۳ نما</td>
                  <td className="tabular-nums px-4 py-4 font-bold text-slate-950">۲۵ نما</td>
                  <td className="tabular-nums py-4 pr-4 pl-6 font-bold text-slate-950">۱۰۰ نما</td>
                </tr>
                <tr>
                  <td className="py-4 pr-6 pl-4 font-semibold text-slate-900">
                    ظرفیت هر فایل اکسل
                  </td>
                  <td className="tabular-nums px-4 py-4 text-slate-700">تا ۳۰۰ ردیف</td>
                  <td className="px-4 py-4 font-bold text-[#0c7a63]">نامحدود</td>
                  <td className="py-4 pr-4 pl-6 font-bold text-[#0c7a63]">نامحدود</td>
                </tr>
                <tr>
                  <td className="py-4 pr-6 pl-4 font-semibold text-slate-900">نحوه فعال‌سازی</td>
                  <td className="px-4 py-4 text-slate-700">فوری بلافاصله پس از ثبت‌نام</td>
                  <td className="px-4 py-4 text-slate-700">درخواست ارتقا / هماهنگی پشتیبانی</td>
                  <td className="py-4 pr-4 pl-6 text-slate-700">
                    درخواست ارتقا / هماهنگی پشتیبانی
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="mt-10 rounded-2xl border border-slate-200 bg-slate-50/70 p-6 sm:p-8">
            <h2 className="text-lg font-extrabold text-slate-950">
              مسیر شفاف شروع کار و ارتقای پلن
            </h2>
            <p className="mt-2 text-sm leading-7 text-slate-600">
              در حال حاضر پرداخت آنلاین خودکار داخل سایت وجود ندارد. تمام کاربران جدید با ثبت‌نام
              در{' '}
              <a
                href={PANEL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#0c7a63] hover:underline"
              >
                پنل کاربری مگالید
              </a>{' '}
              به‌صورت فوری روی پلن رایگان (۱۰۰ کسب‌وکار در ماه) شروع می‌کنند و در صورت نیاز به
              سهمیه‌های بالاتر پلن حرفه‌ای یا آژانس، درخواست ارتقا ثبت می‌نمایند تا هماهنگی
              فعال‌سازی انجام شود.
            </p>
          </div>
        </div>
      </section>

      <section className="border-t border-slate-200/80 bg-slate-50/70 py-14 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-xl font-extrabold text-slate-950 sm:text-2xl">
              پرسش‌های متداول درباره سهمیه و پلن‌ها
            </h2>
            <Link href="/faq" className="text-xs font-bold text-[#0c7a63] hover:underline">
              مشاهده همه سوالات متداول ←
            </Link>
          </div>

          <div className="mt-6 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
            {pricingFaqs.map((item, idx) => (
              <details key={item.id} open={idx === 0} className="group">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-5 text-right text-sm font-bold text-slate-950 sm:px-6 sm:text-base">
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
        title="ابتدا با پلن رایگان کیفیت اطلاعات را بسنجید"
        description="افزونه کروم را نصب کرده و بلافاصله با ۱۰۰ کسب‌وکار در ماه رایگان در پنل مگالید شروع کنید."
        secondaryLink={{ href: '/guide', label: 'آموزش نصب و شروع کار' }}
      />
    </>
  );
}
