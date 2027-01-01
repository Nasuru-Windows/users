import Link from 'next/link';
import Image from 'next/image';
import {
  ShieldCheck,
  Ruler,
  Factory,
  Wrench,
  ArrowRight,
  CloudRain,
  House,
  Building2,
  Store,
  Church,
  School,
  Hotel,
} from 'lucide-react';
import { getAbout, getArticles, getCarousel, getHero, getSiteSettings } from '@/lib/api';
import Hero from '@/components/Hero';
import Carousel from '@/components/Carousel';
import ArticleCard from '@/components/ArticleCard';
import Reveal from '@/components/Reveal';
import Faq from '@/components/Faq';
import Showroom from '@/components/Showroom';
import GoogleReviews from '@/components/GoogleReviews';
import Team from '@/components/Team';
import JsonLd from '@/components/JsonLd';
import { faqJsonLd } from '@/lib/seo';
import { FAQS } from '@/lib/faq';

export const revalidate = 60;

const STATS = [
  { value: '15+', label: 'Window, door & glass systems' },
  { value: 'Free', label: 'Site measurement in Lagos' },
  { value: '100%', label: 'Made to measure' },
  { value: 'Free', label: 'Quotes' },
];

const FEATURES = [
  {
    icon: CloudRain,
    title: 'Built for the Nigerian Climate',
    text: 'Quality aluminium profiles, rubber gaskets and sealed joints that keep out harmattan dust and heavy rain, and never rust, warp or attract termites.',
  },
  {
    icon: ShieldCheck,
    title: 'Security Built In',
    text: 'Casement windows with burglary proof, stainless security mesh and laminated glass that protect your home without blocking the view.',
  },
  {
    icon: Ruler,
    title: 'Measured and Made to Fit',
    text: 'We measure every opening on site and fabricate to size, so windows and doors fit square, open smoothly and seal properly.',
  },
];

const CATEGORIES = [
  {
    title: 'Aluminium Casement Windows',
    text: 'Hinged casement windows that seal tightly, with optional burglary proof and mosquito nets built into the frame.',
  },
  {
    title: 'Aluminium Sliding Windows',
    text: '2-track and 3-track sliding windows with net tracks for kitchens, corridors, shops and offices.',
  },
  {
    title: 'Projected & Fixed Windows',
    text: 'Top-hung projected (awning) windows and fixed picture windows for bathrooms, stairwells and tall walls.',
  },
  {
    title: 'Aluminium & Glass Doors',
    text: 'Swing doors, sliding patio doors, frameless glass doors and automatic sensor doors for homes and businesses.',
  },
  {
    title: 'Curtain Wall & Glass Facades',
    text: 'Curtain wall glazing, spider glass and structural glazing for offices, plazas, hotels and churches.',
  },
  {
    title: 'Shop Fronts & Office Partitions',
    text: 'Aluminium and frameless glass shop fronts, plus framed and frameless office glass partitions.',
  },
];

const SECTORS = [
  { icon: House, title: 'Homes & Estates', text: 'Bungalows, duplexes, flats and estate projects.' },
  { icon: Building2, title: 'Offices & Plazas', text: 'Curtain walls, partitions and entrance doors.' },
  { icon: Store, title: 'Shops & Showrooms', text: 'Shop fronts, display glass and glass doors.' },
  { icon: Church, title: 'Churches & Mosques', text: 'Tall windows and glass for worship centres and halls.' },
  { icon: School, title: 'Schools & Hospitals', text: 'Durable, easy-to-clean windows for busy buildings.' },
  { icon: Hotel, title: 'Hotels & Restaurants', text: 'Glass facades, sliding doors and balconies.' },
];

const STEPS = [
  { icon: Ruler, title: 'Free Measurement', text: 'Send your window sizes or plan, or we visit your site to measure every opening.' },
  { icon: ShieldCheck, title: 'Choose Your Windows', text: 'Pick the window type, frame colour, glass, burglary proof and nets. We give you an itemised quote.' },
  { icon: Factory, title: 'Fabrication', text: 'Your windows and doors are cut and assembled to size in our aluminium workshop.' },
  { icon: Wrench, title: 'Installation', text: 'Our team fixes, levels and seals everything, then leaves your site clean.' },
];

// Keyword anchors for the window price guides. Labels deliberately differ from the article
// titles shown in the "Latest Articles" cards so no anchor text repeats on the page.
const PRICE_GUIDES = [
  { label: 'casement window prices', slug: 'casement-window-prices-in-nigeria-2026' },
  { label: 'sliding window prices', slug: 'sliding-window-prices-in-nigeria-2026' },
  { label: 'aluminium window prices', slug: 'aluminium-window-prices-in-nigeria-2026' },
  { label: 'burglary-proof window costs', slug: 'security-and-burglary-proof-window-prices-in-nigeria' },
  { label: 'window glass prices', slug: 'window-glass-types-and-prices-in-nigeria' },
  { label: 'the cost of windows for a 3-bedroom bungalow', slug: 'cost-of-windows-for-a-3-bedroom-bungalow-in-nigeria' },
];

export default async function HomePage() {
  const [hero, settings, carousel, latest, featured, about] = await Promise.all([
    getHero(),
    getSiteSettings(),
    getCarousel(),
    getArticles(1, 7),
    getArticles(1, 1, true),
    getAbout(),
  ]);

  const featuredArticle = featured.items[0] ?? null;
  // Show the 6 newest, but never repeat the featured guide in the grid below.
  const latestArticles = latest.items
    .filter((a) => a.id !== featuredArticle?.id)
    .slice(0, 6);

  return (
    <>
      <JsonLd data={faqJsonLd(FAQS)} />
      <Hero hero={hero} settings={settings} />

      {/* Stats band */}
      <section className="bg-brand-ink">
        <div className="mx-auto grid max-w-content grid-cols-2 gap-y-8 px-5 py-10 md:grid-cols-4">
          {STATS.map((s, i) => (
            <div key={s.label} className={`text-center ${i ? 'md:border-l md:border-white/10' : ''}`}>
              <div className="font-serif text-3xl font-semibold text-brand-gold sm:text-4xl">{s.value}</div>
              <div className="mt-1 text-sm text-white/70">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured guide */}
      {featuredArticle && (
        <section className="bg-white py-20">
          <div className="mx-auto max-w-content px-5">
            <span className="eyebrow">Featured Guide</span>
            <article className="group relative mt-6 grid overflow-hidden rounded-2xl border border-brand-ink/8 bg-brand-bg shadow-soft transition-all duration-300 hover:shadow-card md:grid-cols-2">
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-brand-primary/8 md:aspect-auto md:min-h-[340px]">
                {featuredArticle.cover_image_url && (
                  <Image
                    src={featuredArticle.cover_image_url}
                    alt={featuredArticle.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                )}
              </div>
              <div className="flex flex-col justify-center gap-4 p-8 sm:p-10">
                <div className="flex items-center gap-2 text-xs font-medium text-brand-muted">
                  <span>{featuredArticle.reading_minutes} min read</span>
                </div>
                <h2 className="font-serif text-2xl font-semibold leading-snug text-brand-ink transition-colors group-hover:text-brand-primary sm:text-3xl">
                  <Link href={`/articles/${featuredArticle.slug}`} className="after:absolute after:inset-0 after:z-10">
                    {featuredArticle.title}
                  </Link>
                </h2>
                {featuredArticle.excerpt && (
                  <p className="line-clamp-4 leading-relaxed text-brand-muted">{featuredArticle.excerpt}</p>
                )}
                <span aria-hidden="true" className="mt-1 inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-brand-primary">
                  Read the guide
                  <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </div>
              <div className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-brand-gold transition-transform duration-300 group-hover:scale-x-100" />
            </article>
          </div>
        </section>
      )}

      {/* Latest articles */}
      {latestArticles.length > 0 && (
        <section className="bg-brand-bg py-20">
          <div className="mx-auto max-w-content px-5">
            <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="eyebrow">From the Blog</span>
                <h2 className="mt-3 font-serif text-3xl font-semibold text-brand-ink sm:text-4xl">
                  Latest Articles
                </h2>
                <p className="mt-2 text-brand-muted">Window price guides, buying advice and maintenance tips.</p>
              </div>
              <Link href="/articles" className="btn-ghost">
                View all articles
              </Link>
            </div>
            <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {latestArticles.map((a, i) => (
                <Reveal key={a.id} delay={(i % 3) * 90}>
                  <ArticleCard article={a} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Product categories */}
      <section className="bg-brand-bg py-20">
        <div className="mx-auto max-w-content px-5">
          <Reveal className="mb-12 text-center">
            <span className="eyebrow justify-center">What We Make &amp; Install</span>
            <h2 className="mt-3 font-serif text-3xl font-semibold text-brand-ink sm:text-4xl">
              Aluminium Windows, Doors &amp; Glass Systems
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-brand-muted">
              Supplied and installed in clear, tinted, reflective, frosted and double-glazed glass, with
              white, grey, black, bronze or wood-grain aluminium frames.
            </p>
          </Reveal>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {CATEGORIES.map((c, i) => (
              <Reveal key={c.title} delay={(i % 3) * 90}>
                <div className="h-full border border-brand-ink/8 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-card">
                  <h3 className="font-serif text-xl font-semibold text-brand-ink">{c.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-brand-muted">{c.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Link href="/shop" className="btn-primary">
              See windows, doors &amp; prices
            </Link>
            <Link href="/estimator" className="btn-ghost">
              Estimate your window cost
            </Link>
          </div>
        </div>
      </section>

      {/* Sectors */}
      <section className="bg-brand-deep py-20 text-white">
        <div className="mx-auto max-w-content px-5">
          <Reveal className="mb-12 text-center">
            <span className="eyebrow justify-center">Where We Work</span>
            <h2 className="mt-3 font-serif text-3xl font-semibold sm:text-4xl">
              Windows for Homes, Offices, Shops &amp; Churches
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-white/75">
              Wherever a building needs windows, doors or glass, we measure, fabricate and install.
            </p>
          </Reveal>
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SECTORS.map((sec, i) => {
              const Icon = sec.icon;
              return (
                <li key={sec.title}>
                  <Reveal delay={(i % 3) * 90} className="flex h-full items-start gap-4 border border-white/10 bg-white/5 p-6">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-gold text-brand-ink">
                      <Icon size={22} aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block font-serif text-lg font-semibold">{sec.title}</span>
                      <span className="mt-1 block text-sm leading-relaxed text-white/70">{sec.text}</span>
                    </span>
                  </Reveal>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Value props */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-content px-5">
          <div className="grid gap-6 md:grid-cols-3">
            {FEATURES.map((f, i) => {
              const Icon = f.icon;
              return (
                <Reveal key={f.title} delay={i * 90}>
                  <div className="group h-full rounded-2xl border border-brand-ink/8 bg-brand-bg p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-card">
                    <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-brand-primary/10 text-brand-primary transition-colors group-hover:bg-brand-gold group-hover:text-brand-ink">
                      <Icon size={26} />
                    </div>
                    <p className="font-serif text-xl font-semibold text-brand-ink">{f.title}</p>
                    <p className="mt-2.5 text-sm leading-relaxed text-brand-muted">{f.text}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <GoogleReviews />

      <Carousel images={carousel} />

      {/* How it works */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-content px-5">
          <Reveal className="mb-12 text-center">
            <span className="eyebrow justify-center">How It Works</span>
            <h2 className="mt-3 font-serif text-3xl font-semibold text-brand-ink sm:text-4xl">
              From measurement to installed windows
            </h2>
          </Reveal>
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((s, i) => {
              const Icon = s.icon;
              return (
                <Reveal key={s.title} delay={i * 90}>
                  <div className="relative h-full rounded-2xl border border-brand-ink/8 bg-brand-bg p-7">
                    <span className="absolute right-5 top-4 font-serif text-4xl font-semibold text-brand-primary/10">
                      {i + 1}
                    </span>
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-primary text-white">
                      <Icon size={22} />
                    </div>
                    <p className="font-serif text-lg font-semibold text-brand-ink">{s.title}</p>
                    <p className="mt-2 text-sm leading-relaxed text-brand-muted">{s.text}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* SEO intro copy */}
      <section className="bg-brand-bg py-24">
        <Reveal className="mx-auto max-w-3xl px-5 text-center">
          <span className="eyebrow justify-center">Why {settings.business_name}</span>
          <h2 className="mt-4 font-serif text-3xl font-semibold leading-tight text-brand-ink sm:text-4xl">
            Aluminium Windows and Glass Company in {settings.city || 'Lagos'}
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-brand-muted">
            {settings.business_name} fabricates and installs aluminium windows, doors and glass for
            homes, offices, shops, churches, schools and hotels. We make aluminium casement windows
            (with or without burglary proof), aluminium sliding windows with mosquito nets, projected
            windows, fixed picture windows, aluminium and frameless glass doors, shop fronts, office
            glass partitions, curtain wall and spider glass facades.
          </p>
          <p className="mt-5 text-lg leading-relaxed text-brand-muted">
            Choose from clear, tinted, reflective, blue, frosted, tempered, laminated and double-glazed
            glass in white, grey, black, bronze or wood-grain aluminium (aluminum) frames. Whether you
            are building a new bungalow, replacing old louvres, fitting out an office or glazing a
            church, send us your window sizes or plan and we will measure, quote and install across{' '}
            {settings.state || 'Lagos'} and the rest of Nigeria.
          </p>
          <p className="mt-5 text-lg leading-relaxed text-brand-muted">
            Planning a budget? Our window price guides explain current costs in Nigeria, including{' '}
            {PRICE_GUIDES.map((g, i) => (
              <span key={g.slug}>
                <Link href={`/articles/${g.slug}`} className="font-semibold text-brand-primary hover:underline">
                  {g.label}
                </Link>
                {i < PRICE_GUIDES.length - 2 ? ', ' : i === PRICE_GUIDES.length - 2 ? ' and ' : '.'}
              </span>
            ))}
          </p>
          <div className="mx-auto mt-8 h-px w-24 bg-brand-gold" />
        </Reveal>
      </section>

      <Showroom settings={settings} />

      <Team team={about.team} className="bg-brand-bg" />

      {/* FAQ */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-content px-5">
          <Reveal className="mb-12 text-center">
            <span className="eyebrow justify-center">Questions</span>
            <h2 className="mt-3 font-serif text-3xl font-semibold text-brand-ink sm:text-4xl">
              Frequently Asked Questions
            </h2>
          </Reveal>
          <Reveal>
            <Faq />
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-brand-deep py-20 text-center text-white">
        <div
          className="absolute inset-0"
          style={{ background: 'radial-gradient(80% 120% at 50% 0%, rgba(201,162,39,0.18) 0%, rgba(201,162,39,0) 55%)' }}
        />
        <Reveal className="relative mx-auto max-w-2xl px-5">
          <span className="eyebrow justify-center">Get Started</span>
          <h2 className="mt-4 font-serif text-3xl font-semibold sm:text-4xl">Ready for new windows?</h2>
          <p className="mt-3 text-white/80">
            Send us your window and door sizes for a free, no-obligation quote, or estimate the cost yourself in seconds.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/about" className="btn-gold px-9 py-3.5">
              Get a Free Quote
            </Link>
            <Link href="/estimator" className="btn-outline px-9 py-3.5">
              Use the Window Estimator
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
