'use client';

import { useState } from 'react';
import { ArrowLeft, Check, Copy, Download } from 'lucide-react';
import { useSiteModal } from './SiteShell';

interface ModalButtonProps {
  label: string;
  variant?: 'primary' | 'dark' | 'outline';
  className?: string;
  showDownloadIcon?: boolean;
  showArrowIcon?: boolean;
}

export function InstallModalButton({
  label,
  variant = 'primary',
  className = '',
  showDownloadIcon = true,
  showArrowIcon = false,
}: ModalButtonProps) {
  const { openInstallModal } = useSiteModal();

  const variantClasses =
    variant === 'primary'
      ? 'bg-[#18c4a0] text-slate-950 hover:bg-[#14ae8d] focus-visible:outline-[#0c7a63]'
      : variant === 'dark'
        ? 'bg-slate-950 text-[#18c4a0] hover:bg-slate-800 focus-visible:outline-[#0c7a63]'
        : 'border border-slate-300 bg-white text-slate-900 hover:bg-slate-50 focus-visible:outline-slate-950';

  return (
    <button
      type="button"
      onClick={openInstallModal}
      className={`inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-xl px-6 py-3.5 text-sm font-bold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 sm:text-base ${variantClasses} ${className}`}
    >
      {showDownloadIcon && <Download className="h-4 w-4" aria-hidden="true" />}
      <span>{label}</span>
      {showArrowIcon && <ArrowLeft className="h-4 w-4" aria-hidden="true" />}
    </button>
  );
}

interface UpgradeButtonProps {
  planName: string;
  label: string;
  variant?: 'primary' | 'outline';
  className?: string;
}

export function UpgradeModalButton({
  planName,
  label,
  variant = 'primary',
  className = '',
}: UpgradeButtonProps) {
  const { openUpgradeModal } = useSiteModal();

  const variantClasses =
    variant === 'primary'
      ? 'bg-[#18c4a0] text-slate-950 hover:bg-[#14ae8d] focus-visible:outline-[#0c7a63]'
      : 'border border-slate-300 bg-white text-slate-900 hover:bg-slate-50 focus-visible:outline-slate-950';

  return (
    <button
      type="button"
      onClick={() => openUpgradeModal(planName)}
      className={`inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-xl px-5 py-3 text-sm font-bold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 ${variantClasses} ${className}`}
    >
      <span>{label}</span>
    </button>
  );
}

export function CopyCodeBox({ value }: { value: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(value).catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5">
      <code dir="ltr" className="font-mono text-xs font-semibold text-slate-900 select-all sm:text-sm">
        {value}
      </code>
      <button
        type="button"
        onClick={handleCopy}
        className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-[#0c7a63] hover:text-[#095c4b]"
      >
        {copied ? (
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
  );
}
