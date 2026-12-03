'use client';

import { useMemo, useState } from 'react';
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  FileSpreadsheet,
  Globe,
  Mail,
  MapPin,
  Phone,
  RotateCcw,
  Search,
  Star,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  FOLLOW_UP_OPTIONS,
  FollowUpStatus,
  SAMPLE_LEADS,
  SampleLead,
  formatPersianDecimal,
  toPersianDigits,
} from '@/data/megalead-data';
import type { ModalIntent } from './Navbar';

type FilterKey = 'all' | 'contact-page' | 'no-website' | 'high-rating';

interface HeroAndPreviewProps {
  onOpenModal: (intent: ModalIntent, planName?: string) => void;
}

const FILTER_OPTIONS: { key: FilterKey; label: string }[] = [
  { key: 'all', label: 'همه کسب‌وکارها' },
  { key: 'contact-page', label: 'دارای صفحه تماس' },
  { key: 'no-website', label: 'بدون وب‌سایت' },
  { key: 'high-rating', label: 'امتیاز بالای چهار' },
];

export default function HeroAndPreview({ onOpenModal }: HeroAndPreviewProps) {
  const [leads, setLeads] = useState<SampleLead[]>(SAMPLE_LEADS);
  const [notesMap, setNotesMap] = useState<Record<string, string>>(() =>
    Object.fromEntries(SAMPLE_LEADS.map((lead) => [lead.id, lead.defaultNote])),
  );
  const [activeFilter, setActiveFilter] = useState<FilterKey>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLeadId, setSelectedLeadId] = useState<string>(SAMPLE_LEADS[0].id);
  const [copiedPhoneId, setCopiedPhoneId] = useState<string | null>(null);
  const [savedNoteId, setSavedNoteId] = useState<string | null>(null);
  const [exportNotice, setExportNotice] = useState<string | null>(null);

  const filteredLeads = useMemo(() => {
    const query = searchQuery.trim();
    return leads.filter((lead) => {
      if (activeFilter === 'contact-page' && !lead.hasContactPage) return false;
      if (activeFilter === 'no-website' && lead.hasWebsite) return false;
      if (activeFilter === 'high-rating' && lead.rating < 4.5) return false;

      if (!query) return true;
      return (
        lead.name.includes(query) ||
        lead.city.includes(query) ||
        lead.category.includes(query) ||
        lead.phone.includes(query)
      );
    });
  }, [leads, activeFilter, searchQuery]);

  const selectedLead = useMemo(
    () => leads.find((item) => item.id === selectedLeadId) ?? null,
    [leads, selectedLeadId],
  );

  const handleStatusChange = (leadId: string, status: FollowUpStatus) => {
    setLeads((prev) =>
      prev.map((item) => (item.id === leadId ? { ...item, followUpStatus: status } : item)),
    );
  };

  const handleCopyPhone = (leadId: string, phone: string) => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(phone).catch(() => {});
    }
    setCopiedPhoneId(leadId);
    setTimeout(() => {
      setCopiedPhoneId((current) => (current === leadId ? null : current));
    }, 1800);
  };

  const handleSaveNote = (leadId: string) => {
    setSavedNoteId(leadId);
    setTimeout(() => {
      setSavedNoteId((current) => (current === leadId ? null : current));
    }, 2000);
  };

  const handleExportSample = () => {
    const headers = [
      'نام کسب‌وکار',
      'شهر',
      'دسته‌بندی',
      'شماره تماس',
      'امتیاز نقشه',
      'تعداد نظرات',
      'وب‌سایت',
      'وضعیت صفحه و فرم تماس',
      'ایمیل',
      'امتیاز کیفیت مشتری',
      'وضعیت پیگیری',
    ];
    const rows = filteredLeads.map((lead) => [
      lead.name,
      lead.city,
      lead.category,
      lead.phone,
      formatPersianDecimal(lead.rating),
      toPersianDigits(lead.reviewCount),
      lead.websiteLabel,
      lead.contactPageLabel,
      lead.email ?? 'یافت نشد',
      `${toPersianDigits(lead.qualityScore)} از ۱۰۰`,
      lead.followUpStatus,
    ]);
    const csvContent =
      '\uFEFF' +
      [headers, ...rows]
        .map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(','))
        .join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'نمونه-خروجی-مگالید.csv';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    setExportNotice(
      `فایل نمونه شامل ${toPersianDigits(filteredLeads.length)} ردیف آماده ورود به اکسل دریافت شد.`,
    );
    setTimeout(() => setExportNotice(null), 4000);
  };

  return (
    <section className="relative overflow-hidden border-b border-zinc-200/80 bg-gradient-to-b from-zinc-50 via-white to-white pt-12 pb-16 sm:pt-16 sm:pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-4xl text-center"
        >
          <p className="text-sm font-semibold text-amber-700">
            از نقشه تا مشتری؛ بانک اطلاعاتی آماده تماس از گوگل مپ
          </p>

          <h1 className="text-balance mt-4 text-3xl leading-[1.35] font-extrabold tracking-tight text-zinc-950 sm:text-5xl sm:leading-[1.25]">
            استخراج اطلاعات از گوگل مپ و ساخت بانک مشاغل آماده فروش
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-zinc-600 sm:text-lg">
            افزونه استخراج شماره و اطلاعات از گوگل مپ همراه با پنل ابری مگالید، لیست کسب‌وکارهای هدف را با خروجی اکسل،
            ایمیل، شبکه‌های اجتماعی و صفحه تماس به‌صورت خودکار آماده گفتگو تحویل می‌دهد.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <button
              type="button"
              onClick={() => onOpenModal('install')}
              className="inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#E5BC52] px-6 py-3.5 text-sm font-bold text-zinc-950 transition-colors duration-150 hover:bg-[#D4A738] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600 sm:text-base"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>نصب رایگان افزونه کروم</span>
            </button>

            <a
              href="#live-preview"
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-zinc-300 bg-white px-6 py-3.5 text-sm font-semibold text-zinc-900 transition-colors duration-150 hover:border-zinc-400 hover:bg-zinc-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950 sm:text-base"
            >
              <span>مشاهده پیش‌نمایش پنل</span>
            </a>
          </div>

          <p className="mt-4 text-xs text-zinc-500">
            شروع با ۳۰۰ ردیف خروجی اکسل رایگان · بدون نیاز به کارت بانکی · پشتیبانی کامل از تمام شهرهای ایران
          </p>
        </motion.div>

        <motion.div
          id="live-preview"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm sm:mt-14"
        >
          <div className="flex flex-col gap-4 border-b border-zinc-200 bg-white px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <div>
              <div className="flex items-center gap-2.5">
                <h2 className="text-base font-extrabold text-zinc-950 sm:text-lg">
                  پیش‌نمایش زنده پنل ابری مگالید
                </h2>
                <span className="text-zinc-300" aria-hidden="true">
                  ·
                </span>
                <span className="tabular-nums text-xs font-medium text-zinc-500">
                  {toPersianDigits(filteredLeads.length)} از {toPersianDigits(leads.length)} کسب‌وکار
                </span>
              </div>
              <p className="mt-1 text-xs text-zinc-500">
                فیلترها را امتحان کنید یا روی هر ردیف کلیک کنید تا پرونده کامل کسب‌وکار در پایین جدول نمایش داده شود
              </p>
            </div>

            <button
              type="button"
              onClick={handleExportSample}
              className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-zinc-950 px-4 py-2.5 text-xs font-semibold text-[#F0C85A] transition-colors duration-150 hover:bg-zinc-800"
            >
              <FileSpreadsheet className="h-4 w-4" aria-hidden="true" />
              <span>دریافت فایل اکسل نمونه</span>
            </button>
          </div>

          <div className="flex flex-col gap-3 border-b border-zinc-200 bg-zinc-50/70 px-5 py-3.5 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap items-center gap-1.5">
              {FILTER_OPTIONS.map((filter) => {
                const isActive = activeFilter === filter.key;
                return (
                  <button
                    key={filter.key}
                    type="button"
                    onClick={() => setActiveFilter(filter.key)}
                    className={`cursor-pointer whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors duration-150 ${
                      isActive
                        ? 'bg-zinc-950 text-[#F0C85A]'
                        : 'border border-zinc-200 bg-white text-zinc-700 hover:border-zinc-300 hover:text-zinc-950'
                    }`}
                  >
                    {filter.label}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:w-72">
              <Search
                className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-zinc-400"
                aria-hidden="true"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="جستجو در نام، شهر یا صنف..."
                aria-label="جستجو در جدول پیش‌نمایش"
                className="w-full rounded-lg border border-zinc-200 bg-white py-2 pr-9 pl-8 text-xs text-zinc-900 placeholder:text-zinc-400 focus:border-amber-600 focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="پاک کردن جستجو"
                  className="absolute top-1/2 left-2.5 -translate-y-1/2 cursor-pointer text-zinc-400 hover:text-zinc-700"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>

          <AnimatePresence>
            {exportNotice && (
              <motion.div
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                className="flex items-center justify-between border-b border-amber-200 bg-amber-50 px-6 py-2.5 text-xs font-medium text-zinc-900"
              >
                <span className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-amber-700" aria-hidden="true" />
                  {exportNotice}
                </span>
                <button
                  type="button"
                  onClick={() => setExportNotice(null)}
                  className="cursor-pointer font-semibold text-amber-800 hover:text-zinc-950"
                >
                  بستن
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="overflow-x-auto">
            {filteredLeads.length === 0 ? (
              <div className="flex flex-col items-center justify-center px-6 py-14 text-center">
                <p className="text-sm font-semibold text-zinc-800">
                  هیچ کسب‌وکاری با فیلترهای انتخاب‌شده پیدا نشد
                </p>
                <p className="mt-1.5 text-xs text-zinc-500">
                  عبارت جستجو را تغییر دهید یا فیلترهای پیش‌فرض را بازنشانی کنید.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setActiveFilter('all');
                    setSearchQuery('');
                  }}
                  className="mt-4 inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-4 py-2 text-xs font-medium text-zinc-700 hover:bg-zinc-50"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>بازنشانی فیلترها</span>
                </button>
              </div>
            ) : (
              <table className="w-full min-w-[920px] border-collapse text-right">
                <thead>
                  <tr className="border-b border-zinc-200 bg-zinc-50/40 text-xs font-semibold text-zinc-500">
                    <th className="py-3.5 pr-6 pl-3">نام کسب‌وکار و شهر</th>
                    <th className="px-3 py-3.5">شماره تماس</th>
                    <th className="px-3 py-3.5">امتیاز نقشه</th>
                    <th className="px-3 py-3.5">وب‌سایت</th>
                    <th className="px-3 py-3.5">صفحه و فرم تماس</th>
                    <th className="px-3 py-3.5">ایمیل</th>
                    <th className="px-3 py-3.5">کیفیت مشتری</th>
                    <th className="py-3.5 pr-3 pl-6">وضعیت پیگیری</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100 text-xs">
                  {filteredLeads.map((lead) => {
                    const isSelected = lead.id === selectedLeadId;
                    return (
                      <tr
                        key={lead.id}
                        onClick={() => setSelectedLeadId(lead.id)}
                        tabIndex={0}
                        onKeyDown={(event) => {
                          if (event.key === 'Enter' || event.key === ' ') {
                            event.preventDefault();
                            setSelectedLeadId(lead.id);
                          }
                        }}
                        className={`cursor-pointer transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-amber-600 ${
                          isSelected ? 'bg-amber-50/70' : 'hover:bg-zinc-50/80'
                        }`}
                      >
                        <td className="py-3.5 pr-6 pl-3">
                          <div className="flex items-center gap-2 font-bold text-zinc-900">
                            <span>
                              {lead.name} - {lead.city}
                            </span>
                            {isSelected && (
                              <span className="text-[11px] font-semibold text-amber-700">
                                (انتخاب‌شده)
                              </span>
                            )}
                          </div>
                          <div className="mt-0.5 text-[11px] text-zinc-500">{lead.category}</div>
                        </td>
                        <td className="tabular-nums px-3 py-3.5 font-medium whitespace-nowrap text-zinc-800">
                          {lead.phone}
                        </td>
                        <td className="tabular-nums px-3 py-3.5 whitespace-nowrap">
                          <span className="inline-flex items-center gap-1 font-semibold text-zinc-900">
                            <Star
                              className="h-3.5 w-3.5 fill-amber-400 text-amber-400"
                              aria-hidden="true"
                            />
                            {formatPersianDecimal(lead.rating)}
                          </span>
                          <span className="mr-1.5 text-[11px] text-zinc-500">
                            ({toPersianDigits(lead.reviewCount)})
                          </span>
                        </td>
                        <td className="px-3 py-3.5 whitespace-nowrap">
                          {lead.hasWebsite ? (
                            <span dir="ltr" className="inline-block font-medium text-zinc-800">
                              {lead.websiteLabel}
                            </span>
                          ) : (
                            <span className="font-medium text-amber-700">بدون وب‌سایت</span>
                          )}
                        </td>
                        <td className="px-3 py-3.5 whitespace-nowrap">
                          <span
                            className={`font-medium ${
                              lead.hasContactForm
                                ? 'text-amber-700'
                                : lead.hasContactPage
                                  ? 'text-zinc-700'
                                  : 'text-zinc-400'
                            }`}
                          >
                            {lead.hasContactForm
                              ? 'دارای صفحه و فرم تماس'
                              : lead.hasContactPage
                                ? 'دارای صفحه تماس'
                                : 'یافت نشد'}
                          </span>
                        </td>
                        <td className="px-3 py-3.5 whitespace-nowrap text-zinc-700">
                          {lead.email ? (
                            <span dir="ltr" className="inline-block">
                              {lead.email}
                            </span>
                          ) : (
                            <span className="text-zinc-400">ثبت نشده</span>
                          )}
                        </td>
                        <td className="tabular-nums px-3 py-3.5 whitespace-nowrap">
                          <span className="font-extrabold text-amber-700">
                            {toPersianDigits(lead.qualityScore)} از ۱۰۰
                          </span>
                        </td>
                        <td className="py-3.5 pr-3 pl-6 whitespace-nowrap font-semibold text-zinc-800">
                          {lead.followUpStatus}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            )}
          </div>

          <AnimatePresence initial={false}>
            {selectedLead && (
              <motion.div
                key={selectedLead.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.16 }}
                aria-label="پرونده کامل کسب‌وکار انتخاب‌شده"
                className="border-t border-zinc-200 bg-zinc-50/70 px-5 py-6 sm:px-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200 pb-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-semibold text-amber-700">
                        پرونده کامل کسب‌وکار
                      </span>
                      <span className="text-zinc-300" aria-hidden="true">
                        ·
                      </span>
                      <span className="text-xs text-zinc-500">
                        {selectedLead.city} · {selectedLead.category}
                      </span>
                    </div>
                    <h3 className="mt-1 text-base font-extrabold text-zinc-950 sm:text-lg">
                      {selectedLead.name}
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedLeadId('')}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs font-medium text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-900"
                  >
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>بستن جزئیات</span>
                  </button>
                </div>

                <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-0 lg:divide-x lg:divide-x-reverse lg:divide-zinc-200">
                  <div className="space-y-3 text-xs lg:pl-6">
                    <h4 className="text-xs font-bold text-zinc-900">مشخصات و اطلاعات تماس</h4>
                    <div className="flex items-center justify-between gap-2">
                      <span className="flex items-center gap-1.5 text-zinc-500">
                        <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                        تلفن تماس:
                      </span>
                      <div className="flex items-center gap-2.5 font-semibold text-zinc-900">
                        <span className="tabular-nums">{selectedLead.phone}</span>
                        <button
                          type="button"
                          onClick={() => handleCopyPhone(selectedLead.id, selectedLead.phone)}
                          className="inline-flex cursor-pointer items-center gap-1 text-[11px] font-semibold text-amber-700 hover:text-amber-800"
                        >
                          {copiedPhoneId === selectedLead.id ? (
                            <>
                              <Check className="h-3 w-3" aria-hidden="true" />
                              <span>کپی شد</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3 w-3" aria-hidden="true" />
                              <span>کپی شماره</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>

                    <div className="flex items-start justify-between gap-3">
                      <span className="flex shrink-0 items-center gap-1.5 text-zinc-500">
                        <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                        آدرس:
                      </span>
                      <span className="text-left leading-5 text-zinc-700">
                        {selectedLead.address}
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-2">
                      <span className="text-zinc-500">بازخورد کاربران در نقشه:</span>
                      <span className="tabular-nums flex items-center gap-1 font-bold text-zinc-900">
                        <Star
                          className="h-3.5 w-3.5 fill-amber-400 text-amber-400"
                          aria-hidden="true"
                        />
                        {formatPersianDecimal(selectedLead.rating)} از ۵
                        <span className="font-normal text-zinc-500">
                          ({toPersianDigits(selectedLead.reviewCount)} نظر)
                        </span>
                      </span>
                    </div>
                  </div>

                  <div className="space-y-3 text-xs lg:px-6">
                    <h4 className="text-xs font-bold text-zinc-900">
                      حضور آنلاین و کاوش صفحه تماس
                    </h4>
                    <div className="flex items-center justify-between gap-2">
                      <span className="flex items-center gap-1.5 text-zinc-500">
                        <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                        نشانی وب‌سایت:
                      </span>
                      <span className="flex items-center gap-1 font-semibold text-zinc-900">
                        <span dir={selectedLead.hasWebsite ? 'ltr' : 'rtl'}>
                          {selectedLead.websiteLabel}
                        </span>
                        {selectedLead.hasWebsite && (
                          <ExternalLink className="h-3 w-3 text-zinc-400" aria-hidden="true" />
                        )}
                      </span>
                    </div>

                    <div className="flex items-start justify-between gap-3">
                      <span className="flex shrink-0 items-center gap-1.5 text-zinc-500">
                        <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                        ایمیل و فرم تماس:
                      </span>
                      <div className="text-left">
                        <div
                          dir={selectedLead.email ? 'ltr' : 'rtl'}
                          className="font-medium text-zinc-900"
                        >
                          {selectedLead.email ?? 'ایمیل عمومی یافت نشد'}
                        </div>
                        <div className="mt-0.5 text-[11px] text-zinc-500">
                          {selectedLead.contactPageLabel}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-start justify-between gap-3">
                      <span className="shrink-0 text-zinc-500">شبکه‌های اجتماعی:</span>
                      <span className="text-left font-medium text-zinc-800">
                        {selectedLead.socials.join(' · ')}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-3 text-xs lg:pr-6">
                    <div className="flex items-center justify-between">
                      <h4 className="text-xs font-bold text-zinc-900">امتیازدهی و وضعیت پیگیری</h4>
                      <span className="tabular-nums text-sm font-extrabold text-amber-700">
                        {toPersianDigits(selectedLead.qualityScore)} از ۱۰۰
                      </span>
                    </div>

                    <p className="leading-5 text-zinc-600">{selectedLead.scoreReason}</p>

                    <div className="grid grid-cols-1 gap-2.5 pt-1 sm:grid-cols-2 lg:grid-cols-1">
                      <div>
                        <label
                          htmlFor="followup-status"
                          className="block text-[11px] font-semibold text-zinc-700"
                        >
                          وضعیت پیگیری فروش
                        </label>
                        <select
                          id="followup-status"
                          value={selectedLead.followUpStatus}
                          onChange={(event) =>
                            handleStatusChange(
                              selectedLead.id,
                              event.target.value as FollowUpStatus,
                            )
                          }
                          className="mt-1 w-full cursor-pointer rounded-lg border border-zinc-200 bg-white px-3 py-2 text-xs font-medium text-zinc-900 focus:border-amber-600 focus:outline-none"
                        >
                          {FOLLOW_UP_OPTIONS.map((option) => (
                            <option key={option} value={option}>
                              {option}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="lead-note"
                          className="block text-[11px] font-semibold text-zinc-700"
                        >
                          یادداشت کارشناس
                        </label>
                        <div className="mt-1 flex gap-2">
                          <input
                            id="lead-note"
                            type="text"
                            value={notesMap[selectedLead.id] ?? ''}
                            onChange={(event) =>
                              setNotesMap((prev) => ({
                                ...prev,
                                [selectedLead.id]: event.target.value,
                              }))
                            }
                            className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-xs text-zinc-800 focus:border-amber-600 focus:outline-none"
                          />
                          <button
                            type="button"
                            onClick={() => handleSaveNote(selectedLead.id)}
                            className="shrink-0 cursor-pointer rounded-lg bg-zinc-950 px-3 py-2 text-xs font-semibold text-[#F0C85A] transition-colors hover:bg-zinc-800"
                          >
                            {savedNoteId === selectedLead.id ? 'ذخیره شد' : 'ذخیره'}
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
