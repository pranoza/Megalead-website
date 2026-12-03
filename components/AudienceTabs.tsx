'use client';

import { useState } from 'react';
import { Check, Search } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { AUDIENCE_TABS } from '@/data/megalead-data';

export default function AudienceTabs() {
  const [activeTabId, setActiveTabId] = useState(AUDIENCE_TABS[0].id);

  const activeTab = AUDIENCE_TABS.find((tab) => tab.id === activeTabId) ?? AUDIENCE_TABS[0];

  return (
    <section className="border-t border-zinc-200/80 bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-amber-700">کاربردهای واقعی در کسب‌وکارها</p>
          <h2 className="text-balance mt-2 text-2xl font-extrabold tracking-tight text-zinc-950 sm:text-3xl">
            مگالید مناسب چه کسانی است؟
          </h2>
          <p className="mt-3 text-sm leading-7 text-zinc-600 sm:text-base">
            گروه شغلی خود را انتخاب کنید تا ببینید تیم‌های موفق چگونه از اطلاعات استخراج‌شده برای جذب مشتری جدید استفاده می‌کنند.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="گروه‌های کاربری مگالید"
          className="mt-8 flex flex-wrap gap-2 rounded-xl border border-zinc-200 bg-zinc-50 p-1.5"
        >
          {AUDIENCE_TABS.map((tab) => {
            const isSelected = tab.id === activeTabId;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => setActiveTabId(tab.id)}
                className={`flex-1 cursor-pointer whitespace-nowrap rounded-lg px-4 py-2.5 text-xs font-semibold transition-colors duration-150 sm:text-sm ${
                  isSelected
                    ? 'bg-zinc-950 text-[#F0C85A]'
                    : 'text-zinc-600 hover:bg-white hover:text-zinc-950'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="mt-6 rounded-2xl border border-zinc-200 bg-zinc-50/50 p-6 sm:p-8 lg:p-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center"
            >
              <div className="lg:col-span-7">
                <h3 className="text-xl font-extrabold leading-8 text-zinc-950 sm:text-2xl">
                  {activeTab.headline}
                </h3>
                <p className="mt-3 text-sm leading-7 text-zinc-600 sm:text-base">
                  {activeTab.summary}
                </p>

                <ul className="mt-6 space-y-3">
                  {activeTab.realUsage.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm leading-6 text-zinc-800">
                      <Check
                        className="mt-1 h-4 w-4 shrink-0 text-amber-700"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-4 rounded-xl border border-zinc-200 bg-white p-6 lg:col-span-5">
                <div>
                  <span className="text-xs font-medium text-zinc-500">نمونه جستجوی هدف</span>
                  <div className="mt-2 flex items-center gap-2 rounded-lg border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 text-xs font-semibold text-zinc-900 sm:text-sm">
                    <Search className="h-4 w-4 shrink-0 text-amber-700" aria-hidden="true" />
                    <span>{activeTab.sampleSearch}</span>
                  </div>
                </div>

                <div className="border-t border-zinc-100 pt-4">
                  <span className="text-xs font-medium text-zinc-500">دستاورد ملموس</span>
                  <p className="mt-1.5 text-sm font-bold leading-6 text-amber-700 sm:text-base">
                    {activeTab.outcomeMetric}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
