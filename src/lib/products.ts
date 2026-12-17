import staticProducts from "@/data/products.json";

export const APPS_SCRIPT_API =
  "https://script.google.com/macros/s/AKfycbx6l-O8acpGCX4BmKXWI20fAgrx_dU-X9bFJjafBRE7Js7X8g_tlrd179M_H331ngM0xw/exec";

export interface Product {
  name: string;
  slug: string;
  cats: string[];
  short: string;
  desc: string[];
  photo?: string | null;
  remoteImageUrl?: string | null;
  icon?: string;
  badge?: [string, string, string] | null;
}

export const CATEGORIES = [
  "Tents",
  "Transport & Covering",
  "Outdoor & Leisure",
  "Farming",
  "Mining & Industrial",
] as const;

export const STATIC_PRODUCTS: Product[] = staticProducts as Product[];

export function slugify(name: string): string {
  return name
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function getProductBySlug(slug: string): Product | undefined {
  return STATIC_PRODUCTS.find((p) => p.slug === slug);
}

interface LiveApiProduct {
  id?: number | string;
  name?: string;
  shortLine?: string | null;
  shortDescription?: string | null;
  description?: string | null;
  categories?: string | string[] | null;
  imageUrl?: string | null;
  published?: boolean | string;
}

export function normalizeDriveImageUrl(url?: string | null): string | null {
  if (!url) return null;
  const trimmed = url.trim();
  if (!trimmed) return null;
  const match = trimmed.match(/\/d\/([a-zA-Z0-9_-]+)/);
  if (match) {
    return `https://drive.google.com/thumbnail?id=${match[1]}&sz=w1000`;
  }
  const idParam = trimmed.match(/[?&]id=([a-zA-Z0-9_-]+)/);
  if (idParam && trimmed.includes("drive.google.com")) {
    return `https://drive.google.com/thumbnail?id=${idParam[1]}&sz=w1000`;
  }
  return trimmed;
}

function stripHtmlParagraphs(html: string): string[] {
  return html
    .replace(/\\n/g, "\n")
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/p>/gi, "\n")
    .replace(/<[^>]+>/g, "")
    .split(/\n+/)
    .map((s) => s.trim())
    .filter(Boolean);
}

/**
 * Fetches live products from the PSC Products Apps Script endpoint and merges
 * them with the curated local fallback so local high-res photos, badges, and
 * slugs remain intact while new/updated rows & Drive images from Google Sheets
 * appear automatically.
 */
export async function fetchLiveProducts(): Promise<Product[]> {
  try {
    const res = await fetch(APPS_SCRIPT_API, { cache: "no-store" });
    if (!res.ok) return STATIC_PRODUCTS;
    const raw = (await res.json()) as LiveApiProduct[];
    if (!Array.isArray(raw) || raw.length === 0) return STATIC_PRODUCTS;

    const bySlug = new Map<string, Product>(
      STATIC_PRODUCTS.map((p) => [p.slug, p])
    );

    const merged: Product[] = [];
    for (const item of raw) {
      if (!item?.name) continue;
      if (item.published === false || item.published === "false") continue;
      const slug = slugify(item.name);
      const local = bySlug.get(slug);
      const cats = Array.isArray(item.categories)
        ? item.categories.map((c) => c.trim()).filter(Boolean)
        : typeof item.categories === "string"
        ? item.categories
            .split(",")
            .map((c) => c.trim())
            .filter(Boolean)
        : local?.cats ?? ["Transport & Covering"];

      merged.push({
        name: item.name.trim(),
        slug,
        cats: cats.length ? cats : local?.cats ?? ["Transport & Covering"],
        short: item.shortDescription?.trim() || local?.short || "",
        desc: item.description
          ? stripHtmlParagraphs(item.description)
          : local?.desc ?? [],
        photo: local?.photo ?? null,
        remoteImageUrl:
          normalizeDriveImageUrl(item.imageUrl) || local?.remoteImageUrl || null,
        icon: local?.icon ?? "package",
        badge: local?.badge ?? null,
      });
    }

    return merged.length > 0 ? merged : STATIC_PRODUCTS;
  } catch {
    return STATIC_PRODUCTS;
  }
}

export function getProductImageSrc(p: Product): string | null {
  if (p.photo) return `/img/${p.photo}`;
  if (p.remoteImageUrl) return p.remoteImageUrl;
  return null;
}
