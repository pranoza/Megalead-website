import MegaleadLanding from '@/components/MegaleadLanding';
import { FAQ_ITEMS } from '@/data/megalead-data';
import { getSiteUrl } from '@/lib/seo';

export default function HomePage() {
  const siteUrl = getSiteUrl();

  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        name: 'مگالید',
        url: siteUrl,
        inLanguage: 'fa',
        description:
          'افزونه استخراج اطلاعات از گوگل مپ و پنل ابری مگالید برای ساخت بانک مشاغل و دریافت خروجی اکسل آماده تماس.',
      },
      {
        '@type': 'SoftwareApplication',
        name: 'مگالید',
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Google Chrome, Web',
        inLanguage: 'fa',
        url: siteUrl,
        description:
          'استخراج خودکار شماره تماس، ایمیل، وب‌سایت، شبکه‌های اجتماعی و صفحه تماس کسب‌وکارها از گوگل مپ با خروجی اکسل و امتیازدهی هوشمند.',
        offers: [
          {
            '@type': 'Offer',
            name: 'پلن رایگان (۳۰۰ ردیف خروجی اکسل)',
            price: '0',
            priceCurrency: 'IRR',
          },
          {
            '@type': 'Offer',
            name: 'پلن حرفه‌ای ماهانه',
            price: '4900000',
            priceCurrency: 'IRR',
          },
          {
            '@type': 'Offer',
            name: 'پلن تیمی و سازمانی ماهانه',
            price: '12900000',
            priceCurrency: 'IRR',
          },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: FAQ_ITEMS.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer,
          },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <MegaleadLanding />
    </>
  );
}
