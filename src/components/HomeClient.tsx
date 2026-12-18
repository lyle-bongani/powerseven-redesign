"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { Icon } from "./Icon";
import { StampBadge } from "./StampBadge";
import { CompareSlider } from "./CompareSlider";
import { ProductCard } from "./ProductCard";
import { STATIC_PRODUCTS } from "@/lib/products";
import { BLOG_POSTS } from "@/data/blog";

const CORE_LINES = [
  {
    title: "Tents",
    description:
      "Safari, cottage, bow, marquee, and rapid-deployment relief tents built from heavy-duty canvas and PVC.",
    href: "/shop?cat=Tents",
    image: "/img/products/safari-tents.jpeg",
    alt: "Power Seven Safari Tent",
  },
  {
    title: "Tarpaulins",
    description:
      "Weather-resistant PVC and canvas tarpaulins engineered for transport, agriculture, and industrial storage.",
    href: "/shop?cat=Transport+%26+Covering",
    image: "/img/products/pvc-tarpaulins.jpeg",
    alt: "Power Seven heavy-duty PVC Tarpaulins",
  },
  {
    title: "Bakkie (Tonneau) Covers",
    description:
      "Custom-fitted bakkie covers, smart covers, and canvas canopies made to measure for Zimbabwean roads.",
    href: "/products/bakkie-and-smart-covers",
    image: "/img/products/bakkie-and-smart-covers.jpeg",
    alt: "Power Seven Bakkie and Smart Cover",
  },
  {
    title: "Rainwear",
    description:
      "Industrial rainwear and heavy-duty protective suits designed for mining, farming, and outdoor crews.",
    href: "/shop?cat=Mining+%26+Industrial",
    image: "/img/products/rainwear.png",
    alt: "Power Seven Industrial Rainwear",
  },
  {
    title: "Shaft Sinking Suits",
    description:
      "Rugged underground mining protection manufactured to exacting safety and durability standards.",
    href: "/products/shaft-sinking-suits",
    image: "/img/products/shaft-sinking-suits.jpeg",
    alt: "Power Seven Shaft Sinking Suits",
  },
];

const RELIEF_GALLERY = [
  {
    id: "relief-1",
    image: "/img/relief-tent-olive.jpg",
    title: "Emergency Relief Tent",
  },
  {
    id: "relief-2",
    image: "/img/relief-tent-white.jpg",
    title: "Disaster Response Shelter",
  },
  {
    id: "relief-3",
    image: "/img/relief-tent-blue.webp",
    title: "Humanitarian Aid Tent",
  },
  {
    id: "relief-4",
    image: "/img/relief-tent-khaki.webp",
    title: "Field Hospital Tent",
  },
];

const TAB_SLUGS = {
  featured: [
    "branded-tautliners",
    "safari-tents",
    "bakkie-and-smart-covers",
    "vaccination-tents",
  ],
  tents: ["safari-tents", "cottage-tents", "vaccination-tents", "branded-tents"],
  covers: [
    "branded-tautliners",
    "plain-tautliners",
    "boat-covers",
    "bakkie-and-smart-covers",
  ],
} as const;

type TabKey = keyof typeof TAB_SLUGS;

const QUOTES = [
  {
    text: "Exceptional quality and timely delivery, every time!",
    author: "John S, Gweru",
  },
  {
    text: "Power Seven's products never fail to impress with their durability.",
    author: "Sarah L, Bulawayo",
  },
  {
    text: "Reliable, professional, and a pleasure to work with!",
    author: "David M, Harare",
  },
];

export function HomeClient() {
  const [tab, setTab] = useState<TabKey>("featured");
  const [activeLineIdx, setActiveLineIdx] = useState(0);
  const [reliefIdx, setReliefIdx] = useState(0);
  const [quoteIdx, setQuoteIdx] = useState(0);
  const quotesRef = useRef<HTMLDivElement>(null);

  const activeLine = CORE_LINES[activeLineIdx];

  const bySlug = new Map(STATIC_PRODUCTS.map((p) => [p.slug, p]));
  const activeProducts = TAB_SLUGS[tab]
    .map((s) => bySlug.get(s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const goQuote = (next: number) => {
    const idx = (next + QUOTES.length) % QUOTES.length;
    setQuoteIdx(idx);
    const box = quotesRef.current;
    if (box) {
      const items = box.querySelectorAll<HTMLElement>(".q");
      if (items[idx] && items[0]) {
        box.scrollTo({
          left: items[idx].offsetLeft - items[0].offsetLeft,
          behavior: "smooth",
        });
      }
    }
  };

  const leadPost = BLOG_POSTS[0];
  const sidePosts = BLOG_POSTS.slice(1);
  const activeRelief = RELIEF_GALLERY[reliefIdx];

  return (
    <>
      {/* 1. HERO (Single full-bleed bespoke editorial photograph) */}
      <section
        style={{
          position: "relative",
          minHeight: "clamp(560px, calc(100dvh - 114px), 880px)",
          overflow: "hidden",
          display: "flex",
          alignItems: "flex-end",
          background: "var(--army-green-900)",
        }}
      >
        <img
          src="/img/hero-psc-custom.jpg"
          alt="Power Seven Canvas olive safari tent and overland utility truck canopy in the Zimbabwean bushveld at golden hour"
          loading="eager"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center",
          }}
        />
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(95deg, rgba(17,19,48,0.88) 0%, rgba(17,19,48,0.54) 48%, rgba(17,19,48,0.14) 100%), linear-gradient(180deg, rgba(17,19,48,0.15) 0%, rgba(17,19,48,0.72) 100%)",
            pointerEvents: "none",
          }}
        />
        <div
          className="wrap"
          style={{
            position: "relative",
            zIndex: 2,
            width: "100%",
            paddingTop: "clamp(48px, 6cqi, 96px)",
            paddingBottom: "clamp(40px, 5cqi, 72px)",
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
            gap: 24,
            flexWrap: "wrap",
          }}
        >
          <div
            className="rv"
            style={{
              color: "var(--paper)",
              display: "grid",
              gap: 20,
              maxWidth: 720,
            }}
          >
            <h1 className="d-xl">Power in Every Product. Built to Last.</h1>
            <p className="b-lg" style={{ maxWidth: "42ch", color: "#ffffffe0" }}>
              From tents and covers to industrial solutions. Strength and durability you can count
              on.
            </p>
            <div className="row">
              <Link className="ps-btn ps-btn--light" href="/shop">
                Shop now <Icon name="arrow-right" size={16} />
              </Link>
              <Link className="ps-btn ps-btn--ghost" href="/contact">
                Request a quote
              </Link>
            </div>
          </div>
          <div className="hide-t" style={{ flexShrink: 0 }}>
            <img
              src="/img/sango-tough-white.png"
              alt="Sango Tough — Built to Endure. Made for Adventure."
              style={{
                height: 118,
                width: "auto",
                filter: "drop-shadow(0 8px 24px rgba(0,0,0,0.48))",
              }}
            />
          </div>
        </div>
      </section>

      <div className="ps-marquee" aria-hidden="true">
        <div className="ps-marquee__track">
          {[0, 1].map((dup) => (
            <div key={dup} style={{ display: "contents" }}>
              <span className="ps-marquee__item">
                Built to last<span className="ps-marquee__dot" />
              </span>
              <span className="ps-marquee__item">
                Canvas &amp; PVC since 2002<span className="ps-marquee__dot" />
              </span>
              <span className="ps-marquee__item">
                Made in Bulawayo &amp; Harare<span className="ps-marquee__dot" />
              </span>
              <span className="ps-marquee__item">
                Ample stock, swift turnaround<span className="ps-marquee__dot" />
              </span>
              <span className="ps-marquee__item">
                We&apos;ll beat any lower price<span className="ps-marquee__dot" />
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* 2. OUR PRODUCTS (Minimalist Editorial Peeking Slider) */}
      <section className="sec paper" style={{ overflow: "hidden" }}>
        <div className="wrap">
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-end",
              flexWrap: "wrap",
              gap: 16,
              marginBottom: "clamp(28px, 3.6cqi, 48px)",
            }}
          >
            <div className="stack" style={{ gap: 8 }}>
              <h2 className="h-lg" style={{ color: "var(--logo-navy)" }}>
                Our Products
              </h2>
              <p className="b mut" style={{ maxWidth: "48ch" }}>
                The leading provider of top-quality canvas and PVC products in Zimbabwe.
              </p>
            </div>
            <Link className="ps-btn ps-btn--outline ps-btn--sm" href="/shop">
              View all products <Icon name="arrow-right" size={15} />
            </Link>
          </div>

          <style>{`
            .prod-slider-grid {
              display: grid;
              grid-template-columns: minmax(0, 1fr);
              gap: 32px;
              align-items: center;
            }
            @media (min-width: 900px) {
              .prod-slider-grid {
                grid-template-columns: minmax(280px, 0.85fr) minmax(0, 1.35fr);
                gap: clamp(32px, 5cqi, 72px);
              }
            }
          `}</style>

          <div className="prod-slider-grid rv">
            {/* Left: Active Product Line Title, Copy & CTA */}
            <div style={{ display: "grid", gap: 18, alignContent: "center" }}>
              <h3
                key={activeLine.title}
                className="d-md"
                style={{ fontWeight: 700, letterSpacing: "-0.035em" }}
              >
                {activeLine.title}
              </h3>
              <p className="b-lg mut" style={{ maxWidth: "34ch" }}>
                {activeLine.description}
              </p>
              <div className="row" style={{ marginTop: 6, gap: 14 }}>
                <Link className="ps-btn ps-btn--accent" href={activeLine.href}>
                  View in shop <Icon name="arrow-right" size={16} />
                </Link>
              </div>
              <p className="cap mut" style={{ marginTop: 8, maxWidth: "36ch" }}>
                Manufactured in our Bulawayo and Harare factories for transport, events,
                agriculture, mining, and humanitarian relief.
              </p>
            </div>

            {/* Right: Minimal Numeric Controls + Horizontal Peeking Cards */}
            <div style={{ display: "grid", gap: 20, minWidth: 0 }}>
              {/* Top Pagination: ← 01 02 03 04 05 → */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                }}
                aria-label="Product showcase navigation"
              >
                <button
                  type="button"
                  aria-label="Previous product"
                  onClick={() =>
                    setActiveLineIdx((i) => (i - 1 + CORE_LINES.length) % CORE_LINES.length)
                  }
                  style={{
                    width: 34,
                    height: 34,
                    borderRadius: "var(--radius-xs)",
                    border: "1px solid transparent",
                    background: "transparent",
                    color: "var(--ink)",
                    display: "inline-grid",
                    placeItems: "center",
                    cursor: "pointer",
                  }}
                >
                  <Icon name="chevron-left" size={18} />
                </button>

                {CORE_LINES.map((line, idx) => {
                  const selected = idx === activeLineIdx;
                  return (
                    <button
                      key={line.title}
                      type="button"
                      onClick={() => setActiveLineIdx(idx)}
                      aria-label={`Show ${line.title}`}
                      aria-current={selected ? "true" : undefined}
                      style={{
                        minWidth: 34,
                        height: 34,
                        padding: "0 8px",
                        borderRadius: "var(--radius-xs)",
                        border: selected
                          ? "1px solid var(--logo-navy)"
                          : "1px solid transparent",
                        background: selected ? "var(--stone-2)" : "transparent",
                        color: selected ? "var(--logo-navy)" : "var(--ink-muted)",
                        fontSize: 13,
                        fontWeight: selected ? 600 : 400,
                        cursor: "pointer",
                      }}
                    >
                      {String(idx + 1).padStart(2, "0")}
                    </button>
                  );
                })}

                <button
                  type="button"
                  aria-label="Next product"
                  onClick={() => setActiveLineIdx((i) => (i + 1) % CORE_LINES.length)}
                  style={{
                    width: 34,
                    height: 34,
                    borderRadius: "var(--radius-xs)",
                    border: "1px solid transparent",
                    background: "transparent",
                    color: "var(--ink)",
                    display: "inline-grid",
                    placeItems: "center",
                    cursor: "pointer",
                  }}
                >
                  <Icon name="chevron-right" size={18} />
                </button>
              </div>

              {/* Peeking Horizontal Track */}
              <div style={{ overflow: "hidden", marginRight: "-32px", paddingRight: "32px" }}>
                <div
                  style={{
                    display: "flex",
                    gap: 20,
                    transform: `translateX(calc(-${activeLineIdx} * (min(310px, 76%) + 20px)))`,
                    transition: "transform 480ms cubic-bezier(0.22, 1, 0.36, 1)",
                  }}
                >
                  {CORE_LINES.map((line, idx) => {
                    const isActive = idx === activeLineIdx;
                    return (
                      <div
                        key={line.title}
                        onClick={() => setActiveLineIdx(idx)}
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            setActiveLineIdx(idx);
                          }
                        }}
                        style={{
                          flex: "0 0 min(310px, 76%)",
                          cursor: "pointer",
                          display: "grid",
                          gap: 10,
                          opacity: isActive ? 1 : 0.78,
                          transition: "opacity 280ms ease",
                        }}
                      >
                        <div
                          style={{
                            position: "relative",
                            aspectRatio: "1 / 1",
                            background: "var(--stone)",
                            borderRadius: "var(--radius-xs)",
                            border: isActive
                              ? "2px solid var(--logo-navy)"
                              : "1px solid var(--line-soft)",
                            overflow: "hidden",
                            padding: 14,
                          }}
                        >
                          <img
                            src={line.image}
                            alt={line.alt}
                            loading="lazy"
                            style={{
                              width: "100%",
                              height: "100%",
                              objectFit: "contain",
                            }}
                          />
                        </div>
                        <div
                          style={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            gap: 8,
                          }}
                        >
                          <span
                            style={{
                              fontSize: 14,
                              fontWeight: isActive ? 600 : 500,
                              color: isActive ? "var(--logo-navy)" : "var(--ink)",
                            }}
                          >
                            {line.title}
                          </span>
                          <span className="cap mut">
                            {String(idx + 1).padStart(2, "0")}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. ABOUT PSC CANVAS & PVC (Original Section 3) */}
      <section className="sec deep">
        <div className="wrap">
          <div className="ed" style={{ paddingTop: 0, alignItems: "start" }}>
            <div className="ed__l rv">
              <h2 className="d-md caps">About PSC Canvas &amp; PVC · Harare, Zimbabwe</h2>
              <Link className="lnk" href="/about" style={{ justifySelf: "start" }}>
                About Power Seven <Icon name="arrow-right" size={16} />
              </Link>
              <Link
                className="edimg"
                href="/about"
                style={{
                  display: "block",
                  marginTop: 12,
                  aspectRatio: "16 / 10",
                  borderRadius: "var(--radius-xs)",
                }}
              >
                <img
                  src="/img/home-about-hero.jpg"
                  alt="Power Seven Canvas & PVC large-format manufacturing"
                  loading="lazy"
                />
                <span className="edimg__cap">
                  Printed and manufactured in house <Icon name="arrow-up-right" size={16} />
                </span>
              </Link>
            </div>
            <div className="ed__r rv">
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 16,
                  padding: "14px 20px",
                  borderRadius: "var(--radius-md)",
                  border: "1px solid rgba(255,255,255,0.14)",
                  background: "rgba(255,255,255,0.04)",
                  marginBottom: 8,
                  width: "fit-content",
                }}
              >
                <img
                  src="/img/sango-tough-white.png"
                  alt="Sango Tough — Built to Endure. Made for Adventure."
                  style={{ height: 58, width: "auto" }}
                />
                <div style={{ display: "grid", gap: 2 }}>
                  <span style={{ fontSize: 13, fontWeight: 600, color: "var(--paper)" }}>
                    Sango Tough by Power Seven
                  </span>
                  <span style={{ fontSize: 12, color: "var(--army-green-200)" }}>
                    Built to endure. Made for adventure.
                  </span>
                </div>
              </div>
              <p className="b-lg mut">
                For over two decades, Power Seven Canvas and Industrial has been Zimbabwe&apos;s
                go-to source for high-quality canvas and PVC. We offer durable tents,
                weather-resistant tarpaulins, custom bakkie covers, shaft sinking suits, and more
                for events, industry, and everyday use.
              </p>
              <p className="b-lg mut">
                We serve both businesses and individuals with ISO-certified quality from our
                advanced factories. Whatever you need, event tents, industrial solutions, or
                reliable rainwear, we&apos;re your trusted partner. Get in touch and experience
                the Power Seven difference.
              </p>
              <p className="b-lg mut">
                Power Seven Investments was first established in Bulawayo in 2002 and opened a
                second factory unit in Harare in 2012.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. OUR PRODUCT RANGE (Original Section 4) */}
      <section className="sec">
        <div className="wrap">
          <div className="railhead">
            <div className="tabs" role="tablist" aria-label="Our Product Range">
              {(["featured", "tents", "covers"] as TabKey[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  className="tab"
                  role="tab"
                  aria-selected={tab === key}
                  onClick={() => setTab(key)}
                >
                  {key.charAt(0).toUpperCase() + key.slice(1)}
                </button>
              ))}
            </div>
            <Link className="lnk" href="/shop">
              View full shop ({STATIC_PRODUCTS.length} products) <Icon name="arrow-right" size={16} />
            </Link>
          </div>
          <div className="tiles" role="tabpanel">
            {activeProducts.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </div>
      </section>

      <div className="panels">
        <Link className="panel rv" href="/shop?cat=Tents">
          <img src="/img/safari-tent-savanna.jpg" alt="Safari tents" loading="lazy" />
          <span className="panel__v">tents</span>
          <span className="panel__b">
            <span className="ps-btn ps-btn--light ps-btn--sm">Shop tents</span>
            <span className="panel__n">8 products</span>
          </span>
        </Link>
        <Link className="panel rv" href="/shop?cat=Transport+%26+Covering">
          <img src="/img/truck-plain-tautliner.webp" alt="Transport covers" loading="lazy" />
          <span className="panel__v">covers</span>
          <span className="panel__b">
            <span className="ps-btn ps-btn--light ps-btn--sm">Shop covers</span>
            <span className="panel__n">7 products</span>
          </span>
        </Link>
        <Link className="panel rv" href="/shop?cat=Outdoor+%26+Leisure">
          <img src="/img/camping-tent-dusk.webp" alt="Outdoor camping gear" loading="lazy" />
          <span className="panel__v">outdoor</span>
          <span className="panel__b">
            <span className="ps-btn ps-btn--light ps-btn--sm">Shop outdoor</span>
            <span className="panel__n">11 products</span>
          </span>
        </Link>
      </div>
      <div
        className="panels"
        style={{
          gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 340px), 1fr))",
          borderTop: "1px solid var(--paper)",
        }}
      >
        <Link className="panel rv" href="/shop?cat=Farming" style={{ minHeight: 340 }}>
          <img src="/img/products/stack-covers.jpeg" alt="Farming covers and rainwear" loading="lazy" />
          <span className="panel__v">farming</span>
          <span className="panel__b">
            <span className="ps-btn ps-btn--light ps-btn--sm">Shop farming</span>
            <span className="panel__n">4 products</span>
          </span>
        </Link>
        <Link
          className="panel rv"
          href="/shop?cat=Mining+%26+Industrial"
          style={{ minHeight: 340 }}
        >
          <img
            src="/img/products/shaft-sinking-suits.jpeg"
            alt="Mining and industrial protective wear"
            loading="lazy"
          />
          <span className="panel__v">mining</span>
          <span className="panel__b">
            <span className="ps-btn ps-btn--light ps-btn--sm">Shop mining &amp; industrial</span>
            <span className="panel__n">4 products</span>
          </span>
        </Link>
      </div>

      {/* 5. RELIEF & EMERGENCY TENTS (Original Section 5 — Interactive 4-photo showcase) */}
      <section className="sec deep">
        <div className="wrap">
          <div className="railhead rv">
            <div className="stack" style={{ gap: 10 }}>
              <h2 className="d-md">Relief &amp; Emergency Tents</h2>
              <p className="b-lg mut" style={{ maxWidth: "52ch" }}>
                Trusted by humanitarian organizations across Africa, for disaster response,
                refugee camps, and emergency situations.
              </p>
            </div>
            <div className="row">
              <Link className="ps-btn ps-btn--light" href="/relief-tents">
                View relief tents in shop <Icon name="arrow-right" size={16} />
              </Link>
              <a
                className="ps-btn ps-btn--ghost"
                href="https://wa.me/263783836348"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icon name="message-circle" size={16} /> WhatsApp us
              </a>
            </div>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 360px), 1fr))",
              gap: 24,
              alignItems: "stretch",
            }}
          >
            <div
              className="rv"
              style={{
                position: "relative",
                borderRadius: "var(--radius-xs)",
                overflow: "hidden",
                minHeight: 360,
                background: "var(--army-green-800)",
              }}
            >
              <img
                src={activeRelief.image}
                alt={activeRelief.title}
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
              <span
                className="ps-badge ps-badge--relief ps-on-photo"
                style={{ bottom: 16, top: "auto" }}
              >
                <Icon name="life-buoy" size={14} />
                {activeRelief.title}
              </span>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 16,
              }}
            >
              {RELIEF_GALLERY.map((item, idx) => {
                const selected = idx === reliefIdx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setReliefIdx(idx)}
                    aria-pressed={selected}
                    style={{
                      position: "relative",
                      padding: 0,
                      border: selected ? "2px solid var(--amber)" : "1px solid #ffffff26",
                      borderRadius: "var(--radius-xs)",
                      overflow: "hidden",
                      cursor: "pointer",
                      background: "var(--army-green-800)",
                      aspectRatio: "4 / 3",
                      textAlign: "left",
                    }}
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        opacity: selected ? 1 : 0.78,
                      }}
                    />
                    <span
                      style={{
                        position: "absolute",
                        inset: "auto 0 0 0",
                        padding: "10px 12px",
                        background: "linear-gradient(180deg, transparent, #111330e6)",
                        color: "var(--paper)",
                        fontSize: 13,
                        fontWeight: 500,
                      }}
                    >
                      {item.title}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 6. TRUCK BRANDING SOLUTIONS (Original Section 6 — TWO-WAY Compare Slider!) */}
      <section className="sec paper">
        <div className="wrap">
          <div className="sechead rv">
            <h2 className="d-md">Truck Branding Solutions</h2>
            <p className="b-lg mut">
              Drag the slider to compare the original with any of our premium branding options.
            </p>
          </div>

          <CompareSlider wide showToggle />

          <div className="pts pts--3" style={{ marginTop: 40 }}>
            <div className="pt rv">
              <Icon name="shield-check" size={24} />
              <h3 className="h-sm">Premium 900gsm PVC</h3>
              <p className="b-sm mut">
                Engineered for superior strength, durability, and long-term performance in
                demanding transport conditions.
              </p>
            </div>
            <div className="pt rv">
              <Icon name="sun" size={24} />
              <h3 className="h-sm">UV Glaze Coating</h3>
              <p className="b-sm mut">
                Prevents color fading, cracking, and material degradation, while keeping a
                professional branded appearance.
              </p>
            </div>
            <div className="pt rv">
              <Icon name="layers" size={24} />
              <h3 className="h-sm">Defender Mesh</h3>
              <p className="b-sm mut">
                Internal mesh reinforcement with heavy-duty buckles and tensioning systems to
                secure cargo throughout transit.
              </p>
            </div>
          </div>

          <div className="row" style={{ marginTop: 32 }}>
            <Link
              className="ps-btn ps-btn--accent"
              href="/contact?subject=Request+a+Quote&product=Branded+Tautliners"
            >
              <Icon name="file-text" size={16} /> Request a quote
            </Link>
            <Link className="ps-btn ps-btn--line" href="/truck-branding">
              Explore truck branding <Icon name="arrow-right" size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* 7. TESTIMONIALS & CALL BACK REQUEST (Original Section 7) */}
      <section className="sec">
        <div className="wrap">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 380px), 1fr))",
              gap: "clamp(24px, 4cqi, 56px)",
              alignItems: "center",
            }}
          >
            <div
              className="deep rv"
              style={{
                padding: "clamp(28px, 4cqi, 48px)",
                borderRadius: "var(--radius-md)",
                display: "grid",
                gap: 16,
              }}
            >
              <h2 className="h-lg">You can request for call back, we will call!</h2>
              <p className="b mut">
                Would you like to speak with us directly? Request a call back and we&apos;ll reach
                out to you soon.
              </p>
              <div className="row" style={{ marginTop: 8 }}>
                <Link
                  className="ps-btn ps-btn--accent"
                  href="/contact?subject=Request+a+Call+Back"
                >
                  <Icon name="phone" size={16} /> Request a call back
                </Link>
              </div>
            </div>

            <div>
              <div ref={quotesRef} className="quotes" tabIndex={0} aria-label="Testimonials">
                {QUOTES.map((q, i) => (
                  <figure key={i} className="q" style={{ margin: 0 }}>
                    <Icon name="quote" size={28} />
                    <blockquote>{q.text}</blockquote>
                    <figcaption className="b-sm mut">{q.author}</figcaption>
                  </figure>
                ))}
              </div>
              <div className="qnav">
                <div className="arrows">
                  <button
                    type="button"
                    aria-label="Previous quote"
                    onClick={() => goQuote(quoteIdx - 1)}
                  >
                    <Icon name="chevron-left" size={18} />
                  </button>
                </div>
                <div className="qdots">
                  {QUOTES.map((_, i) => (
                    <button
                      key={i}
                      type="button"
                      aria-label={`Quote ${i + 1}`}
                      aria-current={quoteIdx === i ? "true" : undefined}
                      onClick={() => goQuote(i)}
                    />
                  ))}
                </div>
                <div className="arrows">
                  <button
                    type="button"
                    aria-label="Next quote"
                    onClick={() => goQuote(quoteIdx + 1)}
                  >
                    <Icon name="chevron-right" size={18} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. BLOG / JOURNAL (Original Section 8) */}
      <section className="sec paper">
        <div className="wrap">
          <div className="jr rv">
            <div className="jr__top">
              <h2 className="h-lg">Power Seven Journal</h2>
              <div className="row">
                <div className="jr__cats">
                  <span className="chip">Manufacturing</span>
                  <span className="chip">Guides</span>
                  <span className="chip">Community</span>
                </div>
                <Link className="lnk" href="/blog">
                  Read all <Icon name="arrow-right" size={16} />
                </Link>
              </div>
            </div>
            <div className="jr__body">
              <Link className="jr__main" href={`/blog/${leadPost.slug}`}>
                <div className="stack">
                  <p className="cap mut">
                    {leadPost.category} · {leadPost.date} · {leadPost.readTime}
                  </p>
                  <h3 className="h-lg">{leadPost.title}</h3>
                  <p className="b mut">{leadPost.excerpt}</p>
                </div>
                <span className="more">
                  Read more <Icon name="arrow-right" size={16} />
                </span>
              </Link>
              <Link className="jr__img" href={`/blog/${leadPost.slug}`}>
                <img src={leadPost.image} alt={leadPost.title} loading="lazy" />
              </Link>
              <div className="jr__list">
                {sidePosts.map((post) => (
                  <Link key={post.slug} className="ji" href={`/blog/${post.slug}`}>
                    <div>
                      <p className="cap mut">
                        {post.category} · {post.date}
                      </p>
                      <h3 className="ji__t">{post.title}</h3>
                      <span className="more">
                        Read more <Icon name="arrow-right" size={16} />
                      </span>
                    </div>
                    <div className="ji__img">
                      <img src={post.image} alt={post.title} loading="lazy" />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
