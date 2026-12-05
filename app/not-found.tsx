import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function NotFound() {
  return (
    <section className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-2xl px-4 text-center sm:px-6 lg:px-8">
        <p className="tabular-nums text-5xl font-extrabold text-[#0c7a63]">۴۰۴</p>
        <h1 className="mt-4 text-2xl font-extrabold text-slate-950 sm:text-3xl">
          صفحه مورد نظر پیدا نشد
        </h1>
        <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base">
          نشانی که وارد کرده‌اید وجود ندارد یا جابه‌جا شده است. می‌توانید به صفحه اصلی یا بخش‌های
          اصلی مگالید برگردید.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-xl bg-[#18c4a0] px-5 py-3 text-sm font-bold text-slate-950 transition-colors hover:bg-[#14ae8d]"
          >
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
            <span>بازگشت به صفحه اصلی</span>
          </Link>
          <Link
            href="/chrome-extension"
            className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            افزونه کروم
          </Link>
          <Link
            href="/features"
            className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            امکانات
          </Link>
          <Link
            href="/pricing"
            className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            تعرفه‌ها
          </Link>
        </div>
      </div>
    </section>
  );
}
