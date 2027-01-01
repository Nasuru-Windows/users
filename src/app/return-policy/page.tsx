import type { Metadata } from 'next';
import { getSiteSettings } from '@/lib/api';
import JsonLd from '@/components/JsonLd';
import { DEFAULT_OG_IMAGE, breadcrumbJsonLd } from '@/lib/seo';
import { formatAddress } from '@/lib/format';

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const s = await getSiteSettings();
  const businessName = s.business_name || 'Nasuru Windows Technologies';

  return {
    title: 'Orders, Returns & Warranty Policy',
    description: `How ${businessName} handles window and door orders: measurement, made-to-measure fabrication, deposits, installation, defects, returns and warranty.`,
    alternates: { canonical: '/return-policy' },
    openGraph: {
      title: `Orders, Returns & Warranty Policy | ${businessName}`,
      description: `Clear guidelines on made-to-measure windows, doors and glass from ${businessName}.`,
      url: '/return-policy',
      images: [DEFAULT_OG_IMAGE],
    },
  };
}

export default async function ReturnPolicyPage() {
  const settings = await getSiteSettings();
  const businessName = settings.business_name || 'Nasuru Windows Technologies';
  const displayAddress = formatAddress(settings);
  const whatsappDigits = settings.whatsapp ? settings.whatsapp.replace(/\D/g, '') : '';

  return (
    <div className="bg-brand-bg">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Home', url: '/' },
          { name: 'Orders, Returns & Warranty', url: '/return-policy' },
        ])}
      />

      <section className="relative overflow-hidden bg-brand-deep pb-20 pt-36 text-center text-white">
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(90% 130% at 50% 0%, rgba(201,162,39,0.18) 0%, rgba(201,162,39,0) 55%)',
          }}
        />
        <div className="relative mx-auto max-w-2xl px-5">
          <span className="eyebrow justify-center">Our Policy</span>
          <h1 className="mt-4 font-serif text-4xl font-semibold sm:text-5xl">
            Orders, Returns &amp; Warranty
          </h1>
          <p className="mt-4 text-white/80">
            How {businessName} measures, makes, installs and stands behind your windows, doors and glass.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-5 py-16 sm:py-20">
        <div className="space-y-8">
          <div className="rounded-2xl border border-brand-ink/8 bg-white p-7 shadow-soft sm:p-9">
            <h2 className="font-serif text-2xl font-semibold text-brand-primary">
              1. Measurement &amp; Quotation
            </h2>
            <p className="mt-3 leading-relaxed text-brand-muted">
              Windows, doors and glass are made to measure. Your quotation lists each item with its
              size, aluminium profile, frame colour, glass type and any burglary proof, nets or
              accessories. Please check every line before you confirm.
            </p>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-brand-muted">
              <li>
                Where we measure your openings, we fabricate to our measurements. Where you supply the
                sizes, we fabricate to the sizes you give us.
              </li>
              <li>Openings should be finished (plastered and squared) before final measurement.</li>
              <li>Prices on the website are guide prices; your written quotation is the final price.</li>
            </ul>
          </div>

          <div className="rounded-2xl border border-brand-ink/8 bg-white p-7 shadow-soft sm:p-9">
            <h2 className="font-serif text-2xl font-semibold text-brand-primary">
              2. Confirming Your Order
            </h2>
            <p className="mt-3 leading-relaxed text-brand-muted">
              Fabrication starts once you confirm the quotation and pay the agreed deposit. The
              deposit, balance and timeline are stated on your quotation or invoice. Changes to sizes,
              colours or glass after fabrication has started may attract extra cost.
            </p>
          </div>

          <div className="rounded-2xl border border-brand-ink/8 bg-white p-7 shadow-soft sm:p-9">
            <h2 className="font-serif text-2xl font-semibold text-brand-primary">
              3. Made-to-Measure Items &amp; Returns
            </h2>
            <p className="mt-3 leading-relaxed text-brand-muted">
              Because every window, door, partition and glass panel is cut to a specific opening, the
              following cannot be returned or refunded unless they are defective:
            </p>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-brand-muted">
              <li>Windows, doors, shop fronts, partitions and curtain wall made to your sizes or drawings.</li>
              <li>Glass cut to size, including tinted, reflective, tempered, laminated and double-glazed units.</li>
              <li>Items that have been installed, altered or fitted by someone else.</li>
            </ul>
            <p className="mt-3 leading-relaxed text-brand-muted">
              Standard, uncut stock items (for example accessories and hardware) may be returned
              unused, in their original packaging, with your receipt, within the period stated on your
              invoice.
            </p>
          </div>

          <div className="rounded-2xl border border-brand-ink/8 bg-white p-7 shadow-soft sm:p-9">
            <h2 className="font-serif text-2xl font-semibold text-brand-primary">
              4. Delivery, Installation &amp; Defects
            </h2>
            <p className="mt-3 leading-relaxed text-brand-muted">
              Please inspect your windows, doors and glass at delivery and when installation is
              complete. If anything arrives damaged, defective or different from your quotation:
            </p>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-brand-muted">
              <li>
                Tell us within <strong className="font-semibold text-brand-ink">48 hours</strong>, with clear photos or a short video and your
                invoice or quotation number.
              </li>
              <li>
                Once verified, we will repair, re-fabricate or replace the affected item at no extra
                cost to you.
              </li>
              <li>
                Glass breakage caused after handover (impact, building work or accidents) is not a
                defect, but we can replace the glass at the current price.
              </li>
            </ul>
          </div>

          <div className="rounded-2xl border border-brand-ink/8 bg-white p-7 shadow-soft sm:p-9">
            <h2 className="font-serif text-2xl font-semibold text-brand-primary">
              5. Warranty
            </h2>
            <p className="mt-3 leading-relaxed text-brand-muted">
              We stand behind our fabrication and installation. The warranty period for your job is
              stated on your invoice. It covers faults in workmanship, such as sashes that do not
              close properly, failed seals or loose fittings, under normal use. It does not cover damage
              from impact, structural movement in the building, alterations by others, or lack of
              basic cleaning and maintenance.
            </p>
          </div>

          <div className="rounded-2xl border border-brand-ink/8 bg-white p-7 shadow-soft sm:p-9">
            <h2 className="font-serif text-2xl font-semibold text-brand-primary">
              6. Refunds
            </h2>
            <p className="mt-3 leading-relaxed text-brand-muted">
              Where a refund is agreed, it is paid to your original payment method within 
              <strong className="font-semibold text-brand-ink">5 to 7 business days</strong> of approval. Deposits already used for
              fabrication of made-to-measure items are not refundable if the order is cancelled.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-content px-5">
          <div className="mb-10 text-center">
            <span className="eyebrow justify-center">Need Help?</span>
            <h2 className="mt-3 font-serif text-3xl font-semibold text-brand-ink sm:text-4xl">
              Contact {businessName}
            </h2>
          </div>
          <div className="grid gap-6 text-center sm:grid-cols-3">
            {settings.phone && (
              <div className="rounded-2xl border border-brand-ink/8 bg-brand-bg p-8 transition-shadow hover:shadow-card">
                <h3 className="font-serif text-lg font-semibold text-brand-primary">Call Us</h3>
                <a
                  href={`tel:${settings.phone}`}
                  className="mt-2 block text-brand-muted hover:text-brand-ink"
                >
                  {settings.phone}
                </a>
              </div>
            )}
            {settings.email && (
              <div className="rounded-2xl border border-brand-ink/8 bg-brand-bg p-8 transition-shadow hover:shadow-card">
                <h3 className="font-serif text-lg font-semibold text-brand-primary">Email</h3>
                <a
                  href={`mailto:${settings.email}`}
                  className="mt-2 block text-brand-muted hover:text-brand-ink"
                >
                  {settings.email}
                </a>
              </div>
            )}
            {whatsappDigits ? (
              <div className="rounded-2xl border border-brand-ink/8 bg-brand-bg p-8 transition-shadow hover:shadow-card">
                <h3 className="font-serif text-lg font-semibold text-brand-primary">WhatsApp</h3>
                <a
                  href={`https://wa.me/${whatsappDigits}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 block text-brand-muted hover:text-brand-ink"
                >
                  Message Support
                </a>
              </div>
            ) : (
              displayAddress && (
                <div className="rounded-2xl border border-brand-ink/8 bg-brand-bg p-8 transition-shadow hover:shadow-card">
                  <h3 className="font-serif text-lg font-semibold text-brand-primary">Visit Us</h3>
                  <p className="mt-2 text-brand-muted">{displayAddress}</p>
                </div>
              )
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
