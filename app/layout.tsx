import type { Metadata } from 'next';
import { JetBrains_Mono, Plus_Jakarta_Sans, Vazirmatn } from 'next/font/google';
import SiteShell from '@/components/SiteShell';
import { getSiteUrl } from '@/lib/seo';
import './globals.css';

const vazirmatn = Vazirmatn({
  subsets: ['arabic'],
  weight: ['400', '500', '600', '700', '800'],
  display: 'swap',
  variable: '--font-vazirmatn',
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  display: 'swap',
  variable: '--font-jakarta',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  display: 'swap',
  variable: '--font-jetbrains-mono',
});

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'مگالید | استخراج شماره و اطلاعات مشاغل از گوگل مپ',
  description:
    'افزونه کروم و پنل ابری مگالید برای جمع‌آوری شماره تماس، ایمیل و اطلاعات کسب‌وکارها از گوگل مپ و دریافت فایل اکسل مرتب و آماده تماس.',
  icons: {
    icon: '/assets/icon-megalead.png?v=2',
    shortcut: '/assets/icon-megalead.png?v=2',
    apple: '/assets/icon-megalead.png?v=2',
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
    title: 'مگالید | استخراج شماره و اطلاعات مشاغل از گوگل مپ',
    description:
      'افزونه کروم و پنل ابری مگالید برای جمع‌آوری شماره تماس، ایمیل و اطلاعات کسب‌وکارها از گوگل مپ و دریافت فایل اکسل مرتب و آماده تماس.',
    url: siteUrl,
    siteName: 'مگالید',
    type: 'website',
    locale: 'fa_IR',
    images: [
      {
        url: `${siteUrl}/assets/icon-megalead.png`,
        width: 500,
        height: 500,
        alt: 'لوگوی مگالید',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'مگالید | استخراج شماره و اطلاعات مشاغل از گوگل مپ',
    description:
      'جمع‌آوری اطلاعات مشاغل و شماره تماس از گوگل مپ، بررسی سایت رسمی و دریافت خروجی اکسل فارسی در پنل مگالید.',
    images: [`${siteUrl}/assets/icon-megalead.png`],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="fa"
      dir="rtl"
      className={`${vazirmatn.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable} ${vazirmatn.className}`}
    >
      <body
        suppressHydrationWarning
        className="bg-white text-slate-900 antialiased selection:bg-[#18c4a0]/20 selection:text-slate-950"
      >
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
