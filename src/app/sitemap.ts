import type { MetadataRoute } from "next";
import { STATIC_PRODUCTS } from "@/lib/products";
import { BLOG_POSTS } from "@/data/blog";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://www.powerseven.co.zw";
  const now = new Date();

  const staticRoutes = [
    "",
    "/shop/",
    "/products/",
    "/truck-branding/",
    "/relief-tents/",
    "/about/",
    "/blog/",
    "/contact/",
  ].map((path) => ({
    url: `${base}${path}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : 0.8,
  }));

  const productRoutes = STATIC_PRODUCTS.map((p) => ({
    url: `${base}/products/${p.slug}/`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  const blogRoutes = BLOG_POSTS.map((p) => ({
    url: `${base}/blog/${p.slug}/`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...staticRoutes, ...productRoutes, ...blogRoutes];
}
