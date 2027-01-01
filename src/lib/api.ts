import type {
  AboutContent,
  Article,
  ArticleSummary,
  CarouselImage,
  Category,
  HeroSettings,
  Paginated,
  SiteSettings,
} from './types';
import { PRODUCTS, type Product } from './products';

// Production falls back to the live API so a missing Vercel env var can't silently empty the
// site (every fetch below degrades to fallback content on failure, which hides the problem).
const DEFAULT_BACKEND_URL =
  process.env.NODE_ENV === 'production' ? 'https://windows-api.nasuru.com' : 'http://localhost:4000';
const BASE = (process.env.NEXT_PUBLIC_BACKEND_URL || DEFAULT_BACKEND_URL).replace(/\/+$/, '');

// Revalidate public content every 60s (ISR). Admin edits show up within a minute.
const REVALIDATE = 60;

async function get<T>(path: string, fallback: T, revalidate = REVALIDATE): Promise<T> {
  try {
    const res = await fetch(`${BASE}/api/public${path}`, { next: { revalidate } });
    if (!res.ok) return fallback;
    return (await res.json()) as T;
  } catch {
    // Network/backend down, degrade gracefully so the site still renders.
    return fallback;
  }
}

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  business_name: 'Nasuru Windows Technologies',
  tagline: 'Aluminium Windows, Doors, Curtain Wall & Glass in Lagos and across Nigeria',
  logo_url: null,
  primary_color: '#8B0E14',
  secondary_color: '#FFFFFF',
  default_hero_color: '#3A0609',
  phone: '',
  whatsapp: '',
  whatsapp_greeting:
    'Welcome to Nasuru Windows Technologies. Send us your window sizes and we will price them for you.',
  contact_name: '',
  contact_phone: '',
  email: '',
  address: '',
  city: '',
  state: '',
  country: 'Nigeria',
  lat: null,
  lng: null,
  facebook_url: '',
  instagram_url: '',
  youtube_url: '',
  tiktok_url: '',
  default_meta_title: 'Aluminium Windows & Glass Doors in Lagos | Nasuru Windows',
  default_meta_description:
    'Aluminium casement, sliding and projected windows, glass doors, curtain wall and burglary-proof windows, supplied and installed in Lagos and across Nigeria. Free quotes.',
  copyright_text: '',
};

const DEFAULT_HERO: HeroSettings = {
  heading: 'Aluminium Windows, Glass Doors & Curtain Walls Built to Last',
  subheading:
    'Casement, sliding and projected windows, frameless glass doors, shop fronts and glass facades, measured, fabricated and installed for homes, offices, shops and churches across Nigeria.',
  cta_label: 'Get a Free Quote',
  cta_href: '/about',
  secondary_cta_label: 'Estimate Your Windows',
  secondary_cta_href: '/estimator',
  background_type: 'color',
  background_color: '#3A0609',
  text_color: '#FFFFFF',
  overlay_opacity: 0.45,
  image_url: null,
};

export const getSiteSettings = () =>
  get<SiteSettings>('/site-settings', DEFAULT_SITE_SETTINGS);

export const getHero = () => get<HeroSettings>('/hero', DEFAULT_HERO);

export const getCarousel = () => get<CarouselImage[]>('/carousel', []);

export const getAbout = () =>
  get<AboutContent>('/about', {
    headline: 'About {business_name}',
    subheading: 'Aluminium windows, doors and glass, supplied and installed across Nigeria',
    body_html:
      '<p><strong>{business_name}</strong> designs, fabricates and installs aluminium windows, doors and glass systems for homes, offices, shops, churches, schools, hotels and new developments across Lagos and Nigeria. From one replacement window to a full building facade, we measure accurately, build to your opening and fit it to last.</p><h3>What We Make and Install</h3><ul><li><strong>Aluminium casement windows:</strong> hinged windows that seal tightly against dust and rain, with optional built-in burglary proof and mosquito nets.</li><li><strong>Aluminium sliding windows:</strong> space-saving 2-track and 3-track windows with net tracks for kitchens, corridors and shops.</li><li><strong>Projected (awning) and fixed windows:</strong> for bathrooms, stairwells, tall walls and combination windows.</li><li><strong>Aluminium and glass doors:</strong> swing doors, sliding doors, frameless glass doors and automatic sensor doors.</li><li><strong>Curtain wall and glass facades:</strong> curtain wall glazing, spider glass and shop fronts for offices, plazas and churches.</li><li><strong>Office glass partitions:</strong> framed and frameless partitions that keep workspaces bright.</li><li><strong>Glass options:</strong> clear, tinted, reflective, frosted, tempered, laminated and double-glazed.</li></ul><h3>Why Choose {business_name}?</h3><ul><li><strong>Built for the Nigerian climate:</strong> frames, gaskets and glass that stand up to heat, harmattan dust and heavy rain.</li><li><strong>Accurate site measurement:</strong> we measure every opening before fabrication, so windows fit the first time.</li><li><strong>Fair, transparent pricing:</strong> itemised quotes with trade rates for contractors, developers and bulk orders.</li><li><strong>Professional installation:</strong> level fixing, sealed joints and a clean site when we leave.</li></ul><h3>Who We Work For</h3><p>Homeowners, landlords, architects, contractors, estate developers, churches, schools, banks, hotels and shop owners. Send us your window and door sizes, or book a site visit, for a free, no-obligation quote.</p>',
    image_url: null,
    stats: [
      { label: 'Window & door systems', value: '15+' },
      { label: 'Site measurement', value: 'Free' },
      { label: 'Supply & installation', value: 'Nationwide' },
      { label: 'Quotes', value: 'Free' },
    ],
    team: [],
  });

export const getCategories = () => get<Category[]>('/categories', []);

export const getProducts = async () => {
  const products = await get<Product[]>('/products', PRODUCTS);
  return products.length ? products : PRODUCTS;
};

export async function getProduct(id: string): Promise<Product | null> {
  try {
    const res = await fetch(`${BASE}/api/public/products/${encodeURIComponent(id)}`, {
      next: { revalidate: REVALIDATE },
    });
    if (res.ok) return (await res.json()) as Product;
    if (res.status === 404) return null;
  } catch {
    // Fall back to the local catalogue when the public API is unavailable.
  }
  return PRODUCTS.find((product) => product.id === id) ?? null;
}

export const getArticles = (page = 1, limit = 9, featured = false, category?: string) =>
  get<Paginated<ArticleSummary>>(
    `/articles?page=${page}&limit=${limit}${featured ? '&featured=true' : ''}${
      category ? `&category=${encodeURIComponent(category)}` : ''
    }`,
    { items: [], page, limit, total: 0, totalPages: 0 },
  );

export async function getArticle(slug: string): Promise<Article | null> {
  try {
    const res = await fetch(`${BASE}/api/public/articles/${slug}`, {
      next: { revalidate: REVALIDATE },
    });
    if (!res.ok) return null;
    return (await res.json()) as Article;
  } catch {
    return null;
  }
}

export const getRelated = (slug: string) =>
  get<ArticleSummary[]>(`/articles/${slug}/related`, []);

export const getSitemapArticles = () =>
  get<{ slug: string; updated_at: string; published_at: string | null }[]>(
    '/sitemap-articles',
    [],
    300,
  );
