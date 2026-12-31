import type { Metadata } from 'next';
import Link from 'next/link';
import { getSiteSettings } from '@/lib/api';
import WindowEstimator from '@/components/WindowEstimator';
import JsonLd from '@/components/JsonLd';
import { DEFAULT_OG_IMAGE, breadcrumbJsonLd, faqJsonLd } from '@/lib/seo';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'Window Cost Estimator — Casement, Sliding & Aluminium Windows',
  description:
    'Free window cost estimator for Nigeria: pick a window type, enter the size and quantity, and get an instant price estimate for casement, sliding, aluminium and security windows.',
  alternates: { canonical: '/estimator' },
  openGraph: {
    title: 'Window Cost Estimator — Price Your Windows in Nigeria',
    description: 'Estimate the cost of casement, sliding, aluminium and security windows by size and quantity.',
    url: '/estimator',
    images: [DEFAULT_OG_IMAGE],
  },
};

const faqs = [
  {
    q: 'How does the window estimator work?',
    a: 'Add a line for each window type you need. Pick the type (it fills in a guide rate per square metre), adjust the rate if you have a quote, then enter the width, height and how many you need. The estimator multiplies rate × area × quantity and totals every line instantly.',
  },
  {
    q: 'Are these window prices exact?',
    a: 'They are 2026 guide estimates for supply only with clear glass. Your final price depends on the glass type, frame finish, security features and installation. Send your estimate on WhatsApp for a firm, no-obligation quote.',
  },
  {
    q: 'Can I estimate different window types together?',
    a: 'Yes. Add a separate line for each type — for example casement windows for bedrooms and sliding windows for the kitchen — and the estimator totals them all.',
  },
  {
    q: 'Do you supply and install windows across Nigeria?',
    a: 'Yes. We supply nationwide and install across Nigeria. Send us your estimate with your measurements and we will confirm the price and installation timeline.',
  },
];

export default async function EstimatorPage() {
  const settings = await getSiteSettings();

  return (
    <div className="bg-brand-bg">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Home', url: '/' },
          { name: 'Estimator', url: '/estimator' },
        ])}
      />
      <JsonLd data={faqJsonLd(faqs)} />

      <section className="bg-brand-deep pb-14 pt-36 text-white">
        <div className="mx-auto max-w-content px-5">
          <span className="eyebrow">Free Tool</span>
          <h1 className="mt-4 max-w-3xl font-serif text-4xl font-semibold sm:text-5xl">
            Window Cost Estimator
          </h1>
          <p className="mt-4 max-w-2xl text-white/80">
            Estimate the cost of your windows in seconds. Choose the window type, enter the size and how many you
            need, and we will total the price — then send it to us for a firm quote.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-5 py-14">
        <WindowEstimator whatsapp={settings.whatsapp} />
      </section>

      <section className="bg-white py-16">
        <div className="prose-article mx-auto max-w-3xl px-5">
          <h2>How the estimate is worked out</h2>
          <p>
            Most windows in Nigeria are priced by area, so the estimator uses a guide <strong>rate per square
            metre</strong> for each window type. For every line it multiplies that rate by the window area
            (width × height) and by the number of windows, then adds up all the lines.
          </p>
          <ul>
            <li><strong>Pick the type</strong> — each type fills in a typical 2026 supply rate you can adjust.</li>
            <li><strong>Enter the size</strong> — in metres or feet; the estimator converts for you.</li>
            <li><strong>Set the quantity</strong> — how many of that window you need.</li>
          </ul>
          <p>
            The figure is a supply-only guide. For an exact price, read our{' '}
            <Link href="/articles/casement-window-prices-in-nigeria-2026">casement window price guide</Link>,{' '}
            <Link href="/articles/sliding-window-prices-in-nigeria-2026">sliding window prices</Link> and{' '}
            <Link href="/articles/aluminium-window-prices-in-nigeria-2026">aluminium window prices</Link>, or send
            your estimate for a quote that includes glass, finish, security and installation.
          </p>
        </div>
      </section>

      <section className="bg-brand-bg py-16">
        <div className="mx-auto max-w-3xl px-5">
          <h2 className="font-serif text-2xl font-semibold text-brand-ink sm:text-3xl">Window estimator FAQs</h2>
          <dl className="mt-8 space-y-6">
            {faqs.map((item) => (
              <div key={item.q} className="border-b border-brand-ink/8 pb-6">
                <dt className="font-semibold text-brand-ink">{item.q}</dt>
                <dd className="mt-2 text-brand-ink/80">{item.a}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-8 flex flex-wrap gap-3 text-sm">
            <Link href="/articles/cost-of-windows-for-a-3-bedroom-bungalow-in-nigeria" className="font-semibold text-brand-primary hover:underline">
              Cost to window a 3-bedroom bungalow →
            </Link>
            <Link href="/articles/types-of-windows-in-nigeria-a-complete-guide" className="font-semibold text-brand-primary hover:underline">
              Types of windows guide →
            </Link>
            <Link href="/shop" className="font-semibold text-brand-primary hover:underline">
              Browse windows →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
