'use client';

import { CheckCircle2, Clock, XCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { COMPARISON_ITEMS, TRUST_METRICS } from '@/data/megalead-data';

export default function TrustAndComparison() {
  return (
    <>
      <section aria-label="مزیت‌های کلیدی مگالید" className="border-b border-zinc-200/80 bg-white py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-0 md:divide-x md:divide-x-reverse md:divide-zinc-200">
            {TRUST_METRICS.map((metric, idx) => (
              <motion.div
                key={metric.title}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.35, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="md:px-8 first:md:pr-0 last:md:pl-0"
              >
                <div className="tabular-nums text-2xl font-extrabold text-amber-700 sm:text-3xl">
                  {metric.value}
                </div>
                <h3 className="mt-2 text-base font-bold text-zinc-950">{metric.title}</h3>
                <p className="mt-1.5 text-sm leading-6 text-zinc-600">{metric.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-zinc-50/70 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-balance text-2xl font-extrabold tracking-tight text-zinc-950 sm:text-3xl">
              تفاوت ساعت‌ها جستجوی دستی با چند دقیقه استخراج هوشمند
            </h2>
            <p className="mt-3 text-sm leading-7 text-zinc-600 sm:text-base">
              به جای اتلاف زمان تیم فروش برای کپی‌کردن شماره تلفن و بررسی تک‌تک وب‌سایت‌ها، فهرست مشتریان آماده تماس را یک‌جا دریافت کنید.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2 lg:items-stretch">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-6 sm:p-8"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-100 pb-5">
                  <div>
                    <h3 className="text-lg font-bold text-zinc-900">
                      {COMPARISON_ITEMS.traditional.title}
                    </h3>
                    <p className="mt-1 text-xs text-zinc-500">
                      {COMPARISON_ITEMS.traditional.subtitle}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-600">
                    <Clock className="h-4 w-4 text-zinc-400" aria-hidden="true" />
                    {COMPARISON_ITEMS.traditional.duration}
                  </span>
                </div>

                <ul className="mt-6 space-y-4">
                  {COMPARISON_ITEMS.traditional.points.map((point) => (
                    <li key={point} className="flex items-start gap-3 text-sm leading-6 text-zinc-600">
                      <XCircle
                        className="mt-1 h-4 w-4 shrink-0 text-zinc-400"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col justify-between rounded-2xl border border-zinc-800 bg-zinc-950 p-6 text-white sm:p-8"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-800 pb-5">
                  <div>
                    <h3 className="text-lg font-bold text-white">
                      {COMPARISON_ITEMS.megalead.title}
                    </h3>
                    <p className="mt-1 text-xs text-zinc-300">
                      {COMPARISON_ITEMS.megalead.subtitle}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F0C85A]">
                    <Clock className="h-4 w-4" aria-hidden="true" />
                    {COMPARISON_ITEMS.megalead.duration}
                  </span>
                </div>

                <ul className="mt-6 space-y-4">
                  {COMPARISON_ITEMS.megalead.points.map((point) => (
                    <li key={point} className="flex items-start gap-3 text-sm leading-6 text-zinc-200">
                      <CheckCircle2
                        className="mt-1 h-4 w-4 shrink-0 text-[#E5BC52]"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
