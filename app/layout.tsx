import type { Metadata } from 'next';
import { Vazirmatn } from 'next/font/google';
import { getSiteUrl } from '@/lib/seo';
import './globals.css';

const vazirmatn = Vazirmatn({
  subsets: ['arabic'],
  weight: ['400', '500', '600', '700', '800'],
  display: 'swap',
  variable: '--font-vazirmatn',
});

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'مگالید | استخراج اطلاعات از گوگل مپ و ساخت بانک مشاغل با خروجی اکسل',
  description:
    'افزونه استخراج شماره و اطلاعات از گوگل مپ با خروجی اکسل و پنل ابری مگالید؛ ساخت بانک اطلاعات مشاغل، یافتن ایمیل و صفحه تماس با ۳۰۰ ردیف رایگان برای شروع.',
  keywords: [
    'استخراج اطلاعات از گوگل مپ',
    'افزونه استخراج شماره از گوگل مپ',
    'خروجی اکسل از گوگل مپ',
    'بانک اطلاعات مشاغل',
    'تبدیل گوگل مپ به اکسل',
    'پیدا کردن مشتری برای طراحی سایت',
    'استخراج اطلاعات کسب و کارها',
    'مگالید',
  ],
  alternates: {
    canonical: '/',
  },
  icons: {
    icon: '/assets/icon-megalead.png',
    shortcut: '/assets/icon-megalead.png',
    apple: '/assets/icon-megalead.png',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-snippet': -1,
      'max-image-preview': 'large',
      'max-video-preview': -1,
    },
  },
  openGraph: {
    title: 'مگالید | استخراج اطلاعات از گوگل مپ و ساخت بانک مشاغل با خروجی اکسل',
    description:
      'افزونه کروم و پنل ابری مگالید برای استخراج خودکار شماره تماس، ایمیل، شبکه‌های اجتماعی و صفحه تماس کسب‌وکارها از گوگل مپ همراه با خروجی اکسل.',
    url: siteUrl,
    siteName: 'مگالید',
    type: 'website',
    locale: 'fa_IR',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'مگالید | استخراج اطلاعات از گوگل مپ و خروجی اکسل آماده تماس',
    description:
      'ساخت بانک اطلاعات مشاغل و تبدیل گوگل مپ به فهرست مشتریان آماده فروش با ۳۰۰ ردیف رایگان.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fa" dir="rtl" className={vazirmatn.className}>
      <body
        suppressHydrationWarning
        className="bg-white text-zinc-900 antialiased selection:bg-amber-100 selection:text-zinc-950"
      >
        {children}
      </body>
    </html>
  );
}
