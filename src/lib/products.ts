import staticProducts from "@/data/products.json";
import { BLOG_POSTS, type BlogPost } from "@/data/blog";

export const APPS_SCRIPT_API =
  "https://script.google.com/macros/s/AKfycbx6l-O8acpGCX4BmKXWI20fAgrx_dU-X9bFJjafBRE7Js7X8g_tlrd179M_H331ngM0xw/exec";

export const PSC_SHEET_ID = "1CrqM2RVBcTOEYwL4nXmtsEjIalLiNuZWVigaGOVp1A0";

export interface Product {
  id?: number | string | null;
  name: string;
  slug: string;
  cats: string[];
  short: string;
  desc: string[];
  photo?: string | null;
  remoteImageUrl?: string | null;
  rawDriveUrl?: string | null;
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

export function extractDriveFileId(url?: string | null): string | null {
  if (!url) return null;
  const trimmed = url.trim();
  const m1 = trimmed.match(/\/d\/([a-zA-Z0-9_-]+)/);
  if (m1) return m1[1];
  const m2 = trimmed.match(/[?&]id=([a-zA-Z0-9_-]+)/);
  if (m2) return m2[1];
  return null;
}

export function normalizeDriveImageUrl(url?: string | null): string | null {
  if (!url) return null;
  const trimmed = url.trim();
  if (!trimmed) return null;
  if (trimmed.startsWith("data:image/")) return trimmed;
  const fileId = extractDriveFileId(trimmed);
  if (fileId && (trimmed.includes("drive.google.com") || trimmed.includes("googleusercontent.com"))) {
    return `https://drive.google.com/thumbnail?id=${fileId}&sz=w1000`;
  }
  return trimmed;
}

const driveProxyCache = new Map<string, Promise<string | null>>();

/**
 * Fetches a Google Drive image as a base64 data URI through the PSC Products
 * Apps Script (?type=image&id=FILE_ID). Cached per session.
 */
export function fetchDriveImageDataUri(fileId: string): Promise<string | null> {
  if (driveProxyCache.has(fileId)) {
    return driveProxyCache.get(fileId)!;
  }
  const promise = (async () => {
    try {
      const url = `${APPS_SCRIPT_API}?type=image&id=${encodeURIComponent(fileId)}`;
      const res = await fetch(url);
      if (!res.ok) return null;
      const text = (await res.text()).trim();
      return text.startsWith("data:image/") ? text : null;
    } catch {
      return null;
    }
  })();
  driveProxyCache.set(fileId, promise);
  return promise;
}

interface LiveApiProduct {
  id?: number | string;
  sku?: string | null;
  name?: string;
  shortLine?: string | null;
  shortDescription?: string | null;
  description?: string | null;
  categories?: string | string[] | null;
  imageUrl?: string | null;
  published?: boolean | number | string;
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
 * Fetches live products from the PSC Products Google Sheet via Apps Script
 * and merges with curated local fallbacks so any sheet edit, new product,
 * or Google Drive link shows up immediately.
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
      if (
        item.published === false ||
        item.published === "false" ||
        item.published === 0 ||
        item.published === "0"
      ) {
        continue;
      }
      const slug = slugify(String(item.name));
      const local = bySlug.get(slug);
      const cats = Array.isArray(item.categories)
        ? item.categories.map((c) => c.trim()).filter(Boolean)
        : typeof item.categories === "string"
        ? item.categories
            .split(",")
            .map((c) => c.trim())
            .filter(Boolean)
        : local?.cats ?? ["Transport & Covering"];

      const rawDrive = item.imageUrl ? String(item.imageUrl).trim() : null;

      merged.push({
        id: item.id ?? null,
        name: String(item.name).trim(),
        slug,
        cats: cats.length ? cats : local?.cats ?? ["Transport & Covering"],
        short: item.shortDescription?.trim() || local?.short || "",
        desc: item.description
          ? stripHtmlParagraphs(String(item.description))
          : local?.desc ?? [],
        photo: local?.photo ?? null,
        remoteImageUrl:
          normalizeDriveImageUrl(rawDrive) || local?.remoteImageUrl || null,
        rawDriveUrl: rawDrive || local?.remoteImageUrl || null,
        icon: local?.icon ?? "package",
        badge: local?.badge ?? null,
      });
    }

    return merged.length > 0 ? merged : STATIC_PRODUCTS;
  } catch {
    return STATIC_PRODUCTS;
  }
}

interface LiveApiBlogPost {
  id?: string | number | null;
  title?: string | null;
  slug?: string | null;
  excerpt?: string | null;
  content?: string | null;
  coverImage?: string | null;
  author?: string | null;
  category?: string | null;
  tags?: string | string[] | null;
  published?: boolean | number | string | null;
  publishedAt?: string | null;
  readTime?: string | null;
}

/**
 * Fetches live blog posts from the `blog` tab of the PSC Products Google Sheet
 * via Apps Script (?type=blog), falling back to the 3 curated journal articles
 * when the sheet tab has no published rows yet.
 */
export async function fetchLiveBlogPosts(): Promise<BlogPost[]> {
  try {
    const res = await fetch(`${APPS_SCRIPT_API}?type=blog`, { cache: "no-store" });
    if (!res.ok) return BLOG_POSTS;
    const raw = (await res.json()) as LiveApiBlogPost[];
    if (!Array.isArray(raw) || raw.length === 0) return BLOG_POSTS;

    const live: BlogPost[] = [];
    for (const item of raw) {
      if (!item?.title) continue;
      if (
        item.published === false ||
        item.published === "false" ||
        item.published === 0 ||
        item.published === "0"
      ) {
        continue;
      }
      const catRaw = String(item.category || "Manufacturing").trim();
      const category: BlogPost["category"] =
        catRaw === "Guides" || catRaw === "Community" ? catRaw : "Manufacturing";
      const tags = Array.isArray(item.tags)
        ? item.tags.map((t) => String(t).trim()).filter(Boolean)
        : typeof item.tags === "string"
        ? item.tags
            .split(",")
            .map((t) => t.trim())
            .filter(Boolean)
        : ["canvas"];

      live.push({
        slug: item.slug ? String(item.slug).trim() : slugify(String(item.title)),
        title: String(item.title).trim(),
        category,
        date: item.publishedAt ? String(item.publishedAt).trim() : "Recent",
        readTime: item.readTime ? String(item.readTime).trim() : "5 min read",
        author: item.author ? String(item.author).trim() : "PSC Team",
        image:
          normalizeDriveImageUrl(item.coverImage) || "/img/large-format-print.jpg",
        excerpt: item.excerpt ? String(item.excerpt).trim() : "",
        paragraphs: item.content
          ? stripHtmlParagraphs(String(item.content))
          : [item.excerpt ? String(item.excerpt).trim() : ""],
        tags,
      });
    }

    return live.length > 0 ? [...live, ...BLOG_POSTS] : BLOG_POSTS;
  } catch {
    return BLOG_POSTS;
  }
}

export function getProductImageSrc(p: Product): string | null {
  if (p.photo) return `/img/${p.photo}`;
  if (p.remoteImageUrl) return normalizeDriveImageUrl(p.remoteImageUrl);
  return null;
}
