'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { PANEL_URL } from '@/data/megalead-data';
import { useSiteModal } from './SiteShell';

const NAV_LINKS = [
  { href: '/features', label: 'امکانات' },
  { href: '/chrome-extension', label: 'افزونه کروم' },
  { href: '/use-cases', label: 'کاربردها' },
  { href: '/pricing', label: 'تعرفه‌ها' },
  { href: '/guide', label: 'راهنما' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { openInstallModal } = useSiteModal();

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2.5 whitespace-nowrap text-slate-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0c7a63]"
        >
          <Image
            src="/assets/icon-megalead.png"
            alt="لوگوی مگالید"
            width={36}
            height={36}
            priority
            referrerPolicy="no-referrer"
            className="h-9 w-9 rounded-lg object-cover"
          />
          <span className="text-xl font-extrabold tracking-tight text-slate-950">مگالید</span>
        </Link>

        <nav
          aria-label="منوی اصلی"
          className="hidden items-center gap-7 text-sm font-medium text-slate-600 md:flex"
        >
          {NAV_LINKS.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`shrink-0 whitespace-nowrap py-1 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0c7a63] ${
                  isActive ? 'font-bold text-[#0c7a63]' : 'hover:text-[#0c7a63]'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden shrink-0 items-center gap-3 md:flex">
          <a
            href={PANEL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 whitespace-nowrap rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors duration-150 hover:border-slate-300 hover:bg-slate-50 hover:text-slate-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0c7a63]"
          >
            ورود به پنل
          </a>
          <button
            type="button"
            onClick={openInstallModal}
            className="shrink-0 cursor-pointer whitespace-nowrap rounded-lg bg-slate-950 px-5 py-2 text-sm font-semibold text-[#18c4a0] transition-colors duration-150 hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0c7a63]"
          >
            شروع رایگان
          </button>
        </div>

        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-label={mobileMenuOpen ? 'بستن منو' : 'باز کردن منو'}
          className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-slate-200 text-slate-700 transition-colors hover:bg-slate-50 md:hidden"
        >
          {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="border-t border-slate-200 bg-white px-4 py-4 md:hidden"
          >
            <nav aria-label="منوی موبایل" className="flex flex-col gap-1">
              {NAV_LINKS.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`rounded-lg px-3 py-2.5 text-sm font-medium ${
                      isActive
                        ? 'bg-[#18c4a0]/10 font-bold text-[#0c7a63]'
                        : 'text-slate-700 hover:bg-slate-50 hover:text-[#0c7a63]'
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
            <div className="mt-4 flex flex-col gap-2.5 border-t border-slate-100 pt-4">
              <a
                href={PANEL_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-center text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                ورود به پنل
              </a>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  openInstallModal();
                }}
                className="w-full cursor-pointer rounded-lg bg-slate-950 px-4 py-2.5 text-center text-sm font-semibold text-[#18c4a0] hover:bg-slate-800"
              >
                شروع رایگان
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
