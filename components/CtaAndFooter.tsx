'use client';

import Image from 'next/image';
import { ArrowLeft } from 'lucide-react';
import { PANEL_URL } from '@/data/megalead-data';
import type { ModalIntent } from './Navbar';

interface CtaAndFooterProps {
  onOpenModal: (intent: ModalIntent, planName?: string) => void;
}

export default function CtaAndFooter({ onOpenModal }: CtaAndFooterProps) {
  return (
    <>
      <section className="border-t border-zinc-200/80 bg-zinc-950 py-16 text-white sm:py-20">
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-balance text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
            نخستین فهرست مشتریان آماده تماس را همین امروز بسازید
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-zinc-300 sm:text-base">
            افزونه مگالید را روی مرورگر کروم نصب کنید و بدون نیاز به پرداخت، ۳۰۰ ردیف خروجی اکسل رایگان از کسب‌وکارهای شهر و صنف هدف خود دریافت نمایید.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <button
              type="button"
              onClick={() => onOpenModal('install')}
              className="inline-flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-xl bg-[#E5BC52] px-6 py-3.5 text-sm font-bold text-zinc-950 transition-colors duration-150 hover:bg-[#D4A738] sm:text-base"
            >
              <span>شروع رایگان با ۳۰۰ ردیف هدیه</span>
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <a
              href={PANEL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center whitespace-nowrap rounded-xl border border-zinc-700 bg-zinc-900 px-6 py-3.5 text-sm font-semibold text-zinc-100 transition-colors duration-150 hover:bg-zinc-800 sm:text-base"
            >
              ورود به پنل ابری مگالید
            </a>
          </div>
        </div>
      </section>

      <footer className="border-t border-zinc-800 bg-black py-12 text-zinc-300">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
            <div className="md:col-span-6">
              <div className="flex items-center gap-2.5">
                <Image
                  src="/assets/icon-megalead.png"
                  alt="لوگوی مگالید"
                  width={32}
                  height={32}
                  referrerPolicy="no-referrer"
                  className="h-8 w-8 rounded-lg object-cover"
                />
                <span className="text-lg font-extrabold text-white">مگالید</span>
              </div>
              <p className="mt-3 max-w-md text-sm leading-7 text-zinc-400">
                از نقشه تا مشتری؛ افزونه مرورگر کروم و پنل ابری هوشمند برای استخراج خودکار، پاکسازی، امتیازدهی و آماده‌سازی بانک اطلاعاتی کسب‌وکارها از گوگل مپ.
              </p>
            </div>

            <div className="md:col-span-3">
              <h3 className="text-sm font-bold text-white">بخش‌های صفحه</h3>
              <ul className="mt-3 space-y-2.5 text-sm">
                <li>
                  <a href="#live-preview" className="text-zinc-400 transition-colors hover:text-[#F0C85A]">
                    پیش‌نمایش پنل ابری
                  </a>
                </li>
                <li>
                  <a href="#features" className="text-zinc-400 transition-colors hover:text-[#F0C85A]">
                    امکانات کلیدی
                  </a>
                </li>
                <li>
                  <a href="#how-it-works" className="text-zinc-400 transition-colors hover:text-[#F0C85A]">
                    نحوه کار
                  </a>
                </li>
                <li>
                  <a href="#pricing" className="text-zinc-400 transition-colors hover:text-[#F0C85A]">
                    تعرفه‌ها و پلن‌ها
                  </a>
                </li>
                <li>
                  <a href="#faq" className="text-zinc-400 transition-colors hover:text-[#F0C85A]">
                    سوالات متداول
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-3">
              <h3 className="text-sm font-bold text-white">دسترسی سریع</h3>
              <ul className="mt-3 space-y-2.5 text-sm">
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenModal('install')}
                    className="cursor-pointer text-zinc-400 transition-colors hover:text-[#F0C85A]"
                  >
                    نصب افزونه کروم
                  </button>
                </li>
                <li>
                  <a
                    href={PANEL_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-zinc-400 transition-colors hover:text-[#F0C85A]"
                  >
                    ورود به پنل ابری مگالید
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenModal('plan', 'پلن تیمی و سازمانی')}
                    className="cursor-pointer text-zinc-400 transition-colors hover:text-[#F0C85A]"
                  >
                    درخواست اشتراک سازمانی
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-zinc-800/90 pt-6 text-xs text-zinc-500 sm:flex-row sm:items-center">
            <p>© ۱۴۰۵ مگالید — تمامی حقوق مادی و معنوی محفوظ است.</p>
            <p>پشتیبانی کامل از شهرهای ایران و زبان فارسی</p>
          </div>
        </div>
      </footer>
    </>
  );
}
