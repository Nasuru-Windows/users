import type { SiteSettings } from '@/lib/types';
import { formatAddress } from '@/lib/format';
import { GOOGLE_PROFILE, OPENING_HOURS } from '@/lib/google';
import GoogleRating from '@/components/GoogleRating';

/**
 * Workshop/showroom address, hours, contact links and an embedded Google map: the local
 * signals (NAP + map) search engines look for on a business homepage. The map points at the
 * Google Business Profile when one is set, otherwise at the admin-set address (and
 * coordinates, if given). The iframe is lazy so it costs nothing until the visitor scrolls near it.
 */
export default function Showroom({ settings }: { settings: SiteSettings }) {
  const address = formatAddress(settings);
  // A street address is needed for a useful map and "visit us" block; city alone is not enough.
  if (!settings.address?.trim()) return null;

  const query = encodeURIComponent(GOOGLE_PROFILE?.mapsQuery || `${settings.business_name}, ${address}`);
  const lat = GOOGLE_PROFILE?.lat ?? settings.lat;
  const lng = GOOGLE_PROFILE?.lng ?? settings.lng;
  const ll = lat != null && lng != null ? `&ll=${lat},${lng}` : '';
  const directionsUrl =
    GOOGLE_PROFILE?.mapsUrl || `https://www.google.com/maps/search/?api=1&query=${query}`;
  const whatsapp = settings.whatsapp?.replace(/\D/g, '');
  const area = [settings.city, settings.state].filter((v, i, a) => v && a.indexOf(v) === i).join(', ');

  return (
    <section className="bg-white py-20">
      <div className="mx-auto grid max-w-content items-center gap-10 px-5 lg:grid-cols-2">
        <div>
          <span className="eyebrow">Visit Us</span>
          <h2 className="mt-3 font-serif text-3xl font-semibold text-brand-ink sm:text-4xl">
            Our Aluminium Workshop in {area || 'Lagos'}
          </h2>
          <GoogleRating className="mt-3" />
          <p className="mt-4 leading-relaxed text-brand-muted">
            Frame colours and glass tints look different in real daylight, so come and see them
            before you decide. Compare white, grey, black and wood-grain aluminium profiles, hold
            clear, tinted, reflective and frosted glass up to the light, and try casement, sliding
            and projected window handles and locks for yourself.
          </p>
          <p className="mt-4 leading-relaxed text-brand-muted">
            Bring your building plan or the sizes of your window and door openings and we will
            price the job on the spot. For new buildings and replacements we also come to site to
            measure, so every window is fabricated to fit and installed by our own team.
          </p>
          <dl className="mt-6 space-y-3 text-brand-ink">
            <div>
              <dt className="text-xs font-bold uppercase tracking-wider2 text-brand-muted">Address</dt>
              <dd className="mt-1">{address}</dd>
            </div>
            <div>
              <dt className="text-xs font-bold uppercase tracking-wider2 text-brand-muted">Opening hours</dt>
              <dd className="mt-1">{OPENING_HOURS.label}</dd>
            </div>
            {settings.phone && (
              <div>
                <dt className="text-xs font-bold uppercase tracking-wider2 text-brand-muted">Phone</dt>
                <dd className="mt-1">
                  <a href={`tel:${settings.phone}`} className="font-semibold text-brand-primary hover:underline">
                    Call us on {settings.phone}
                  </a>
                </dd>
              </div>
            )}
          </dl>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href={directionsUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
              Get directions on Google Maps
            </a>
            {whatsapp && (
              <a
                href={`https://wa.me/${whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost"
              >
                Send us your window sizes on WhatsApp
              </a>
            )}
          </div>
        </div>
        <div className="relative aspect-[4/3] w-full overflow-hidden border border-brand-ink/8 bg-brand-bg shadow-card">
          <iframe
            title={`Map showing ${settings.business_name} at ${address}`}
            src={`https://www.google.com/maps?q=${query}${ll}&z=16&output=embed`}
            className="absolute inset-0 h-full w-full"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}
