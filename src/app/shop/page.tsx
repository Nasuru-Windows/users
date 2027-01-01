import type { Metadata } from 'next';
import { getProducts, getSiteSettings } from '@/lib/api';
import ShopCatalog from '@/components/ShopCatalog';
import JsonLd from '@/components/JsonLd';
import { DEFAULT_OG_IMAGE, breadcrumbJsonLd } from '@/lib/seo';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'Aluminium Windows, Glass Doors & Curtain Wall Prices',
  description:
    'Aluminium casement and sliding windows, projected windows, burglary-proof windows, glass doors, shop fronts and curtain wall with 2026 guide prices in Nigeria. Order on WhatsApp.',
  alternates: { canonical: '/shop' },
  openGraph: {
    title: 'Aluminium Windows, Glass Doors & Curtain Wall Prices',
    description:
      'Casement, sliding and projected windows, glass doors and glass facades with guide prices. Send your sizes to Nasuru Windows Technologies for a quote.',
    url: '/shop',
    images: [DEFAULT_OG_IMAGE],
  },
};

export default async function ShopPage() {
  const [settings, products] = await Promise.all([getSiteSettings(), getProducts()]);

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Home', url: '/' },
          { name: 'Shop', url: '/shop' },
        ])}
      />
      <ShopCatalog products={products} whatsapp={settings.whatsapp} />
    </>
  );
}
