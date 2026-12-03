'use client';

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
import type { ModalIntent } from './Navbar';

interface ActionModalProps {
  isOpen: boolean;
  intent: ModalIntent;
  planName?: string;
  onClose: () => void;
}

const UNPACKED_STEPS = [
  {
    title: 'دریافت و استخراج فایل فشرده افزونه',
    description:
      'ابتدا فایل افزونه مگالید را از دکمه زیر دانلود کرده و فایل فشرده را از حالت فشرده خارج کنید تا یک پوشه آماده روی سیستم شما ایجاد شود.',
  },
  {
    title: 'باز کردن بخش افزونه‌های مرورگر کروم',
    description:
      'در یک زبانه جدید در مرورگر کروم، نشانی زیر را در نوار آدرس وارد کرده و کلید ورود را بزنید:',
    hasChromeUrl: true,
  },
  {
    title: 'فعال‌سازی حالت توسعه‌دهنده (Developer mode)',
    description:
      'در گوشه بالای صفحه افزونه‌ها، کلید Developer mode را روشن کنید تا گزینه‌های نصب دستی ظاهر شوند.',
  },
  {
    title: 'بارگذاری پوشه استخراج‌شده (Load unpacked)',
    description:
      'روی دکمه Load unpacked کلیک کرده و پوشه‌ای را که در مرحله اول استخراج کرده‌اید انتخاب کنید. پس از آن آیکون مگالید در نوار بالای کروم فعال می‌شود.',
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
      setErrorMessage('لطفاً نام و نام خانوادگی یا نام مجموعه را وارد کنید.');
      return;
    }

    if (cleaned.length < 5) {
      setErrorMessage('لطفاً شماره موبایل یا نشانی ایمیل معتبر وارد کنید.');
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
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-zinc-950/65 p-4 backdrop-blur-xs"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className={`relative my-auto w-full rounded-2xl border border-zinc-200 bg-white p-6 shadow-xl sm:p-7 ${
              intent === 'install' ? 'max-w-xl' : 'max-w-md'
            }`}
          >
            <button
              type="button"
              onClick={resetAndClose}
              aria-label="بستن پنجره"
              className="absolute top-4 left-4 cursor-pointer rounded-lg p-1.5 text-zinc-400 transition-colors hover:bg-zinc-100 hover:text-zinc-700"
            >
              <X className="h-5 w-5" />
            </button>

            {intent === 'install' ? (
              <div>
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-zinc-950 text-[#F0C85A]">
                    <FolderArchive className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3
                      id="megalead-modal-title"
                      className="text-lg font-extrabold text-zinc-950"
                    >
                      دانلود و نصب افزونه مگالید روی کروم
                    </h3>
                    <p className="mt-0.5 text-xs text-zinc-500">
                      نصب آسان در کمتر از یک دقیقه به روش بارگذاری پوشه بازشده (Unpacked)
                    </p>
                  </div>
                </div>

                <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50/70 p-4">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="text-xs font-bold text-zinc-950">
                        گام اول: فایل افزونه را دانلود کنید
                      </p>
                      <p className="mt-0.5 text-[11px] text-zinc-600">
                        شامل ۳۰۰ ردیف خروجی اکسل رایگان برای شروع بدون نیاز به پرداخت
                      </p>
                    </div>
                    <a
                      href={EXTENSION_DOWNLOAD_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#E5BC52] px-4 py-2.5 text-xs font-bold text-zinc-950 transition-colors hover:bg-[#D4A738]"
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
                      className="flex items-start gap-3 rounded-xl border border-zinc-200 bg-zinc-50/60 p-3.5"
                    >
                      <span className="tabular-nums flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-zinc-950 text-xs font-bold text-[#F0C85A]">
                        {toPersianDigits(index + 1)}
                      </span>
                      <div className="min-w-0 flex-1">
                        <h4 className="text-xs font-bold text-zinc-950 sm:text-sm">
                          {step.title}
                        </h4>
                        <p className="mt-1 text-xs leading-6 text-zinc-600">{step.description}</p>

                        {step.hasChromeUrl && (
                          <div className="mt-2 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-zinc-200 bg-white px-3 py-2">
                            <code
                              dir="ltr"
                              className="text-xs font-semibold text-zinc-900 select-all"
                            >
                              chrome://extensions
                            </code>
                            <button
                              type="button"
                              onClick={handleCopyChromeExtensions}
                              className="inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-amber-700 hover:text-amber-800"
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

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-zinc-100 pt-4">
                  <a
                    href={PANEL_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-700 hover:text-amber-800"
                  >
                    <span>ورود به پنل ابری مگالید</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>

                  <button
                    type="button"
                    onClick={resetAndClose}
                    className="cursor-pointer rounded-xl border border-zinc-200 bg-white px-4 py-2 text-xs font-semibold text-zinc-700 transition-colors hover:bg-zinc-50"
                  >
                    بستن راهنما
                  </button>
                </div>
              </div>
            ) : !submitted ? (
              <>
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-zinc-950 text-[#F0C85A]">
                  <Sparkles className="h-5 w-5" aria-hidden="true" />
                </div>

                <h3
                  id="megalead-modal-title"
                  className="mt-4 text-lg font-extrabold text-zinc-950"
                >
                  {`فعال‌سازی ${planName ?? 'اشتراک سازمانی مگالید'}`}
                </h3>
                <p className="mt-2 text-xs leading-6 text-zinc-600 sm:text-sm">
                  اطلاعات تماس خود را ثبت کنید تا دسترسی پلن تیمی و همگام‌سازی چندکاربره پنل ابری در کوتاه‌ترین زمان برای تیم شما فعال شود.
                </p>

                <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                  <div>
                    <label
                      htmlFor="modal-fullname"
                      className="block text-xs font-semibold text-zinc-700"
                    >
                      نام و نام خانوادگی یا نام مجموعه
                    </label>
                    <input
                      id="modal-fullname"
                      type="text"
                      value={fullName}
                      onChange={(event) => setFullName(event.target.value)}
                      placeholder="مثلاً سارا محمدی یا آژانس پارس"
                      className="mt-1.5 w-full rounded-xl border border-zinc-200 bg-white px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-amber-600 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="modal-contact"
                      className="block text-xs font-semibold text-zinc-700"
                    >
                      شماره موبایل یا ایمیل کاری
                    </label>
                    <input
                      id="modal-contact"
                      type="text"
                      value={contactValue}
                      onChange={(event) => setContactValue(event.target.value)}
                      placeholder="مثلاً ۰۹۱۲۳۴۵۶۷۸۹"
                      className="mt-1.5 w-full rounded-xl border border-zinc-200 bg-white px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-amber-600 focus:outline-none"
                    />
                  </div>

                  {errorMessage && (
                    <p className="text-xs font-medium text-rose-600">{errorMessage}</p>
                  )}

                  <div className="flex items-center gap-2.5 pt-2">
                    <button
                      type="submit"
                      className="flex-1 cursor-pointer rounded-xl bg-[#E5BC52] px-4 py-3 text-sm font-bold text-zinc-950 transition-colors hover:bg-[#D4A738]"
                    >
                      ثبت درخواست فعال‌سازی
                    </button>
                    <button
                      type="button"
                      onClick={resetAndClose}
                      className="cursor-pointer rounded-xl border border-zinc-200 bg-white px-4 py-3 text-sm font-medium text-zinc-700 hover:bg-zinc-50"
                    >
                      انصراف
                    </button>
                  </div>
                </form>
              </>
            ) : (
              <div className="py-4 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-amber-50 text-amber-700">
                  <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-lg font-extrabold text-zinc-950">
                  درخواست شما با موفقیت ثبت شد
                </h3>
                <p className="mt-2 text-sm leading-6 text-zinc-600">
                  اطلاعات فعال‌سازی اشتراک سازمانی انتخاب‌شده تا دقایقی دیگر برای شما ارسال می‌شود.
                </p>
                <button
                  type="button"
                  onClick={resetAndClose}
                  className="mt-6 w-full cursor-pointer rounded-xl bg-zinc-950 px-5 py-3 text-sm font-semibold text-[#F0C85A] transition-colors hover:bg-zinc-800"
                >
                  بازگشت به صفحه اصلی
                </button>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
