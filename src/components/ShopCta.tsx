import Link from 'next/link';
import { ShoppingBag } from 'lucide-react';

/**
 * Conversion block that points readers to the shop. Used at the end of blog
 * articles and anywhere a "buy now" nudge helps. Pure server-rendered markup,
 * so it adds nothing to client JS or the Lighthouse score.
 */
export default function ShopCta({
  heading = 'Ready for new windows?',
  text = 'See our aluminium casement and sliding windows, glass doors and curtain wall systems with guide prices, or send us your sizes for a free quote.',
  className = '',
}: {
  heading?: string;
  text?: string;
  className?: string;
}) {
  return (
    <section className={className}>
      <div className="mx-auto max-w-3xl px-5">
        <div className="flex flex-col items-start gap-5 rounded-2xl border border-brand-ink/10 bg-white p-7 shadow-soft sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div>
            <h2 className="font-serif text-xl font-semibold text-brand-ink sm:text-2xl">{heading}</h2>
            <p className="mt-2 text-sm leading-relaxed text-brand-muted">{text}</p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            <Link href="/shop" className="btn-gold">
              <ShoppingBag size={18} aria-hidden="true" /> Windows &amp; Prices
            </Link>
            <Link href="/about" className="btn-ghost">
              Get a Free Quote
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
