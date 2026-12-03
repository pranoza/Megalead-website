'use client';

import {
  Cloud,
  FileSpreadsheet,
  Globe,
  Layers,
  PanelRight,
  Sparkles,
} from 'lucide-react';
import { motion } from 'motion/react';
import { FEATURES_LIST, FeatureItem, WORKFLOW_STEPS, toPersianDigits } from '@/data/megalead-data';

function renderFeatureIcon(iconName: FeatureItem['iconName']) {
  const iconClass = 'h-5 w-5 text-[#F0C85A]';
  switch (iconName) {
    case 'sidebar':
      return <PanelRight className={iconClass} aria-hidden="true" />;
    case 'globe':
      return <Globe className={iconClass} aria-hidden="true" />;
    case 'cloud':
      return <Cloud className={iconClass} aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles className={iconClass} aria-hidden="true" />;
    case 'spreadsheet':
      return <FileSpreadsheet className={iconClass} aria-hidden="true" />;
    case 'layers':
      return <Layers className={iconClass} aria-hidden="true" />;
  }
}

export default function FeaturesAndSteps() {
  return (
    <>
      <section id="features" className="border-t border-zinc-200/80 bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-amber-700">امکانات کلیدی مگالید</p>
            <h2 className="text-balance mt-2 text-2xl font-extrabold tracking-tight text-zinc-950 sm:text-3xl">
              امکانات کامل برای استخراج اطلاعات کسب‌وکارها و تبدیل گوگل مپ به اکسل
            </h2>
            <p className="mt-3 text-sm leading-7 text-zinc-600 sm:text-base">
              از لحظه جستجو در مرورگر تا جمع‌آوری شماره تماس، پاکسازی خودکار، امتیازدهی و دریافت خروجی اکسل از گوگل مپ، تمام مراحل ساخت بانک اطلاعات مشاغل در یک جریان یکپارچه انجام می‌شود.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {FEATURES_LIST.map((feature, idx) => (
              <motion.article
                key={feature.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-6 transition-colors duration-150 hover:border-zinc-300"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-zinc-950">
                      {renderFeatureIcon(feature.iconName)}
                    </span>
                    <span className="tabular-nums text-xs font-bold text-zinc-400">
                      {feature.index}
                    </span>
                  </div>

                  <h3 className="mt-5 text-base font-bold text-zinc-950">{feature.title}</h3>
                  <p className="mt-2.5 text-sm leading-7 text-zinc-600">{feature.description}</p>
                </div>

                <div className="mt-5 border-t border-zinc-100 pt-4 text-xs font-semibold text-amber-700">
                  {feature.highlight}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="how-it-works"
        className="border-t border-zinc-200/80 bg-zinc-50/70 py-16 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold text-amber-700">شروع سریع و بدون پیچیدگی</p>
            <h2 className="text-balance mt-2 text-2xl font-extrabold tracking-tight text-zinc-950 sm:text-3xl">
              نحوه کار با مگالید در سه مرحله ساده
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {WORKFLOW_STEPS.map((item, idx) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.35, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-2xl border border-zinc-200 bg-white p-6 sm:p-8"
              >
                <div className="flex items-center justify-between border-b border-zinc-100 pb-4">
                  <span className="text-sm font-extrabold text-amber-700">{item.step}</span>
                  <span className="tabular-nums text-xs font-semibold text-zinc-400">
                    ۰{toPersianDigits(idx + 1)} از ۰۳
                  </span>
                </div>
                <h3 className="mt-5 text-base font-bold leading-7 text-zinc-950">{item.title}</h3>
                <p className="mt-2.5 text-sm leading-7 text-zinc-600">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
