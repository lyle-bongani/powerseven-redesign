"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Icon } from "./Icon";
import { DriveImage } from "./DriveImage";
import {
  CATEGORIES,
  fetchLiveProducts,
  getProductImageSrc,
  STATIC_PRODUCTS,
  type Product,
} from "@/lib/products";

const COLOR_OPTIONS = [
  { name: "Khaki", hex: "#b9a77c" },
  { name: "Olive", hex: "#5b6236" },
  { name: "Blue", hex: "#2f5d8a" },
  { name: "White", hex: "#e5e4de" },
  { name: "Charcoal", hex: "#3b3d3a" },
];

const SIZE_OPTIONS = ["Standard", "Made to measure", "Custom fleet"] as const;

const FEATURE_OPTIONS = [
  { key: "custom", label: "Custom branding" },
  { key: "measure", label: "Made to measure" },
  { key: "material", label: "900gsm PVC" },
  { key: "relief", label: "Relief & emergency" },
] as const;

type SortMode = "default" | "az" | "za" | "photos";

export function ShopClient() {
  const searchParams = useSearchParams();
  const initialCat = searchParams?.get("cat");

  const [products, setProducts] = useState<Product[]>(STATIC_PRODUCTS);
  const [selectedCats, setSelectedCats] = useState<string[]>(
    initialCat && initialCat !== "all" ? [initialCat] : []
  );
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([]);
  const [selectedColor, setSelectedColor] = useState<string | null>(null);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<SortMode>("photos");
  const [cols, setCols] = useState<2 | 3 | 4>(3);
  const [page, setPage] = useState(1);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const [openGroups, setOpenGroups] = useState({
    cats: true,
    features: true,
    colors: true,
    sizes: true,
  });

  useEffect(() => {
    const paramCat = searchParams?.get("cat");
    if (paramCat && paramCat !== "all") {
      setSelectedCats([paramCat]);
      setPage(1);
    }
  }, [searchParams]);

  useEffect(() => {
    let active = true;
    fetchLiveProducts().then((live) => {
      if (active && live.length > 0) setProducts(live);
    });
    return () => {
      active = false;
    };
  }, []);

  const toggleCat = (c: string) => {
    setSelectedCats((prev) =>
      prev.includes(c) ? prev.filter((x) => x !== c) : [...prev, c]
    );
    setPage(1);
  };

  const toggleFeature = (f: string) => {
    setSelectedFeatures((prev) =>
      prev.includes(f) ? prev.filter((x) => x !== f) : [...prev, f]
    );
    setPage(1);
  };

  const clearAll = () => {
    setSelectedCats([]);
    setSelectedFeatures([]);
    setSelectedColor(null);
    setSelectedSize(null);
    setQuery("");
    setPage(1);
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = products.filter((p) => {
      const catOk =
        selectedCats.length === 0 ||
        selectedCats.some((c) => p.cats.includes(c));
      const featOk =
        selectedFeatures.length === 0 ||
        (p.badge && selectedFeatures.includes(p.badge[0]));
      const qOk =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.cats.some((c) => c.toLowerCase().includes(q)) ||
        p.short.toLowerCase().includes(q);
      return catOk && featOk && qOk;
    });

    if (sort === "az") return [...list].sort((a, b) => a.name.localeCompare(b.name));
    if (sort === "za") return [...list].sort((a, b) => b.name.localeCompare(a.name));
    if (sort === "photos") {
      return [...list].sort(
        (a, b) => (getProductImageSrc(b) ? 1 : 0) - (getProductImageSrc(a) ? 1 : 0)
      );
    }
    return list;
  }, [products, selectedCats, selectedFeatures, query, sort]);

  const withPhotos = useMemo(
    () => filtered.filter((p) => Boolean(getProductImageSrc(p))),
    [filtered]
  );
  const withoutPhotos = useMemo(
    () => filtered.filter((p) => !getProductImageSrc(p)),
    [filtered]
  );

  const perPage = cols === 4 ? 12 : 9;
  const totalPages = Math.max(1, Math.ceil(withPhotos.length / perPage));
  const safePage = Math.min(page, totalPages);
  const pageItems = withPhotos.slice((safePage - 1) * perPage, safePage * perPage);

  const hasFilters =
    selectedCats.length > 0 ||
    selectedFeatures.length > 0 ||
    Boolean(selectedColor) ||
    Boolean(selectedSize) ||
    Boolean(query.trim());

  return (
    <>
      {/* Full-width Shop Hero Banner */}
      <section
        style={{
          background: "var(--stone-2)",
          borderBottom: "1px solid var(--line-soft)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          className="wrap"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 340px), 1fr))",
            alignItems: "center",
            gap: 24,
            minHeight: 220,
            paddingTop: 32,
            paddingBottom: 32,
          }}
        >
          <div className="stack" style={{ gap: 10 }}>
            <nav className="crumbs b-sm" aria-label="Breadcrumb" style={{ padding: 0 }}>
              <Link href="/">Home</Link>/<span style={{ color: "var(--ink)" }}>Shop</span>
            </nav>
            <h1 className="d-lg">Shop</h1>
            <p className="b mut" style={{ maxWidth: "44ch" }}>
              Heavy-duty canvas and PVC products manufactured in Harare and Bulawayo.
            </p>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: 10,
              maxWidth: 520,
              justifySelf: "end",
              width: "100%",
            }}
          >
            {[
              { src: "/img/products/safari-tents.jpeg", alt: "Safari tents" },
              { src: "/img/products/branded-tautliners.jpeg", alt: "Branded tautliners" },
              { src: "/img/products/bakkie-and-smart-covers.jpeg", alt: "Bakkie covers" },
            ].map((item) => (
              <div
                key={item.src}
                style={{
                  aspectRatio: "4 / 3",
                  borderRadius: "var(--radius-xs)",
                  overflow: "hidden",
                  background: "var(--paper)",
                }}
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Two-Column Shop Layout (Sidebar + Grid) */}
      <section className="sec--s paper">
        <div className="wrap">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "minmax(0, 1fr)",
              gap: 32,
            }}
            className="shop-shell"
          >
            <style>{`
              @media (min-width: 960px) {
                .shop-shell {
                  grid-template-columns: 260px minmax(0, 1fr) !important;
                  gap: 44px !important;
                  align-items: start;
                }
                .shop-mobile-toggle { display: none !important; }
                .shop-sidebar { display: grid !important; }
              }
              .shop-grid-2 { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 24px; }
              .shop-grid-3 { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 24px; }
              .shop-grid-4 { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 20px; }
              @media (max-width: 959px) {
                .shop-grid-3, .shop-grid-4 { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; }
              }
              @media (max-width: 520px) {
                .shop-grid-2, .shop-grid-3, .shop-grid-4 { grid-template-columns: 1fr; }
              }
            `}</style>

            {/* Mobile Filter Toggle */}
            <div className="shop-mobile-toggle row" style={{ justifyContent: "space-between" }}>
              <button
                type="button"
                className="ps-btn ps-btn--outline ps-btn--sm"
                onClick={() => setMobileFiltersOpen((v) => !v)}
              >
                <Icon name="menu" size={16} />
                {mobileFiltersOpen ? "Hide filters" : "Filter products"}
              </button>
              <span className="b-sm mut">
                Showing {pageItems.length} of {filtered.length}
              </span>
            </div>

            {/* Left Filter Sidebar */}
            <aside
              className="shop-sidebar"
              aria-label="Product filters"
              style={{
                display: mobileFiltersOpen ? "grid" : "none",
                gap: 24,
                position: "sticky",
                top: 132,
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  paddingBottom: 12,
                  borderBottom: "1px solid var(--line)",
                }}
              >
                <span className="h-sm" style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  Filter
                  {hasFilters && (
                    <span
                      style={{
                        width: 6,
                        height: 6,
                        borderRadius: "50%",
                        background: "var(--ember)",
                        display: "inline-block",
                      }}
                    />
                  )}
                </span>
                {hasFilters && (
                  <button
                    type="button"
                    onClick={clearAll}
                    className="b-sm"
                    style={{
                      background: "none",
                      border: 0,
                      padding: 0,
                      cursor: "pointer",
                      textDecoration: "underline",
                      color: "var(--ink-muted)",
                    }}
                  >
                    Clear All
                  </button>
                )}
              </div>

              {/* Search inside sidebar */}
              <label style={{ position: "relative", display: "block" }}>
                <span className="sr">Search catalogue</span>
                <input
                  type="search"
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setPage(1);
                  }}
                  placeholder="Search products..."
                  className="ps-field__control"
                  style={{ height: 40, paddingLeft: 36, fontSize: 14 }}
                />
                <Icon
                  name="search"
                  size={15}
                  style={{
                    position: "absolute",
                    left: 13,
                    top: "50%",
                    transform: "translateY(-50%)",
                    color: "var(--ink-muted)",
                    pointerEvents: "none",
                  }}
                />
              </label>

              {/* Categories */}
              <div style={{ borderBottom: "1px solid var(--line-soft)", paddingBottom: 18 }}>
                <button
                  type="button"
                  onClick={() => setOpenGroups((g) => ({ ...g, cats: !g.cats }))}
                  style={{
                    width: "100%",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    background: "none",
                    border: 0,
                    padding: "0 0 12px",
                    cursor: "pointer",
                    fontWeight: 600,
                    fontSize: 14,
                  }}
                >
                  <span>Categories</span>
                  <Icon
                    name="chevron-down"
                    size={16}
                    style={{
                      transform: openGroups.cats ? "rotate(180deg)" : "none",
                      transition: "transform 160ms",
                    }}
                  />
                </button>
                {openGroups.cats && (
                  <div style={{ display: "grid", gap: 10 }}>
                    {CATEGORIES.map((c) => {
                      const count = products.filter((p) => p.cats.includes(c)).length;
                      const checked = selectedCats.includes(c);
                      return (
                        <label
                          key={c}
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: 10,
                            fontSize: 14,
                            cursor: "pointer",
                            color: checked ? "var(--ink)" : "var(--ink-muted)",
                            fontWeight: checked ? 500 : 400,
                          }}
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleCat(c)}
                            style={{
                              width: 16,
                              height: 16,
                              accentColor: "var(--army-green)",
                              cursor: "pointer",
                            }}
                          />
                          <span style={{ flex: 1 }}>{c}</span>
                          <span style={{ fontSize: 12, color: "var(--ink-muted)" }}>({count})</span>
                        </label>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Colours */}
              <div style={{ borderBottom: "1px solid var(--line-soft)", paddingBottom: 18 }}>
                <button
                  type="button"
                  onClick={() => setOpenGroups((g) => ({ ...g, colors: !g.colors }))}
                  style={{
                    width: "100%",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    background: "none",
                    border: 0,
                    padding: "0 0 12px",
                    cursor: "pointer",
                    fontWeight: 600,
                    fontSize: 14,
                  }}
                >
                  <span>Colours</span>
                  <Icon
                    name="chevron-down"
                    size={16}
                    style={{
                      transform: openGroups.colors ? "rotate(180deg)" : "none",
                      transition: "transform 160ms",
                    }}
                  />
                </button>
                {openGroups.colors && (
                  <div style={{ display: "grid", gap: 10 }}>
                    {COLOR_OPTIONS.map((col) => {
                      const on = selectedColor === col.name;
                      return (
                        <button
                          key={col.name}
                          type="button"
                          onClick={() => setSelectedColor(on ? null : col.name)}
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: 10,
                            background: "none",
                            border: 0,
                            padding: 0,
                            cursor: "pointer",
                            fontSize: 14,
                            color: on ? "var(--ink)" : "var(--ink-muted)",
                            fontWeight: on ? 600 : 400,
                          }}
                        >
                          <span
                            style={{
                              width: 16,
                              height: 16,
                              borderRadius: "50%",
                              background: col.hex,
                              border: on ? "2px solid var(--army-green-900)" : "1px solid var(--line)",
                              display: "inline-block",
                              boxShadow: on ? "0 0 0 2px var(--paper) inset" : "none",
                            }}
                          />
                          <span>{col.name}</span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Size */}
              <div style={{ borderBottom: "1px solid var(--line-soft)", paddingBottom: 18 }}>
                <button
                  type="button"
                  onClick={() => setOpenGroups((g) => ({ ...g, sizes: !g.sizes }))}
                  style={{
                    width: "100%",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    background: "none",
                    border: 0,
                    padding: "0 0 12px",
                    cursor: "pointer",
                    fontWeight: 600,
                    fontSize: 14,
                  }}
                >
                  <span>Size &amp; Fit</span>
                  <Icon
                    name="chevron-down"
                    size={16}
                    style={{
                      transform: openGroups.sizes ? "rotate(180deg)" : "none",
                      transition: "transform 160ms",
                    }}
                  />
                </button>
                {openGroups.sizes && (
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                    {SIZE_OPTIONS.map((sz) => {
                      const on = selectedSize === sz;
                      return (
                        <button
                          key={sz}
                          type="button"
                          onClick={() => setSelectedSize(on ? null : sz)}
                          style={{
                            padding: "6px 12px",
                            borderRadius: "var(--radius-xs)",
                            border: on ? "1px solid var(--ink)" : "1px solid var(--line)",
                            background: on ? "var(--ink)" : "var(--paper)",
                            color: on ? "var(--paper)" : "var(--ink)",
                            fontSize: 13,
                            fontWeight: 500,
                            cursor: "pointer",
                          }}
                        >
                          {sz}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Specifications */}
              <div>
                <button
                  type="button"
                  onClick={() => setOpenGroups((g) => ({ ...g, features: !g.features }))}
                  style={{
                    width: "100%",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    background: "none",
                    border: 0,
                    padding: "0 0 12px",
                    cursor: "pointer",
                    fontWeight: 600,
                    fontSize: 14,
                  }}
                >
                  <span>Specification</span>
                  <Icon
                    name="chevron-down"
                    size={16}
                    style={{
                      transform: openGroups.features ? "rotate(180deg)" : "none",
                      transition: "transform 160ms",
                    }}
                  />
                </button>
                {openGroups.features && (
                  <div style={{ display: "grid", gap: 10 }}>
                    {FEATURE_OPTIONS.map((f) => {
                      const checked = selectedFeatures.includes(f.key);
                      return (
                        <label
                          key={f.key}
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: 10,
                            fontSize: 14,
                            cursor: "pointer",
                            color: checked ? "var(--ink)" : "var(--ink-muted)",
                            fontWeight: checked ? 500 : 400,
                          }}
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleFeature(f.key)}
                            style={{
                              width: 16,
                              height: 16,
                              accentColor: "var(--army-green)",
                              cursor: "pointer",
                            }}
                          />
                          <span>{f.label}</span>
                        </label>
                      );
                    })}
                  </div>
                )}
              </div>
            </aside>

            {/* Right Product Grid Area */}
            <div style={{ display: "grid", gap: 20 }}>
              {/* Top Sort & View Bar */}
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 12,
                  paddingBottom: 14,
                  borderBottom: "1px solid var(--line-soft)",
                }}
              >
                <p className="b-sm mut" style={{ margin: 0 }}>
                  Showing {withPhotos.length === 0 ? 0 : (safePage - 1) * perPage + 1}–
                  {Math.min(safePage * perPage, withPhotos.length)} of {withPhotos.length} products
                  {withoutPhotos.length > 0 ? ` (+ ${withoutPhotos.length} more in our range below)` : ""}
                </p>

                <div className="row" style={{ gap: 12 }}>
                  <label style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <span className="sr">Sort products</span>
                    <select
                      value={sort}
                      onChange={(e) => setSort(e.target.value as SortMode)}
                      style={{
                        border: "1px solid var(--line)",
                        borderRadius: "var(--radius-xs)",
                        padding: "6px 12px",
                        fontSize: 13,
                        background: "var(--paper)",
                        color: "var(--ink)",
                        cursor: "pointer",
                      }}
                    >
                      <option value="photos">Default Sorting</option>
                      <option value="az">Name: A to Z</option>
                      <option value="za">Name: Z to A</option>
                    </select>
                  </label>

                  <div className="row hide-t" style={{ gap: 4 }} role="group" aria-label="Grid columns">
                    {([2, 3, 4] as const).map((n) => (
                      <button
                        key={n}
                        type="button"
                        onClick={() => {
                          setCols(n);
                          setPage(1);
                        }}
                        aria-label={`${n} columns`}
                        aria-pressed={cols === n}
                        style={{
                          width: 32,
                          height: 32,
                          borderRadius: "var(--radius-xs)",
                          border: cols === n ? "1px solid var(--ink)" : "1px solid var(--line)",
                          background: cols === n ? "var(--stone)" : "var(--paper)",
                          color: "var(--ink)",
                          fontSize: 12,
                          fontWeight: 600,
                          cursor: "pointer",
                        }}
                      >
                        {n}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Active Filter Chips */}
              {hasFilters && (
                <div className="row" style={{ gap: 8, alignItems: "center" }}>
                  <span className="b-sm mut">Your Filter:</span>
                  {selectedCats.map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => toggleCat(c)}
                      className="chip"
                      style={{ display: "inline-flex", alignItems: "center", gap: 6, cursor: "pointer" }}
                    >
                      {c} <Icon name="x" size={12} />
                    </button>
                  ))}
                  {selectedFeatures.map((f) => (
                    <button
                      key={f}
                      type="button"
                      onClick={() => toggleFeature(f)}
                      className="chip"
                      style={{ display: "inline-flex", alignItems: "center", gap: 6, cursor: "pointer" }}
                    >
                      {FEATURE_OPTIONS.find((x) => x.key === f)?.label || f} <Icon name="x" size={12} />
                    </button>
                  ))}
                  {selectedColor && (
                    <button
                      type="button"
                      onClick={() => setSelectedColor(null)}
                      className="chip"
                      style={{ display: "inline-flex", alignItems: "center", gap: 6, cursor: "pointer" }}
                    >
                      {selectedColor} <Icon name="x" size={12} />
                    </button>
                  )}
                  {selectedSize && (
                    <button
                      type="button"
                      onClick={() => setSelectedSize(null)}
                      className="chip"
                      style={{ display: "inline-flex", alignItems: "center", gap: 6, cursor: "pointer" }}
                    >
                      {selectedSize} <Icon name="x" size={12} />
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={clearAll}
                    className="b-sm"
                    style={{
                      background: "none",
                      border: 0,
                      textDecoration: "underline",
                      cursor: "pointer",
                      fontWeight: 500,
                    }}
                  >
                    Clear All
                  </button>
                </div>
              )}

              {/* Clean Product Card Grid */}
              {pageItems.length > 0 ? (
                <div className={`shop-grid-${cols}`}>
                  {pageItems.map((p) => {
                    const imgSrc = getProductImageSrc(p);
                    return (
                      <Link
                        key={p.slug}
                        href={`/products/${p.slug}`}
                        style={{ display: "grid", gap: 10, alignContent: "start" }}
                      >
                        <div
                          className="tile__img"
                          style={{
                            borderRadius: "var(--radius-xs)",
                            background: "var(--stone)",
                            aspectRatio: "4 / 3",
                            padding: 10,
                          }}
                        >
                          <DriveImage
                            localPhoto={p.photo}
                            remoteUrl={p.rawDriveUrl || p.remoteImageUrl}
                            alt={p.name}
                            fallbackIcon={p.icon || "package"}
                            loading="lazy"
                            style={{ width: "100%", height: "100%", objectFit: "contain" }}
                          />
                          {p.badge && (
                            <span className={`ps-badge ps-badge--${p.badge[0]} ps-on-photo`}>
                              <Icon name={p.badge[1]} size={13} />
                              {p.badge[2]}
                            </span>
                          )}
                        </div>
                        <div style={{ display: "grid", gap: 4 }}>
                          <h3 className="tile__name" style={{ fontSize: 15 }}>
                            {p.name}
                          </h3>
                          <p className="b-sm mut" style={{ fontSize: 13 }}>
                            Price on quote · {p.cats[0]}
                          </p>
                          <div style={{ display: "flex", gap: 6, marginTop: 4 }} aria-hidden="true">
                            {COLOR_OPTIONS.slice(0, 3).map((c) => (
                              <span
                                key={c.name}
                                style={{
                                  width: 11,
                                  height: 11,
                                  borderRadius: "50%",
                                  background: c.hex,
                                  border: "1px solid var(--line)",
                                }}
                              />
                            ))}
                          </div>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              ) : (
                <div
                  style={{
                    padding: 48,
                    textAlign: "center",
                    border: "1px solid var(--line)",
                    borderRadius: "var(--radius-md)",
                    background: "var(--stone)",
                  }}
                >
                  <p className="h-md">No matching products found</p>
                  <p className="b mut" style={{ marginTop: 8 }}>
                    Try clearing a filter or searching with another keyword.
                  </p>
                  <button
                    type="button"
                    className="ps-btn ps-btn--ink ps-btn--sm"
                    style={{ marginTop: 18 }}
                    onClick={clearAll}
                  >
                    Reset filters
                  </button>
                </div>
              )}

              {/* Pagination */}
              {totalPages > 1 && (
                <nav
                  aria-label="Shop pagination"
                  style={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    gap: 8,
                    marginTop: 24,
                  }}
                >
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => {
                        setPage(n);
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }}
                      aria-current={safePage === n ? "page" : undefined}
                      style={{
                        width: 38,
                        height: 38,
                        borderRadius: "50%",
                        border: safePage === n ? "1px solid var(--ink)" : "1px solid transparent",
                        background: safePage === n ? "var(--ink)" : "transparent",
                        color: safePage === n ? "var(--paper)" : "var(--ink-muted)",
                        fontWeight: 500,
                        fontSize: 14,
                        cursor: "pointer",
                      }}
                    >
                      {n}
                    </button>
                  ))}
                  {safePage < totalPages && (
                    <button
                      type="button"
                      aria-label="Next page"
                      onClick={() => {
                        setPage((p) => Math.min(totalPages, p + 1));
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }}
                      style={{
                        width: 38,
                        height: 38,
                        borderRadius: "50%",
                        border: "1px solid var(--line)",
                        background: "var(--paper)",
                        color: "var(--ink)",
                        display: "inline-grid",
                        placeItems: "center",
                        cursor: "pointer",
                      }}
                    >
                      <Icon name="arrow-right" size={16} />
                    </button>
                  )}
                </nav>
              )}

              {/* Separate section below for products without photos (matching original site) */}
              {withoutPhotos.length > 0 && (
                <div
                  style={{
                    marginTop: 32,
                    paddingTop: 32,
                    borderTop: "1px solid var(--line)",
                    display: "grid",
                    gap: 16,
                  }}
                >
                  <div className="stack" style={{ gap: 6 }}>
                    <h2 className="h-lg">More in our range</h2>
                    <p className="b-sm mut">
                      Additional canvas and PVC products available to order from our Harare and
                      Bulawayo factories. Photos coming soon—request a quote or specification
                      sheet anytime.
                    </p>
                  </div>
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
                      gap: 14,
                    }}
                  >
                    {withoutPhotos.map((p) => (
                      <Link
                        key={p.slug}
                        href={`/products/${p.slug}`}
                        style={{
                          padding: "18px 20px",
                          borderRadius: "var(--radius-xs)",
                          border: "1px solid var(--line)",
                          background: "var(--stone)",
                          display: "grid",
                          gap: 8,
                          alignContent: "space-between",
                        }}
                      >
                        <div style={{ display: "grid", gap: 6 }}>
                          <div
                            style={{
                              display: "flex",
                              justifyContent: "space-between",
                              alignItems: "center",
                              gap: 8,
                            }}
                          >
                            <h3 className="h-sm">{p.name}</h3>
                            <Icon name={p.icon || "package"} size={18} />
                          </div>
                          <p className="cap mut">{p.cats.join(" · ")}</p>
                          {p.short && (
                            <p
                              className="b-sm mut"
                              style={{
                                display: "-webkit-box",
                                WebkitLineClamp: 2,
                                WebkitBoxOrient: "vertical",
                                overflow: "hidden",
                              }}
                            >
                              {p.short}
                            </p>
                          )}
                        </div>
                        <span className="lnk" style={{ justifySelf: "start", fontSize: 13 }}>
                          View &amp; get a quote <Icon name="arrow-right" size={14} />
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
