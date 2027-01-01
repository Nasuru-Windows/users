'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useMemo, useState } from 'react';
import { ArrowRight, Check, MessageCircle, Search, SlidersHorizontal } from 'lucide-react';
import {
  PRODUCT_GROUPS,
  describeProduct,
  productGroup,
  productGroupLabel,
  type Product,
  type ProductGroup,
} from '@/lib/products';

type CategoryFilter = 'all' | ProductGroup;
type SortOrder = 'featured' | 'price-low' | 'price-high';

const FILTERS: { id: CategoryFilter; label: string }[] = [
  { id: 'all', label: 'All products' },
  ...PRODUCT_GROUPS.map((g) => ({ id: g.id, label: g.label })),
];

function formatPrice(price: number): string {
  return `₦${Math.round(price).toLocaleString('en-NG')}`;
}

/** Simple aluminium-frame drawing used until a product has its own photo. */
function FrameIllustration({ group }: { group: ProductGroup }) {
  // Warm golden glass, echoing the sunlit window in the logo.
  const glass = 'linear-gradient(135deg, rgba(255,226,160,0.95) 0%, rgba(226,160,48,0.92) 45%, rgba(150,78,12,0.95) 100%)';
  const pane = (key: string | number, extra = '') => (
    <div key={key} className={`relative overflow-hidden ${extra}`} style={{ background: glass }}>
      <div className="absolute -left-1/4 top-0 h-full w-1/3 rotate-12 bg-white/25 blur-[1px]" />
    </div>
  );

  if (group === 'doors') {
    return (
      <div className="relative grid h-44 w-24 grid-rows-[1fr_auto] gap-1 border-[6px] border-slate-200 bg-slate-300 p-0 shadow-2xl sm:h-48 sm:w-28">
        {pane('d', 'h-full')}
        <span className="absolute right-2 top-1/2 h-8 w-1.5 -translate-y-1/2 rounded-full bg-slate-100 shadow" />
      </div>
    );
  }
  if (group === 'glass-systems') {
    return (
      <div className="grid h-44 w-40 grid-cols-3 grid-rows-4 gap-1 border-[5px] border-slate-300 bg-slate-300 shadow-2xl sm:h-48 sm:w-44">
        {Array.from({ length: 12 }, (_, i) => pane(i))}
      </div>
    );
  }
  if (group === 'security-nets') {
    return (
      <div
        className="h-40 w-36 border-[6px] border-slate-200 shadow-2xl sm:h-44 sm:w-40"
        style={{
          background:
            'repeating-linear-gradient(0deg, rgba(255,255,255,0.35) 0 1px, transparent 1px 6px), repeating-linear-gradient(90deg, rgba(255,255,255,0.35) 0 1px, transparent 1px 6px), linear-gradient(135deg, #7a1f22, #3a0609)',
        }}
      />
    );
  }
  return (
    <div className="grid h-40 w-40 grid-cols-2 gap-1.5 border-[6px] border-slate-200 bg-slate-200 shadow-2xl sm:h-44 sm:w-44">
      {pane('l')}
      {pane('r')}
    </div>
  );
}

function ProductArtwork({ product }: { product: Product }) {
  if (product.imageUrl) {
    return (
      <div className="relative aspect-[4/3] overflow-hidden bg-brand-bg">
        <Image
          src={product.imageUrl}
          alt={product.imageAlt || `${product.name}, ${product.size}`}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={`${product.name} illustration, photo coming soon`}
      className="relative flex aspect-[4/3] items-center justify-center overflow-hidden bg-gradient-to-br from-brand-deep via-brand-primary to-brand-deep"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_10%,rgba(212,146,26,0.25),transparent_45%)]" />
      <div className="relative transition-transform duration-700 group-hover:scale-105">
        <FrameIllustration group={productGroup(product)} />
      </div>
      <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3 text-white">
        <p className="font-serif text-lg font-semibold leading-tight">{product.size}</p>
        <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-white/70">Photo coming soon</p>
      </div>
    </div>
  );
}

function ProductCard({ product, whatsapp }: { product: Product; whatsapp?: string }) {
  const digits = whatsapp?.replace(/\D/g, '');
  const orderMessage = [
    'Hello Nasuru Windows Technologies, I would like a quote for:',
    describeProduct(product),
    product.price === null
      ? 'Please send me a price.'
      : `Guide price from ${formatPrice(product.price)} per ${product.unitName}.`,
    'My sizes (width x height) and quantity: ',
    'Please confirm the price, glass options and installation.',
  ]
    .filter(Boolean)
    .join('\n');
  const orderHref = digits
    ? `https://wa.me/${digits}?text=${encodeURIComponent(orderMessage)}`
    : '/about';

  const specifications = [
    { label: 'Size', value: product.size },
    { label: 'Type', value: productGroupLabel(product) },
    product.material ? { label: 'Frame / material', value: product.material } : null,
    product.thicknessMm != null ? { label: 'Glass', value: `${product.thicknessMm} mm` } : null,
    product.origin ? { label: 'Origin', value: product.origin } : null,
  ].filter((specification): specification is { label: string; value: string } => specification !== null);

  return (
    <article
      id={`product-${product.id}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-brand-ink/8 bg-white shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-card"
    >
      <div className="relative">
        <ProductArtwork product={product} />
        <div className="absolute left-4 top-4">
          <span className="rounded-full bg-white/95 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wide text-brand-ink shadow-soft">
            {productGroupLabel(product)}
          </span>
        </div>
        {product.featured && (
          <div className="absolute right-4 top-4 inline-flex items-center gap-1 rounded-full bg-brand-gold px-3 py-1.5 text-[10px] font-bold uppercase tracking-wide text-brand-ink">
            <Check size={12} aria-hidden="true" /> Popular
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h2 className="mt-3 font-serif text-xl font-semibold leading-snug text-brand-ink">
          <Link href={`/shop/${encodeURIComponent(product.id)}`} className="transition-colors hover:text-brand-primary">
            {product.name}
          </Link>
        </h2>
        {product.description && (
          <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-brand-muted">{product.description}</p>
        )}

        <dl className="mt-4 grid grid-cols-2 gap-x-3 gap-y-3 border-t border-brand-ink/8 pt-4">
          {specifications.map(({ label, value }) => (
            <div key={label}>
              <dt className="text-[10px] font-semibold uppercase tracking-wide text-brand-muted">{label}</dt>
              <dd className="mt-1 text-sm font-medium text-brand-ink">{value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-auto pt-5">
          <div className="flex items-end justify-between gap-3 border-t border-brand-ink/8 pt-4">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-brand-muted">
                {product.price === null ? 'Price' : 'Guide price from'}
              </p>
              <p className="mt-1 font-serif text-2xl font-semibold text-brand-ink">
                {product.price === null ? 'Quote on request' : formatPrice(product.price)}
              </p>
              {product.price !== null && <p className="text-xs text-brand-muted">per {product.unitName}</p>}
            </div>
            {product.guide && (
              <Link
                href={product.guide}
                className="inline-flex items-center gap-1 text-xs font-semibold text-brand-primary hover:underline"
              >
                Price guide <ArrowRight size={13} aria-hidden="true" />
              </Link>
            )}
          </div>

          <Link
            href={`/shop/${encodeURIComponent(product.id)}`}
            className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-primary hover:underline"
          >
            View product details <ArrowRight size={15} aria-hidden="true" />
          </Link>

          <div className="mt-5">
            <a
              href={orderHref}
              target={digits ? '_blank' : undefined}
              rel={digits ? 'noopener noreferrer' : undefined}
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#20c765] px-3 py-3 text-sm font-bold text-white transition-colors hover:bg-[#16ad55] focus:outline-none focus:ring-2 focus:ring-[#20c765] focus:ring-offset-2"
            >
              <MessageCircle size={17} aria-hidden="true" />
              {digits ? 'Get a quote on WhatsApp' : 'Request a quote'}
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function ShopCatalog({ products, whatsapp }: { products: Product[]; whatsapp?: string }) {
  const [category, setCategory] = useState<CategoryFilter>('all');
  const [query, setQuery] = useState('');
  const [sortOrder, setSortOrder] = useState<SortOrder>('featured');

  const visibleProducts = useMemo(() => {
    const search = query.trim().toLowerCase();
    const filtered = products.filter((product) => {
      const matchesCategory = category === 'all' || productGroup(product) === category;
      const searchable = [
        product.name,
        product.size,
        product.material,
        product.origin,
        product.description,
        product.thicknessMm ? `${product.thicknessMm}mm` : '',
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();
      return matchesCategory && (!search || searchable.includes(search));
    });

    if (sortOrder === 'featured') return filtered;
    return filtered.sort((a, b) => {
      if (a.price === null) return 1;
      if (b.price === null) return -1;
      return sortOrder === 'price-low' ? a.price - b.price : b.price - a.price;
    });
  }, [products, category, query, sortOrder]);

  return (
    <>
      <section className="relative overflow-hidden bg-brand-deep text-white">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_10%,rgba(212,146,26,0.2),transparent_38%),linear-gradient(120deg,rgba(26,18,20,0.2),transparent)]" />
        <div className="relative mx-auto grid max-w-content gap-10 px-5 pb-14 pt-36 sm:pb-16 lg:grid-cols-[1.2fr_0.8fr] lg:items-end lg:pb-20">
          <div>
            <span className="eyebrow text-brand-gold">Windows, doors &amp; glass</span>
            <h1 className="mt-5 max-w-3xl font-serif text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">
              Aluminium windows &amp; glass doors, <span className="text-brand-gold">made to fit.</span>
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg">
              Aluminium casement and sliding windows, projected windows, burglary-proof windows, glass
              doors, shop fronts and curtain walls with 2026 guide prices. Every window is made to your
              opening, so send us your sizes for an exact quote.
            </p>
            <a href="#shop-products" className="btn-gold mt-8 px-7 py-3.5">
              Explore {products.length} products <ArrowRight size={17} aria-hidden="true" />
            </a>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm">
              <p className="font-serif text-3xl font-semibold text-brand-gold">{products.length}</p>
              <p className="mt-1 text-xs leading-relaxed text-white/70">window, door and glass systems</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm">
              <p className="font-serif text-3xl font-semibold text-brand-gold">Free</p>
              <p className="mt-1 text-xs leading-relaxed text-white/70">measurement and quotes</p>
            </div>
          </div>
        </div>
      </section>

      <section id="shop-products" className="bg-brand-bg py-12 sm:py-16">
        <div className="mx-auto max-w-content px-5">
          <div className="mb-8 flex flex-col gap-5">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <span className="eyebrow">Browse by type</span>
                <h2 className="mt-2 font-serif text-3xl font-semibold text-brand-ink sm:text-4xl">
                  Find the right window
                </h2>
              </div>
              <p className="max-w-sm text-sm leading-relaxed text-brand-muted">
                Guide prices are for the size shown with standard glass. Your quote depends on your sizes,
                glass, frame colour, burglary proof, nets and installation.{' '}
                <Link href="/estimator" className="font-semibold text-brand-primary hover:underline">
                  Estimate several windows
                </Link>
                .
              </p>
            </div>

            <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex gap-2 overflow-x-auto pb-1" role="group" aria-label="Filter products by category">
                {FILTERS.map((filter) => (
                  <button
                    key={filter.id}
                    type="button"
                    aria-pressed={category === filter.id}
                    onClick={() => setCategory(filter.id)}
                    className={`min-h-11 shrink-0 rounded-full border px-4 text-sm font-semibold transition-colors ${
                      category === filter.id
                        ? 'border-brand-ink bg-brand-ink text-white'
                        : 'border-brand-ink/10 bg-white text-brand-muted hover:border-brand-primary/40 hover:text-brand-primary'
                    }`}
                  >
                    {filter.label}
                  </button>
                ))}
              </div>

              <div className="grid gap-3 sm:grid-cols-[1fr_auto] lg:w-[520px]">
                <label className="relative">
                  <span className="sr-only">Search products</span>
                  <Search size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-muted" aria-hidden="true" />
                  <input
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search casement, sliding, glass door…"
                    className="min-h-11 w-full rounded-full border border-brand-ink/10 bg-white py-2.5 pl-11 pr-4 text-sm text-brand-ink outline-none transition focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/15"
                  />
                </label>
                <label className="relative flex min-h-11 items-center gap-2 rounded-full border border-brand-ink/10 bg-white px-4 text-brand-muted">
                  <SlidersHorizontal size={15} aria-hidden="true" />
                  <span className="sr-only">Sort products</span>
                  <select
                    value={sortOrder}
                    onChange={(e) => setSortOrder(e.target.value as SortOrder)}
                    className="w-full appearance-none bg-transparent pr-1 text-sm font-medium text-brand-ink outline-none"
                  >
                    <option value="featured">Featured order</option>
                    <option value="price-low">Price: low to high</option>
                    <option value="price-high">Price: high to low</option>
                  </select>
                </label>
              </div>
            </div>
            <p className="text-xs text-brand-muted" aria-live="polite">
              Showing {visibleProducts.length} of {products.length} products
            </p>
          </div>

          {visibleProducts.length ? (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {visibleProducts.map((product) => (
                <ProductCard key={product.id} product={product} whatsapp={whatsapp} />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-brand-ink/8 bg-white px-6 py-16 text-center">
              <Search size={28} className="mx-auto text-brand-primary" aria-hidden="true" />
              <h3 className="mt-4 font-serif text-xl font-semibold text-brand-ink">No matching products</h3>
              <p className="mt-2 text-sm text-brand-muted">Try another search or choose a different category.</p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setCategory('all');
                }}
                className="btn-ghost mt-5"
              >
                Clear filters
              </button>
            </div>
          )}

        </div>
      </section>
    </>
  );
}
