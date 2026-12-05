'use client';

import Link from 'next/link';
import { FormEvent, useState } from 'react';
import {
  Check,
  CheckCircle2,
  Copy,
  Download,
  ExternalLink,
  FolderArchive,
  Sparkles,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { EXTENSION_DOWNLOAD_URL, PANEL_URL, toPersianDigits } from '@/data/megalead-data';
import type { ModalIntent } from './SiteShell';

interface ActionModalProps {
  isOpen: boolean;
  intent: ModalIntent;
  planName?: string;
  onClose: () => void;
}

const UNPACKED_STEPS = [
  {
    title: 'دریافت و باز کردن فایل فشرده افزونه',
    description:
      'ابتدا بسته افزونه مگالید را از دکمه بالا دانلود کرده و فایل فشرده را روی سیستم خود باز کنید تا یک پوشه آماده ایجاد شود.',
  },
  {
    title: 'باز کردن صفحه افزونه‌های مرورگر کروم',
    description:
      'در یک زبانه جدید مرورگر کروم، نشانی زیر را در نوار آدرس وارد کرده و کلید ورود را بزنید:',
    hasChromeUrl: true,
  },
  {
    title: 'روشن کردن حالت توسعه‌دهنده',
    description:
      'در گوشه بالای صفحه افزونه‌ها، کلید حالت توسعه‌دهنده را فعال کنید تا گزینه‌های بارگذاری دستی نمایش داده شوند.',
  },
  {
    title: 'انتخاب پوشه افزونه و اتصال خودکار به پنل',
    description:
      'روی گزینه بارگذاری افزونه بازشده کلیک کرده و پوشه‌ای را که در مرحله اول استخراج کرده‌اید انتخاب کنید. سپس وارد حساب خود در پنل کاربری شوید تا پنل کناری افزونه به‌صورت خودکار متصل شود.',
  },
];

export default function ActionModal({ isOpen, intent, planName, onClose }: ActionModalProps) {
  const [contactValue, setContactValue] = useState('');
  const [fullName, setFullName] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copiedUrl, setCopiedUrl] = useState(false);

  const resetAndClose = () => {
    setSubmitted(false);
    setErrorMessage('');
    setContactValue('');
    setFullName('');
    setCopiedUrl(false);
    onClose();
  };

  const handleCopyChromeExtensions = () => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText('chrome://extensions').catch(() => {});
    }
    setCopiedUrl(true);
    setTimeout(() => setCopiedUrl(false), 2000);
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const cleaned = contactValue.trim();

    if (fullName.trim().length < 2) {
      setErrorMessage('لطفاً نام خود یا نام مجموعه را وارد کنید.');
      return;
    }

    if (cleaned.length < 5) {
      setErrorMessage('لطفاً ایمیل حساب کاربری یا شماره تماس معتبر وارد کنید.');
      return;
    }

    setErrorMessage('');
    setSubmitted(true);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="megalead-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/65 p-4 backdrop-blur-xs"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className={`relative my-auto w-full rounded-2xl border border-slate-200 bg-white p-6 shadow-xl sm:p-7 ${
              intent === 'install' ? 'max-w-xl' : 'max-w-md'
            }`}
          >
            <button
              type="button"
              onClick={resetAndClose}
              aria-label="بستن پنجره"
              className="absolute top-4 left-4 cursor-pointer rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700"
            >
              <X className="h-5 w-5" />
            </button>

            {intent === 'install' ? (
              <div>
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-slate-950 text-[#18c4a0]">
                    <FolderArchive className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3
                      id="megalead-modal-title"
                      className="text-lg font-extrabold text-slate-950"
                    >
                      دانلود و نصب افزونه مگالید روی کروم
                    </h3>
                    <p className="mt-0.5 text-xs text-slate-500">
                      نصب سریع افزونه روی مرورگر کروم از طریق بارگذاری پوشه بازشده
                    </p>
                  </div>
                </div>

                <div className="mt-5 rounded-xl border border-[#18c4a0]/35 bg-[#18c4a0]/10 p-4">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="text-xs font-bold text-slate-950">
                        گام اول: بسته افزونه را دریافت کنید
                      </p>
                      <p className="mt-0.5 text-[11px] text-slate-600">
                        پلن رایگان شامل ۱۰۰ کسب‌وکار در ماه و دریافت تا ۳۰۰ ردیف در هر فایل اکسل
                        پس از ثبت‌نام
                      </p>
                    </div>
                    <a
                      href={EXTENSION_DOWNLOAD_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#18c4a0] px-4 py-2.5 text-xs font-bold text-slate-950 transition-colors hover:bg-[#14ae8d]"
                    >
                      <Download className="h-4 w-4" aria-hidden="true" />
                      <span>دانلود فایل افزونه</span>
                    </a>
                  </div>
                </div>

                <ol className="mt-5 space-y-3.5">
                  {UNPACKED_STEPS.map((step, index) => (
                    <li
                      key={step.title}
                      className="flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50/60 p-3.5"
                    >
                      <span className="tabular-nums flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-slate-950 text-xs font-bold text-[#18c4a0]">
                        {toPersianDigits(index + 1)}
                      </span>
                      <div className="min-w-0 flex-1">
                        <h4 className="text-xs font-bold text-slate-950 sm:text-sm">
                          {step.title}
                        </h4>
                        <p className="mt-1 text-xs leading-6 text-slate-600">{step.description}</p>

                        {step.hasChromeUrl && (
                          <div className="mt-2 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2">
                            <code
                              dir="ltr"
                              className="font-mono text-xs font-semibold text-slate-900 select-all"
                            >
                              chrome://extensions
                            </code>
                            <button
                              type="button"
                              onClick={handleCopyChromeExtensions}
                              className="inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-[#0c7a63] hover:text-[#095c4b]"
                            >
                              {copiedUrl ? (
                                <>
                                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                                  <span>کپی شد</span>
                                </>
                              ) : (
                                <>
                                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                                  <span>کپی آدرس</span>
                                </>
                              )}
                            </button>
                          </div>
                        )}
                      </div>
                    </li>
                  ))}
                </ol>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
                  <div className="flex flex-wrap items-center gap-4">
                    <a
                      href={PANEL_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0c7a63] hover:text-[#095c4b]"
                    >
                      <span>ورود به پنل کاربری مگالید</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                    <Link
                      href="/guide"
                      onClick={resetAndClose}
                      className="text-xs font-medium text-slate-600 hover:text-slate-950"
                    >
                      مشاهده راهنمای کامل
                    </Link>
                  </div>

                  <button
                    type="button"
                    onClick={resetAndClose}
                    className="cursor-pointer rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50"
                  >
                    بستن راهنما
                  </button>
                </div>
              </div>
            ) : !submitted ? (
              <>
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-950 text-[#18c4a0]">
                  <Sparkles className="h-5 w-5" aria-hidden="true" />
                </div>

                <h3
                  id="megalead-modal-title"
                  className="mt-4 text-lg font-extrabold text-slate-950"
                >
                  {`درخواست ارتقا به ${planName ?? 'پلن حرفه‌ای یا آژانس'}`}
                </h3>
                <p className="mt-2 text-xs leading-6 text-slate-600 sm:text-sm">
                  برای افزایش سقف استخراج ماهانه به ۲٬۵۰۰ یا ۲۵٬۰۰۰ کسب‌وکار، کمپین‌های بیشتر،
                  اتصال چند مرورگر و دریافت خروجی اکسل نامحدود، نام و ایمیل حساب کاربری یا شماره
                  تماس خود را ثبت کنید تا هماهنگی ارتقا انجام شود.
                </p>

                <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                  <div>
                    <label
                      htmlFor="modal-fullname"
                      className="block text-xs font-semibold text-slate-700"
                    >
                      نام یا نام مجموعه
                    </label>
                    <input
                      id="modal-fullname"
                      type="text"
                      value={fullName}
                      onChange={(event) => setFullName(event.target.value)}
                      placeholder="مثلاً علی رضایی یا آژانس موج"
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#18c4a0] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="modal-contact"
                      className="block text-xs font-semibold text-slate-700"
                    >
                      ایمیل حساب کاربری یا شماره تماس
                    </label>
                    <input
                      id="modal-contact"
                      type="text"
                      value={contactValue}
                      onChange={(event) => setContactValue(event.target.value)}
                      placeholder="مثلاً ۰۹۱۲۳۴۵۶۷۸۹ یا ایمیل ثبت‌شده در پنل"
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#18c4a0] focus:outline-none"
                    />
                  </div>

                  {errorMessage && (
                    <p className="text-xs font-medium text-rose-600">{errorMessage}</p>
                  )}

                  <div className="flex items-center gap-2.5 pt-2">
                    <button
                      type="submit"
                      className="flex-1 cursor-pointer rounded-xl bg-[#18c4a0] px-4 py-3 text-sm font-bold text-slate-950 transition-colors hover:bg-[#14ae8d]"
                    >
                      ثبت درخواست ارتقا
                    </button>
                    <button
                      type="button"
                      onClick={resetAndClose}
                      className="cursor-pointer rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50"
                    >
                      انصراف
                    </button>
                  </div>
                </form>

                <div className="mt-4 border-t border-slate-100 pt-3 text-center">
                  <a
                    href={PANEL_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0c7a63] hover:text-[#095c4b]"
                  >
                    <span>یا ورود مستقیم به پنل کاربری مگالید</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </>
            ) : (
              <div className="py-4 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#18c4a0]/15 text-[#0c7a63]">
                  <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-lg font-extrabold text-slate-950">
                  درخواست ارتقای شما ثبت شد
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  همکاران ما برای هماهنگی و فعال‌سازی پلن درخواستی با شما تماس می‌گیرند. تا آن زمان
                  می‌توانید از پلن رایگان در پنل استفاده کنید.
                </p>
                <button
                  type="button"
                  onClick={resetAndClose}
                  className="mt-6 w-full cursor-pointer rounded-xl bg-slate-950 px-5 py-3 text-sm font-semibold text-[#18c4a0] transition-colors hover:bg-slate-800"
                >
                  بستن
                </button>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
