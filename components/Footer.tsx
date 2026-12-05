'use client';

import Image from 'next/image';
import Link from 'next/link';
import { EXTENSION_DOWNLOAD_URL, PANEL_URL } from '@/data/megalead-data';
import { useSiteModal } from './SiteShell';

export default function Footer() {
  const { openInstallModal, openUpgradeModal } = useSiteModal();

  return (
    <footer className="border-t border-slate-800 bg-[#05090b] py-12 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <Image
                src="/assets/icon-megalead.png"
                alt="لوگوی مگالید"
                width={32}
                height={32}
                referrerPolicy="no-referrer"
                className="h-8 w-8 rounded-lg object-cover"
              />
              <span className="text-lg font-extrabold text-white">مگالید</span>
            </Link>
            <p className="mt-3 max-w-md text-sm leading-7 text-slate-400">
              افزونه کروم و پنل آنلاین مگالید برای جمع‌آوری شماره تماس و اطلاعات کسب‌وکارها از گوگل
              مپ، بررسی وب‌سایت رسمی مشاغل، اولویت‌بندی مشتریان و دریافت فایل اکسل مرتب و فارسی.
            </p>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-sm font-bold text-white">محصول</h3>
            <ul className="mt-3 space-y-2.5 text-sm">
              <li>
                <Link href="/" className="text-slate-400 transition-colors hover:text-[#18c4a0]">
                  صفحه اصلی
                </Link>
              </li>
              <li>
                <Link
                  href="/chrome-extension"
                  className="text-slate-400 transition-colors hover:text-[#18c4a0]"
                >
                  افزونه کروم
                </Link>
              </li>
              <li>
                <Link
                  href="/features"
                  className="text-slate-400 transition-colors hover:text-[#18c4a0]"
                >
                  امکانات کامل
                </Link>
              </li>
              <li>
                <Link
                  href="/use-cases"
                  className="text-slate-400 transition-colors hover:text-[#18c4a0]"
                >
                  کاربردها و فرصت‌ها
                </Link>
              </li>
              <li>
                <Link
                  href="/pricing"
                  className="text-slate-400 transition-colors hover:text-[#18c4a0]"
                >
                  تعرفه‌ها و پلن‌ها
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-sm font-bold text-white">منابع و راهنما</h3>
            <ul className="mt-3 space-y-2.5 text-sm">
              <li>
                <Link href="/guide" className="text-slate-400 transition-colors hover:text-[#18c4a0]">
                  راهنمای نصب و شروع کار
                </Link>
              </li>
              <li>
                <Link href="/faq" className="text-slate-400 transition-colors hover:text-[#18c4a0]">
                  سوالات متداول
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={openInstallModal}
                  className="cursor-pointer text-slate-400 transition-colors hover:text-[#18c4a0]"
                >
                  راهنمای فوری نصب روی کروم
                </button>
              </li>
              <li>
                <a
                  href={EXTENSION_DOWNLOAD_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-400 transition-colors hover:text-[#18c4a0]"
                >
                  دانلود مستقیم بسته افزونه
                </a>
              </li>
              <li>
                <a
                  href={PANEL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-400 transition-colors hover:text-[#18c4a0]"
                >
                  ورود به پنل کاربری مگالید
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-sm font-bold text-white">قوانین و حریم خصوصی</h3>
            <ul className="mt-3 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/privacy"
                  className="text-slate-400 transition-colors hover:text-[#18c4a0]"
                >
                  سیاست حفظ حریم خصوصی
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="text-slate-400 transition-colors hover:text-[#18c4a0]"
                >
                  شرایط استفاده
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => openUpgradeModal('پلن حرفه‌ای یا آژانس')}
                  className="cursor-pointer text-slate-400 transition-colors hover:text-[#18c4a0]"
                >
                  درخواست ارتقای پلن
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-slate-800/90 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>© ۱۴۰۵ مگالید — تمامی حقوق محفوظ است.</p>
          <p>جمع‌آوری و دسته‌بندی اطلاعات عمومی کسب‌وکارها از گوگل مپ و وب‌سایت رسمی</p>
        </div>
      </div>
    </footer>
  );
}
