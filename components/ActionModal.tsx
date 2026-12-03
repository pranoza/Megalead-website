'use client';

import { FormEvent, useState } from 'react';
import { CheckCircle2, Download, KeyRound, Sparkles, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import type { ModalIntent } from './Navbar';

interface ActionModalProps {
  isOpen: boolean;
  intent: ModalIntent;
  planName?: string;
  onClose: () => void;
}

export default function ActionModal({ isOpen, intent, planName, onClose }: ActionModalProps) {
  const [contactValue, setContactValue] = useState('');
  const [fullName, setFullName] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const resetAndClose = () => {
    setSubmitted(false);
    setErrorMessage('');
    setContactValue('');
    setFullName('');
    onClose();
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const cleaned = contactValue.trim();

    if (intent !== 'login' && fullName.trim().length < 2) {
      setErrorMessage('لطفاً نام یا عنوان کسب‌وکار خود را وارد کنید.');
      return;
    }

    if (cleaned.length < 5) {
      setErrorMessage('لطفاً شماره موبایل یا نشانی ایمیل معتبر وارد کنید.');
      return;
    }

    setErrorMessage('');
    setSubmitted(true);
  };

  const title =
    intent === 'install'
      ? 'نصب رایگان افزونه کروم مگالید'
      : intent === 'login'
        ? 'ورود به پنل ابری مگالید'
        : `فعال‌سازی ${planName ?? 'اشتراک مگالید'}`;

  const subtitle =
    intent === 'install'
      ? 'با ثبت نام و شماره موبایل یا ایمیل، لینک نصب مستقیم افزونه کروم همراه با ۳۰۰ ردیف خروجی اکسل رایگان برای شما فعال می‌شود.'
      : intent === 'login'
        ? 'شماره موبایل یا ایمیل حساب کاربری خود را وارد کنید تا کد ورود یک‌بارمصرف به پنل ابری مگالید برایتان ارسال شود.'
        : 'اطلاعات تماس خود را ثبت کنید تا دسترسی پلن انتخاب‌شده و همگام‌سازی پنل ابری در کوتاه‌ترین زمان فعال شود.';

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="megalead-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/60 p-4 backdrop-blur-xs"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-md rounded-2xl border border-zinc-200 bg-white p-6 shadow-xl sm:p-7"
          >
            <button
              type="button"
              onClick={resetAndClose}
              aria-label="بستن پنجره"
              className="absolute top-4 left-4 cursor-pointer rounded-lg p-1.5 text-zinc-400 transition-colors hover:bg-zinc-100 hover:text-zinc-700"
            >
              <X className="h-5 w-5" />
            </button>

            {!submitted ? (
              <>
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-zinc-950 text-[#F0C85A]">
                  {intent === 'install' ? (
                    <Download className="h-5 w-5" aria-hidden="true" />
                  ) : intent === 'login' ? (
                    <KeyRound className="h-5 w-5" aria-hidden="true" />
                  ) : (
                    <Sparkles className="h-5 w-5" aria-hidden="true" />
                  )}
                </div>

                <h3
                  id="megalead-modal-title"
                  className="mt-4 text-lg font-extrabold text-zinc-950"
                >
                  {title}
                </h3>
                <p className="mt-2 text-xs leading-6 text-zinc-600 sm:text-sm">{subtitle}</p>

                <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                  {intent !== 'login' && (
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
                  )}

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
                      {intent === 'install'
                        ? 'دریافت لینک نصب و ۳۰۰ ردیف رایگان'
                        : intent === 'login'
                          ? 'ارسال کد ورود به پنل'
                          : 'ثبت درخواست فعال‌سازی'}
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
                  {intent === 'install'
                    ? 'بسته راهنمای نصب افزونه مرورگر کروم و دسترسی ۳۰۰ ردیف خروجی اکسل رایگان برای نشانی ثبت‌شده ارسال گردید.'
                    : intent === 'login'
                      ? 'کد تایید ورود به پنل ابری مگالید برای شما ارسال شد.'
                      : 'اطلاعات فعال‌سازی اشتراک انتخاب‌شده تا دقایقی دیگر برای شما ارسال می‌شود.'}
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
