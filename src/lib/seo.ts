import type { Article, SiteSettings } from './types';
import { productGroupLabel, type Product } from './products';
import { GOOGLE_PROFILE, OPENING_HOURS } from './google';

const DEFAULT_SITE_URL =
  process.env.NODE_ENV === 'production' ? 'https://windows.nasuru.com' : 'http://localhost:3000';

/** Canonical origin (no trailing slash) used for canonicals, sitemap and structured data. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || DEFAULT_SITE_URL).replace(/\/+$/, '');

/** Branded share card (public/og-image.jpg, made in Canva) for pages without their own cover. */
export const DEFAULT_OG_IMAGE = {
  url: '/og-image.jpg',
  width: 1200,
  height: 675,
  alt: 'Nasuru Windows Technologies: aluminium windows, glass doors and curtain wall in Lagos, Nigeria',
};

/** Services offered, listed in the LocalBusiness schema and used for keyword coverage. */
export const SERVICES = [
  'Aluminium casement windows',
  'Aluminium sliding windows',
  'Projected (awning) windows',
  'Casement windows with burglary proof',
  'Mosquito nets for windows',
  'Aluminium and glass doors',
  'Frameless glass doors',
  'Curtain wall glazing',
  'Spider glass facades',
  'Shop fronts',
  'Office glass partitions',
  'Window glass replacement',
];

/** LocalBusiness schema (window and glazing contractor), the core of local SEO. */
export function localBusinessJsonLd(s: SiteSettings) {
  const lat = GOOGLE_PROFILE?.lat ?? s.lat;
  const lng = GOOGLE_PROFILE?.lng ?? s.lng;
  return {
    '@context': 'https://schema.org',
    '@type': 'HomeAndConstructionBusiness',
    name: s.business_name,
    description: s.default_meta_description,
    url: SITE_URL,
    ...(s.logo_url ? { logo: s.logo_url, image: s.logo_url } : {}),
    ...(s.phone ? { telephone: s.phone } : {}),
    ...(s.email ? { email: s.email } : {}),
    ...(s.address || s.city || s.state
      ? {
          address: {
            '@type': 'PostalAddress',
            ...(s.address ? { streetAddress: s.address } : {}),
            ...(s.city ? { addressLocality: s.city } : {}),
            ...(s.state ? { addressRegion: s.state } : {}),
            addressCountry: s.country || 'Nigeria',
          },
        }
      : {}),
    ...(lat != null && lng != null
      ? { geo: { '@type': 'GeoCoordinates', latitude: lat, longitude: lng } }
      : {}),
    ...(GOOGLE_PROFILE ? { hasMap: GOOGLE_PROFILE.mapsUrl } : {}),
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: OPENING_HOURS.days,
      opens: OPENING_HOURS.opens,
      closes: OPENING_HOURS.closes,
    },
    areaServed: [
      ...(s.city ? [{ '@type': 'City', name: s.city }] : []),
      { '@type': 'Country', name: s.country || 'Nigeria' },
    ],
    knowsAbout: [
      'Aluminium windows',
      'Aluminum windows',
      'Casement windows',
      'Sliding windows',
      'Projected windows',
      'Burglary-proof windows',
      'Glass doors',
      'Curtain wall',
      'Structural glazing',
      'Reflective and tinted glass',
      'Double glazing',
      'Office glass partitions',
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Windows, doors and glass',
      itemListElement: SERVICES.map((name) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name },
      })),
    },
    sameAs: [s.facebook_url, s.instagram_url, s.youtube_url, s.tiktok_url].filter(
      Boolean,
    ),
  };
}

/** WebSite schema, helps Google show the correct site name in results. */
export function websiteJsonLd(s: SiteSettings) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: s.business_name,
    url: SITE_URL,
    inLanguage: 'en',
  };
}

export function organizationJsonLd(s: SiteSettings) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: s.business_name,
    url: SITE_URL,
    ...(s.logo_url ? { logo: s.logo_url } : {}),
    sameAs: [s.facebook_url, s.instagram_url, s.youtube_url, s.tiktok_url].filter(
      Boolean,
    ),
  };
}

export function articleJsonLd(article: Article, s: SiteSettings) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: article.meta_title || article.title,
    description: article.meta_description || article.excerpt,
    ...(article.cover_image_url ? { image: article.cover_image_url } : {}),
    author: { '@type': 'Organization', name: article.author || s.business_name },
    publisher: {
      '@type': 'Organization',
      name: s.business_name,
      ...(s.logo_url ? { logo: { '@type': 'ImageObject', url: s.logo_url } } : {}),
    },
    datePublished: article.published_at || undefined,
    dateModified: article.updated_at || article.published_at || undefined,
    mainEntityOfPage: { '@type': 'WebPage', '@id': `${SITE_URL}/articles/${article.slug}` },
    keywords: (article.keywords || []).join(', '),
  };
}

export function productJsonLd(product: Product, businessName: string) {
  const galleryUrls = product.galleryImages?.map((image) => image.url) ?? [];
  const imageUrls = galleryUrls.length
    ? galleryUrls
    : product.imageUrl
      ? [product.imageUrl]
      : [];
  const additionalProperty = [
    { name: 'Size', value: product.size },
    ...(product.material ? [{ name: 'Frame / material', value: product.material }] : []),
    ...(product.thicknessMm != null ? [{ name: 'Glass thickness', value: `${product.thicknessMm} mm` }] : []),
    ...(product.origin ? [{ name: 'Origin', value: product.origin }] : []),
    ...(product.specifications ?? []),
  ].map(({ name, value }) => ({ '@type': 'PropertyValue', name, value }));

  // Catalogue prices are "from" guide prices (windows are made to size), so they are
  // published as an AggregateOffer with a lowPrice rather than a fixed Offer price.

  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description || `${product.name}, ${product.size}.`,
    ...(imageUrls.length ? { image: imageUrls } : {}),
    brand: { '@type': 'Brand', name: businessName },
    category: productGroupLabel(product),
    additionalProperty,
    ...(product.price !== null
      ? {
          offers: {
            '@type': 'AggregateOffer',
            priceCurrency: 'NGN',
            lowPrice: product.price,
            offerCount: 1,
            availability: 'https://schema.org/InStock',
            url: `${SITE_URL}/shop/${encodeURIComponent(product.id)}`,
            seller: { '@type': 'Organization', name: businessName, url: SITE_URL },
          },
        }
      : {}),
  };
}

export function faqJsonLd(items: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  };
}

export function breadcrumbJsonLd(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: `${SITE_URL}${it.url}`,
    })),
  };
}
