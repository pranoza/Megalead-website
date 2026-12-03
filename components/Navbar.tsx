'use client';

import Image from 'next/image';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { PANEL_URL } from '@/data/megalead-data';

export type ModalIntent = 'install' | 'login' | 'plan';

interface NavbarProps {
  onOpenInstallModal: () => void;
}

const NAV_LINKS = [
  { href: '#features', label: 'امکانات' },
  { href: '#how-it-works', label: 'نحوه کار' },
  { href: '#pricing', label: 'تعرفه‌ها' },
  { href: '#faq', label: 'سوالات متداول' },
];

export default function Navbar({ onOpenInstallModal }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-200/80 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6 lg:px-8">
        <a
          href="#"
          className="flex shrink-0 items-center gap-2.5 whitespace-nowrap text-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-600"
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
          <span className="text-xl font-extrabold tracking-tight text-zinc-950">مگالید</span>
        </a>

        <nav
          aria-label="منوی اصلی"
          className="hidden items-center gap-7 text-sm font-medium text-zinc-600 md:flex"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="shrink-0 whitespace-nowrap py-1 transition-colors duration-150 hover:text-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-600"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden shrink-0 items-center gap-3 md:flex">
          <a
            href={PANEL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 whitespace-nowrap rounded-lg border border-zinc-200 bg-white px-4 py-2 text-sm font-medium text-zinc-700 transition-colors duration-150 hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
          >
            ورود به پنل
          </a>
          <button
            type="button"
            onClick={onOpenInstallModal}
            className="shrink-0 cursor-pointer whitespace-nowrap rounded-lg bg-zinc-950 px-5 py-2 text-sm font-semibold text-[#F0C85A] transition-colors duration-150 hover:bg-zinc-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
          >
            شروع رایگان
          </button>
        </div>

        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-label={mobileMenuOpen ? 'بستن منو' : 'باز کردن منو'}
          className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-zinc-200 text-zinc-700 transition-colors hover:bg-zinc-50 md:hidden"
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
            className="border-t border-zinc-200 bg-white px-4 py-4 md:hidden"
          >
            <nav aria-label="منوی موبایل" className="flex flex-col gap-1">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-sm font-medium text-zinc-700 hover:bg-zinc-50 hover:text-zinc-950"
                >
                  {item.label}
                </a>
              ))}
            </nav>
            <div className="mt-4 flex flex-col gap-2.5 border-t border-zinc-100 pt-4">
              <a
                href={PANEL_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full rounded-lg border border-zinc-200 bg-white px-4 py-2.5 text-center text-sm font-medium text-zinc-700 hover:bg-zinc-50"
              >
                ورود به پنل
              </a>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenInstallModal();
                }}
                className="w-full cursor-pointer rounded-lg bg-zinc-950 px-4 py-2.5 text-center text-sm font-semibold text-[#F0C85A] hover:bg-zinc-800"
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
