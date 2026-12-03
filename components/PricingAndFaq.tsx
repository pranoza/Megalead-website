'use client';

import { useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { FAQ_ITEMS, PANEL_URL, PRICING_PLANS } from '@/data/megalead-data';
import type { ModalIntent } from './Navbar';

interface PricingAndFaqProps {
  onOpenModal: (intent: ModalIntent, planName?: string) => void;
}

export default function PricingAndFaq({ onOpenModal }: PricingAndFaqProps) {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('annual');
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ITEMS[0].id);

  return (
    <>
      <section
        id="pricing"
        className="border-t border-zinc-200/80 bg-zinc-50/70 py-16 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold text-amber-700">تعرفه‌های شفاف و انعطاف‌پذیر</p>
            <h2 className="text-balance mt-2 text-2xl font-extrabold tracking-tight text-zinc-950 sm:text-3xl">
              با پلن رایگان شروع کنید و متناسب با رشد فروش ارتقا دهید
            </h2>
            <p className="mt-3 text-sm leading-7 text-zinc-600 sm:text-base">
              همه قیمت‌ها به تومان است. پیش از خرید اشتراک می‌توانید کیفیت داده‌ها را با ۳۰۰ ردیف خروجی اکسل رایگان بسنجید.
            </p>

            <div className="mt-7 inline-flex items-center rounded-xl border border-zinc-200 bg-white p-1">
              <button
                type="button"
                onClick={() => setBillingCycle('monthly')}
                className={`cursor-pointer whitespace-nowrap rounded-lg px-4 py-2 text-xs font-semibold transition-colors duration-150 sm:text-sm ${
                  billingCycle === 'monthly'
                    ? 'bg-zinc-950 text-[#F0C85A]'
                    : 'text-zinc-600 hover:text-zinc-950'
                }`}
              >
                پرداخت ماهانه
              </button>
              <button
                type="button"
                onClick={() => setBillingCycle('annual')}
                className={`cursor-pointer whitespace-nowrap rounded-lg px-4 py-2 text-xs font-semibold transition-colors duration-150 sm:text-sm ${
                  billingCycle === 'annual'
                    ? 'bg-zinc-950 text-[#F0C85A]'
                    : 'text-zinc-600 hover:text-zinc-950'
                }`}
              >
                پرداخت سالانه (۲۰ درصد تخفیف)
              </button>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3 lg:items-stretch">
            {PRICING_PLANS.map((plan) => {
              const displayPrice =
                billingCycle === 'annual' ? plan.annualPrice : plan.monthlyPrice;
              const isPro = Boolean(plan.isRecommended);
              const cycleLabel = billingCycle === 'annual' ? 'سالانه' : 'ماهانه';

              return (
                <div
                  key={plan.id}
                  className={`flex flex-col justify-between rounded-2xl border p-6 sm:p-8 ${
                    isPro
                      ? 'border-zinc-950 bg-zinc-950 text-white'
                      : 'border-zinc-200 bg-white text-zinc-900'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-lg font-extrabold">{plan.name}</h3>
                      {isPro && (
                        <span className="text-xs font-semibold text-[#F0C85A]">پیشنهادی</span>
                      )}
                    </div>

                    <p
                      className={`mt-2 text-xs leading-6 ${
                        isPro ? 'text-zinc-300' : 'text-zinc-600'
                      }`}
                    >
                      {plan.audience}
                    </p>

                    <div
                      className={`mt-6 border-y py-5 ${
                        isPro ? 'border-zinc-800' : 'border-zinc-100'
                      }`}
                    >
                      <div className="flex items-baseline gap-2">
                        <span className="tabular-nums text-3xl font-extrabold tracking-tight sm:text-4xl">
                          {displayPrice}
                        </span>
                        <span
                          className={`text-xs font-medium ${
                            isPro ? 'text-zinc-300' : 'text-zinc-500'
                          }`}
                        >
                          {plan.priceUnit}
                        </span>
                      </div>
                      {plan.id !== 'free' && billingCycle === 'annual' && (
                        <p
                          className={`mt-1.5 text-[11px] font-medium ${
                            isPro ? 'text-[#F0C85A]' : 'text-amber-700'
                          }`}
                        >
                          محاسبه با ۲۰ درصد تخفیف پرداخت سالانه
                        </p>
                      )}
                    </div>

                    <ul className="mt-6 space-y-3.5">
                      {plan.features.map((feature) => (
                        <li
                          key={feature}
                          className={`flex items-start gap-2.5 text-sm leading-6 ${
                            isPro ? 'text-zinc-200' : 'text-zinc-700'
                          }`}
                        >
                          <Check
                            className={`mt-1 h-4 w-4 shrink-0 ${
                              isPro ? 'text-[#E5BC52]' : 'text-amber-700'
                            }`}
                            aria-hidden="true"
                          />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {plan.id === 'pro' ? (
                    <a
                      href={PANEL_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-8 block w-full whitespace-nowrap rounded-xl bg-[#E5BC52] px-5 py-3 text-center text-sm font-bold text-zinc-950 transition-colors duration-150 hover:bg-[#D4A738]"
                    >
                      {plan.ctaLabel}
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() =>
                        onOpenModal(
                          plan.id === 'free' ? 'install' : 'plan',
                          `${plan.name} (${cycleLabel})`,
                        )
                      }
                      className="mt-8 w-full cursor-pointer whitespace-nowrap rounded-xl border border-zinc-300 bg-white px-5 py-3 text-sm font-bold text-zinc-900 transition-colors duration-150 hover:bg-zinc-50"
                    >
                      {plan.ctaLabel}
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="faq" className="border-t border-zinc-200/80 bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-sm font-semibold text-amber-700">پاسخ به پرسش‌های پرتکرار</p>
            <h2 className="text-balance mt-2 text-2xl font-extrabold tracking-tight text-zinc-950 sm:text-3xl">
              سوالات متداول درباره استخراج اطلاعات از گوگل مپ با مگالید
            </h2>
          </div>

          <div className="mt-10 divide-y divide-zinc-200 rounded-2xl border border-zinc-200 bg-white">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openFaqId === item.id;
              return (
                <div key={item.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? null : item.id)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-5 text-right transition-colors hover:bg-zinc-50/70 sm:px-6"
                  >
                    <span className="text-sm font-bold text-zinc-950 sm:text-base">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-zinc-500 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-amber-700' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                        className="px-5 pb-5 sm:px-6"
                      >
                        <p className="text-sm leading-7 text-zinc-600">{item.answer}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
