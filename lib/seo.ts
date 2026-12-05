import type { Metadata } from 'next';

export function getSiteUrl(): string {
  const candidates = [process.env.APP_URL, process.env.COOLIFY_URL];
  for (const raw of candidates) {
    if (raw && /^https?:\/\//.test(raw)) {
      return raw.replace(/\/+$/, '');
    }
  }
  return 'https://megalead.ir';
}

interface PageMetaOptions {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  noIndex?: boolean;
}

export function createPageMetadata({
  title,
  description,
  path,
  keywords,
  noIndex = false,
}: PageMetaOptions): Metadata {
  const siteUrl = getSiteUrl();
  const normalizedPath = path === '/' ? '/' : path.startsWith('/') ? path : `/${path}`;
  const fullUrl = normalizedPath === '/' ? siteUrl : `${siteUrl}${normalizedPath}`;

  return {
    title,
    description,
    keywords,
    alternates: {
      canonical: normalizedPath,
    },
    robots: noIndex
      ? {
          index: false,
          follow: false,
        }
      : {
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
      title,
      description,
      url: fullUrl,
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
      title,
      description,
      images: [`${siteUrl}/assets/icon-megalead.png`],
    },
  };
}

export interface BreadcrumbItem {
  name: string;
  href: string;
}

export function buildBreadcrumbJsonLd(items: BreadcrumbItem[]) {
  const siteUrl = getSiteUrl();
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.href === '/' ? siteUrl : `${siteUrl}${item.href}`,
    })),
  };
}
