'use client';

import { useMemo, useState } from 'react';
import {
  Check,
  Copy,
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
  SIGNAL_LABELS,
  SampleLead,
  formatPersianDecimal,
  toPersianDigits,
} from '@/data/megalead-data';

type FilterKey = 'all' | 'public-email' | 'no-website' | 'low-rating';

const FILTER_OPTIONS: { key: FilterKey; label: string }[] = [
  { key: 'all', label: 'همه مشاغل نمونه' },
  { key: 'public-email', label: 'دارای ایمیل عمومی' },
  { key: 'no-website', label: 'بدون وب‌سایت' },
  { key: 'low-rating', label: 'امتیاز زیر ۴٫۲ یا نظر کم' },
];

export default function LivePreviewPanel() {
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
      if (activeFilter === 'public-email' && !lead.signals.includes('public-email')) return false;
      if (activeFilter === 'no-website' && !lead.signals.includes('no-website')) return false;
      if (activeFilter === 'low-rating' && !lead.signals.includes('low-rating')) return false;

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
      'دسته‌بندی صنفی',
      'شماره تلفن',
      'امتیاز نقشه',
      'تعداد نظرات',
      'وب‌سایت',
      'وضعیت صفحه و فرم تماس',
      'ایمیل عمومی',
      'شبکه‌های اجتماعی',
      'نشانه‌های نیاز',
      'امتیاز پرونده (۰ تا ۱۰۰)',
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
      lead.socials.length > 0 ? lead.socials.join(' | ') : 'ندارد',
      lead.signals.map((sig) => SIGNAL_LABELS[sig]).join(' | '),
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
    link.download = 'megalead-sample-export.csv';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    setExportNotice(
      `فایل اکسل نمونه با پشتیبانی کامل از حروف فارسی شامل ${toPersianDigits(filteredLeads.length)} ردیف دانلود شد.`,
    );
    setTimeout(() => setExportNotice(null), 4000);
  };

  return (
    <div
      id="live-preview"
      className="mt-10 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm sm:mt-12"
    >
      <div className="flex flex-col gap-4 border-b border-slate-200 bg-white px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <h2 className="text-base font-extrabold text-slate-950 sm:text-lg">
              پیش‌نمایش تعاملی پنل آنلاین مگالید
            </h2>
            <span className="text-slate-300" aria-hidden="true">
              ·
            </span>
            <span className="tabular-nums text-xs font-medium text-slate-500">
              {toPersianDigits(filteredLeads.length)} از {toPersianDigits(leads.length)} کسب‌وکار
              نمونه
            </span>
          </div>
          <p className="mt-1 text-xs text-slate-500">
            نشانه‌های نیاز را فیلتر کنید یا روی هر ردیف کلیک کنید تا امتیاز، اطلاعات سایت و مراحل
            پیگیری تماس را ببینید
          </p>
        </div>

        <button
          type="button"
          onClick={handleExportSample}
          className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-slate-950 px-4 py-2.5 text-xs font-semibold text-[#18c4a0] transition-colors duration-150 hover:bg-slate-800"
        >
          <FileSpreadsheet className="h-4 w-4" aria-hidden="true" />
          <span>دانلود فایل اکسل نمونه</span>
        </button>
      </div>

      <div className="flex flex-col gap-3 border-b border-slate-200 bg-slate-50/70 px-5 py-3.5 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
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
                    ? 'bg-slate-950 text-[#18c4a0]'
                    : 'border border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:text-slate-950'
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-72">
          <Search
            className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder="جستجو در نام، شهر یا صنف..."
            aria-label="جستجو در جدول پیش‌نمایش"
            className="w-full rounded-lg border border-slate-200 bg-white py-2 pr-9 pl-8 text-xs text-slate-900 placeholder:text-slate-400 focus:border-[#18c4a0] focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="پاک کردن جستجو"
              className="absolute top-1/2 left-2.5 -translate-y-1/2 cursor-pointer text-slate-400 hover:text-slate-700"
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
            className="flex items-center justify-between border-b border-[#18c4a0]/35 bg-[#18c4a0]/10 px-6 py-2.5 text-xs font-medium text-slate-900"
          >
            <span className="flex items-center gap-2">
              <Check className="h-4 w-4 text-[#0c7a63]" aria-hidden="true" />
              {exportNotice}
            </span>
            <button
              type="button"
              onClick={() => setExportNotice(null)}
              className="cursor-pointer font-semibold text-[#0c7a63] hover:text-slate-950"
            >
              بستن
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="overflow-x-auto">
        {filteredLeads.length === 0 ? (
          <div className="flex flex-col items-center justify-center px-6 py-14 text-center">
            <p className="text-sm font-semibold text-slate-800">
              هیچ کسب‌وکاری با فیلترهای انتخاب‌شده پیدا نشد
            </p>
            <p className="mt-1.5 text-xs text-slate-500">
              عبارت جستجو را تغییر دهید یا فیلترها را بازنشانی کنید.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveFilter('all');
                setSearchQuery('');
              }}
              className="mt-4 inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>بازنشانی فیلترها</span>
            </button>
          </div>
        ) : (
          <table className="w-full min-w-[940px] border-collapse text-right">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/40 text-xs font-semibold text-slate-500">
                <th className="py-3.5 pr-6 pl-3">نام کسب‌وکار و شهر</th>
                <th className="px-3 py-3.5">شماره تماس</th>
                <th className="px-3 py-3.5">امتیاز نقشه</th>
                <th className="px-3 py-3.5">وب‌سایت رسمی</th>
                <th className="px-3 py-3.5">صفحه و فرم تماس</th>
                <th className="px-3 py-3.5">ایمیل عمومی</th>
                <th className="px-3 py-3.5">امتیاز پرونده</th>
                <th className="py-3.5 pr-3 pl-6">وضعیت پیگیری</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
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
                    className={`cursor-pointer transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#0c7a63] ${
                      isSelected ? 'bg-[#18c4a0]/10' : 'hover:bg-slate-50/80'
                    }`}
                  >
                    <td className="py-3.5 pr-6 pl-3">
                      <div className="flex items-center gap-2 font-bold text-slate-900">
                        <span>
                          {lead.name} - {lead.city}
                        </span>
                        {isSelected && (
                          <span className="text-[11px] font-semibold text-[#0c7a63]">
                            (انتخاب‌شده)
                          </span>
                        )}
                      </div>
                      <div className="mt-0.5 text-[11px] text-slate-500">{lead.category}</div>
                    </td>
                    <td className="tabular-nums px-3 py-3.5 font-medium whitespace-nowrap text-slate-800">
                      {lead.phone}
                    </td>
                    <td className="tabular-nums px-3 py-3.5 whitespace-nowrap">
                      <span className="inline-flex items-center gap-1 font-semibold text-slate-900">
                        <Star
                          className="h-3.5 w-3.5 fill-amber-400 text-amber-400"
                          aria-hidden="true"
                        />
                        {formatPersianDecimal(lead.rating)}
                      </span>
                      <span className="mr-1.5 text-[11px] text-slate-500">
                        ({toPersianDigits(lead.reviewCount)})
                      </span>
                    </td>
                    <td className="px-3 py-3.5 whitespace-nowrap">
                      {lead.hasWebsite ? (
                        <span dir="ltr" className="font-en inline-block font-medium text-slate-800">
                          {lead.websiteLabel}
                        </span>
                      ) : (
                        <span className="font-medium text-[#0c7a63]">بدون وب‌سایت</span>
                      )}
                    </td>
                    <td className="px-3 py-3.5 whitespace-nowrap">
                      <span
                        className={`font-medium ${
                          lead.hasContactForm
                            ? 'text-[#0c7a63]'
                            : lead.hasContactPage
                              ? 'text-slate-700'
                              : 'text-slate-400'
                        }`}
                      >
                        {lead.hasContactForm
                          ? 'صفحه تماس + فرم تماس'
                          : lead.hasContactPage
                            ? 'دارای صفحه تماس'
                            : 'یافت نشد'}
                      </span>
                    </td>
                    <td className="px-3 py-3.5 whitespace-nowrap text-slate-700">
                      {lead.email ? (
                        <span dir="ltr" className="font-en inline-block">
                          {lead.email}
                        </span>
                      ) : (
                        <span className="text-slate-400">یافت نشد</span>
                      )}
                    </td>
                    <td className="tabular-nums px-3 py-3.5 whitespace-nowrap">
                      <span className="font-extrabold text-[#0c7a63]">
                        {toPersianDigits(lead.qualityScore)} از ۱۰۰
                      </span>
                    </td>
                    <td className="py-3.5 pr-3 pl-6 whitespace-nowrap font-semibold text-slate-800">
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
            aria-label="جزئیات کسب‌وکار انتخاب‌شده"
            className="border-t border-slate-200 bg-slate-50/70 px-5 py-6 sm:px-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="font-semibold text-[#0c7a63]">جزئیات پرونده کسب‌وکار</span>
                  <span className="text-slate-300" aria-hidden="true">
                    ·
                  </span>
                  <span className="text-slate-500">
                    {selectedLead.city} · {selectedLead.category}
                  </span>
                  <span className="text-slate-300" aria-hidden="true">
                    ·
                  </span>
                  <span className="text-slate-600">
                    نشانه‌های نیاز: {selectedLead.signals.map((s) => SIGNAL_LABELS[s]).join('، ')}
                  </span>
                </div>
                <h3 className="mt-1 text-base font-extrabold text-slate-950 sm:text-lg">
                  {selectedLead.name}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelectedLeadId('')}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
                <span>بستن جزئیات</span>
              </button>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-0 lg:divide-x lg:divide-x-reverse lg:divide-slate-200">
              <div className="space-y-3 text-xs lg:pl-6">
                <h4 className="text-xs font-bold text-slate-900">اطلاعات ثبت‌شده در گوگل مپ</h4>
                <div className="flex items-center justify-between gap-2">
                  <span className="flex items-center gap-1.5 text-slate-500">
                    <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                    تلفن تماس:
                  </span>
                  <div className="flex items-center gap-2.5 font-semibold text-slate-900">
                    <span className="tabular-nums">{selectedLead.phone}</span>
                    <button
                      type="button"
                      onClick={() => handleCopyPhone(selectedLead.id, selectedLead.phone)}
                      className="inline-flex cursor-pointer items-center gap-1 text-[11px] font-semibold text-[#0c7a63] hover:text-[#095c4b]"
                    >
                      {copiedPhoneId === selectedLead.id ? (
                        <>
                          <Check className="h-3 w-3" aria-hidden="true" />
                          <span>کپی شد</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" aria-hidden="true" />
                          <span>کپی</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <div className="flex items-start justify-between gap-3">
                  <span className="flex shrink-0 items-center gap-1.5 text-slate-500">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    آدرس:
                  </span>
                  <span className="text-left leading-5 text-slate-700">{selectedLead.address}</span>
                </div>

                <div className="flex items-center justify-between gap-2">
                  <span className="text-slate-500">امتیاز و نظرات نقشه:</span>
                  <span className="tabular-nums flex items-center gap-1 font-bold text-slate-900">
                    <Star
                      className="h-3.5 w-3.5 fill-amber-400 text-amber-400"
                      aria-hidden="true"
                    />
                    {formatPersianDecimal(selectedLead.rating)} از ۵
                    <span className="font-normal text-slate-500">
                      ({toPersianDigits(selectedLead.reviewCount)} نظر)
                    </span>
                  </span>
                </div>
              </div>

              <div className="space-y-3 text-xs lg:px-6">
                <h4 className="text-xs font-bold text-slate-900">
                  اطلاعات استخراج‌شده از وب‌سایت رسمی
                </h4>
                <div className="flex items-center justify-between gap-2">
                  <span className="flex items-center gap-1.5 text-slate-500">
                    <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                    وب‌سایت:
                  </span>
                  <span className="flex items-center gap-1 font-semibold text-slate-900">
                    <span
                      dir={selectedLead.hasWebsite ? 'ltr' : 'rtl'}
                      className={selectedLead.hasWebsite ? 'font-en' : ''}
                    >
                      {selectedLead.websiteLabel}
                    </span>
                    {selectedLead.hasWebsite && (
                      <ExternalLink className="h-3 w-3 text-slate-400" aria-hidden="true" />
                    )}
                  </span>
                </div>

                <div className="flex items-start justify-between gap-3">
                  <span className="flex shrink-0 items-center gap-1.5 text-slate-500">
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    ایمیل و صفحه تماس:
                  </span>
                  <div className="text-left">
                    <div
                      dir={selectedLead.email ? 'ltr' : 'rtl'}
                      className={`font-medium text-slate-900 ${selectedLead.email ? 'font-en' : ''}`}
                    >
                      {selectedLead.email ?? 'ایمیل عمومی یافت نشد'}
                    </div>
                    <div className="mt-0.5 text-[11px] text-slate-500">
                      {selectedLead.contactPageLabel}
                    </div>
                  </div>
                </div>

                <div className="flex items-start justify-between gap-3">
                  <span className="shrink-0 text-slate-500">شبکه‌های اجتماعی:</span>
                  <span className="text-left font-medium text-slate-800">
                    {selectedLead.socials.length > 0
                      ? selectedLead.socials.join(' · ')
                      : 'پروفایلی یافت نشد'}
                  </span>
                </div>
              </div>

              <div className="space-y-3 text-xs lg:pr-6">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold text-slate-900">
                    امتیاز پرونده ({selectedLead.scoreTier})
                  </h4>
                  <span className="tabular-nums text-sm font-extrabold text-[#0c7a63]">
                    {toPersianDigits(selectedLead.qualityScore)} از ۱۰۰
                  </span>
                </div>

                <p className="leading-5 text-slate-600">{selectedLead.scoreReason}</p>

                <div className="grid grid-cols-1 gap-2.5 pt-1 sm:grid-cols-2 lg:grid-cols-1">
                  <div>
                    <label
                      htmlFor="followup-status"
                      className="block text-[11px] font-semibold text-slate-700"
                    >
                      مرحله پیگیری مشتری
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
                      className="mt-1 w-full cursor-pointer rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-900 focus:border-[#18c4a0] focus:outline-none"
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
                      className="block text-[11px] font-semibold text-slate-700"
                    >
                      یادداشت تماس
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
                        className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 focus:border-[#18c4a0] focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => handleSaveNote(selectedLead.id)}
                        className="shrink-0 cursor-pointer rounded-lg bg-slate-950 px-3 py-2 text-xs font-semibold text-[#18c4a0] transition-colors hover:bg-slate-800"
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
    </div>
  );
}
