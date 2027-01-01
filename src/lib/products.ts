import productData from '../data/window-products.json';

// Fallback catalogue (windows, doors and glass systems), used when the public API has no
// products. Edit src/data/window-products.json, or manage products in the admin.
// Sizes are in metres (standard size, or 1 x 1 for made-to-size items), prices are the
// lowest "from" guide price in naira, and null means price on request.

/**
 * Legacy storage field kept for database and billing compatibility. It is not shown to
 * customers; window products use 'sheet'.
 */
export type ProductKind = 'sheet' | 'strip' | 'roll';

/** Customer-facing product groups, used for shop filters and labels. */
export type ProductGroup = 'windows' | 'doors' | 'glass-systems' | 'security-nets';

export const PRODUCT_GROUPS: { id: ProductGroup; label: string; singular: string }[] = [
  { id: 'windows', label: 'Windows', singular: 'Window' },
  { id: 'doors', label: 'Doors', singular: 'Door' },
  { id: 'glass-systems', label: 'Curtain wall & glass', singular: 'Glass system' },
  { id: 'security-nets', label: 'Nets & security', singular: 'Net & security' },
];

/** Works out a product's group from its name, so admin-created products sort themselves. */
export function productGroup(product: Pick<Product, 'name'>): ProductGroup {
  const name = product.name.toLowerCase();
  if (/^(mosquito|security|stainless|burglary|net\b)/.test(name)) return 'security-nets';
  if (/door/.test(name)) return 'doors';
  if (/curtain wall|facade|façade|spider|partition|shop ?front|storefront|balustrade|skylight|glazing|frameless|canopy/.test(name))
    return 'glass-systems';
  return 'windows';
}

export function productGroupLabel(product: Pick<Product, 'name'>): string {
  const id = productGroup(product);
  return PRODUCT_GROUPS.find((g) => g.id === id)?.singular ?? 'Window';
}

export interface Product {
  id: string;
  name: string;
  /** Human size label shown in the list, e.g. "8ft x 4ft". */
  size: string;
  /** Standard width in metres (1 for made-to-size items). */
  width: number;
  /** Standard height in metres (1 for made-to-size items). */
  length: number;
  kind: ProductKind;
  /** Lowest guide price per unit in naira ("from"); null when the price isn't published. */
  price: number | null;
  unitName: string;
  material?: string | null;
  origin?: string | null;
  /** Glass thickness in millimetres. */
  thicknessMm?: number | null;
  /** Price guide for this product, if there is one. */
  guide?: string | null;
  description?: string;
  imageUrl?: string | null;
  imageAlt?: string;
  galleryImages?: ProductGalleryImage[];
  installationVideos?: string[];
  specifications?: ProductSpecification[];
  featured?: boolean;
  sortOrder?: number;
}

export interface ProductGalleryImage {
  url: string;
  alt: string;
  category: 'product' | 'installation' | 'customer';
  caption: string;
}

export interface ProductSpecification {
  name: string;
  value: string;
}

export function describeProduct(product: Product): string {
  const details: string[] = [];
  if (product.material) details.push(product.material);
  if (product.thicknessMm != null) details.push(`${product.thicknessMm}mm glass`);
  if (product.origin) details.push(product.origin);
  return `${product.name}, ${product.size}${details.length ? ` · ${details.join(' · ')}` : ''}`;
}

const isProductKind = (kind: string): kind is ProductKind =>
  kind === 'sheet' || kind === 'strip' || kind === 'roll';

export const PRODUCTS: Product[] = productData.map((product) => {
  if (!isProductKind(product.kind)) {
    throw new Error(`Unknown product kind "${product.kind}" for catalogue product "${product.id}".`);
  }
  if (
    !product.id ||
    !product.name ||
    !product.size ||
    !product.unitName ||
    !Number.isFinite(product.width) ||
    product.width <= 0 ||
    !Number.isFinite(product.length) ||
    product.length <= 0 ||
    (product.price !== null && (!Number.isFinite(product.price) || product.price < 0)) ||
    (product.thicknessMm != null &&
      (!Number.isFinite(product.thicknessMm) || product.thicknessMm <= 0))
  ) {
    throw new Error(`Invalid dimensions or price for catalogue product "${product.id}".`);
  }

  return { ...product, kind: product.kind };
});
