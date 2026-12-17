"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Icon } from "./Icon";
import { ProductCard } from "./ProductCard";
import { CATEGORIES, fetchLiveProducts, STATIC_PRODUCTS, type Product } from "@/lib/products";

export function ShopClient() {
  const searchParams = useSearchParams();
  const initialCat = searchParams?.get("cat") || "all";

  const [products, setProducts] = useState<Product[]>(STATIC_PRODUCTS);
  const [cat, setCat] = useState<string>(initialCat);
  const [query, setQuery] = useState("");
  const [synced, setSynced] = useState(false);

  useEffect(() => {
    const paramCat = searchParams?.get("cat");
    if (paramCat) setCat(paramCat);
  }, [searchParams]);

  useEffect(() => {
    let active = true;
    fetchLiveProducts().then((live) => {
      if (active && live.length > 0) {
        setProducts(live);
        setSynced(true);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((p) => {
      const catOk = cat === "all" || p.cats.includes(cat);
      const qOk =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.cats.some((c) => c.toLowerCase().includes(q)) ||
        p.short.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [products, cat, query]);

  return (
    <section className="sec" style={{ paddingTop: "clamp(32px, 4cqi, 64px)" }}>
      <div className="wrap">
        <div className="railhead" style={{ alignItems: "flex-end" }}>
          <div className="stack" style={{ gap: 10 }}>
            <h1 className="d-lg">Shop</h1>
            <p className="b-lg mut" style={{ maxWidth: "46ch" }}>
              {filtered.length} {filtered.length === 1 ? "product" : "products"}
              {cat !== "all" ? ` in ${cat}` : " across tents, transport covers, outdoor, farming and mining"}
              {synced ? " · live from PSC catalogue" : ""}.
            </p>
          </div>
          <label
            className="ps-field"
            style={{ width: "min(100%, 340px)", position: "relative" }}
          >
            <span className="sr">Search products</span>
            <input
              type="search"
              className="ps-field__control"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search tents, covers, tarpaulins..."
              style={{ paddingLeft: 42 }}
            />
            <Icon
              name="search"
              size={18}
              style={{
                position: "absolute",
                left: 16,
                top: "50%",
                transform: "translateY(-50%)",
                color: "var(--ink-muted)",
                pointerEvents: "none",
              }}
            />
          </label>
        </div>

        <div
          className="filters row"
          role="group"
          aria-label="Filter by category"
          style={{ marginBottom: 32, gap: 8 }}
        >
          <button
            type="button"
            className={`ps-btn ps-btn--sm ${cat === "all" ? "ps-btn--ink" : "ps-btn--outline"}`}
            aria-pressed={cat === "all"}
            onClick={() => setCat("all")}
          >
            All ({products.length})
          </button>
          {CATEGORIES.map((c) => {
            const count = products.filter((p) => p.cats.includes(c)).length;
            return (
              <button
                key={c}
                type="button"
                className={`ps-btn ps-btn--sm ${cat === c ? "ps-btn--ink" : "ps-btn--outline"}`}
                aria-pressed={cat === c}
                onClick={() => setCat(c)}
              >
                {c} ({count})
              </button>
            );
          })}
        </div>

        {filtered.length > 0 ? (
          <div className="tiles grid-shop">
            {filtered.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        ) : (
          <div
            className="paper"
            style={{
              padding: 48,
              textAlign: "center",
              border: "1px solid var(--line)",
              borderRadius: "var(--radius-md)",
            }}
          >
            <p className="h-md">No products match &ldquo;{query}&rdquo;</p>
            <p className="b mut" style={{ marginTop: 8 }}>
              Try another keyword or clear your category filter.
            </p>
            <button
              type="button"
              className="ps-btn ps-btn--ink ps-btn--sm"
              style={{ marginTop: 20 }}
              onClick={() => {
                setCat("all");
                setQuery("");
              }}
            >
              Show all products
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
