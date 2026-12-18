"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Icon } from "./Icon";

const NAV_ITEMS = [
  { href: "/", label: "Home", key: "home" },
  { href: "/shop", label: "Shop", key: "shop" },
  { href: "/truck-branding", label: "Truck branding", key: "truck-branding" },
  { href: "/relief-tents", label: "Relief tents", key: "relief-tents" },
  { href: "/about", label: "About", key: "about" },
  { href: "/blog", label: "Journal", key: "blog" },
];

const SHOP_SUBS = [
  { href: "/shop", label: "All Products" },
  { href: "/shop?cat=Tents", label: "Tents" },
  { href: "/shop?cat=Transport+%26+Covering", label: "Transport & Covering" },
  { href: "/shop?cat=Outdoor+%26+Leisure", label: "Outdoor & Leisure" },
  { href: "/shop?cat=Farming", label: "Farming" },
  { href: "/shop?cat=Mining+%26+Industrial", label: "Mining & Industrial" },
];

const SERVICE_SUBS = [
  { href: "/truck-branding", label: "Truck Branding" },
  { href: "/relief-tents", label: "Relief & Emergency" },
];

export function Header() {
  const pathname = usePathname() || "/";
  const [open, setOpen] = useState(false);
  const [shopExpanded, setShopExpanded] = useState(true);
  const [servicesExpanded, setServicesExpanded] = useState(false);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isActive = (key: string) => {
    if (key === "home") return pathname === "/" || pathname === "";
    if (key === "shop") return pathname.startsWith("/shop") || pathname.startsWith("/products");
    if (key === "blog") return pathname.startsWith("/blog");
    return pathname.startsWith(`/${key}`);
  };

  return (
    <>
      <header className="hdr">
        <div className="ann">
          <div className="wrap ann__in">
            <span className="ann__s">
              <Icon name="phone" size={15} />
              Hre +263 242 667314 · Byo +263 2922 64004/5
            </span>
            <span className="ann__c">
              Ample stock in Harare and Bulawayo. Orders to other areas dispatched overnight.
            </span>
            <span className="ann__s">
              <Icon name="clock" size={15} />
              Mon–Fri 07:30–16:00
            </span>
          </div>
        </div>

        <div className="bar">
          <div className="wrap bar__in">
            <div className="row" style={{ gap: 0 }}>
              <button
                type="button"
                className="ibtn menu-btn"
                aria-label={open ? "Close menu" : "Open menu"}
                aria-expanded={open}
                onClick={() => setOpen((v) => !v)}
              >
                <Icon name={open ? "x" : "menu"} size={22} />
              </button>
              <nav className="nav" aria-label="Main">
                {NAV_ITEMS.map((item) => (
                  <Link
                    key={item.key}
                    href={item.href}
                    aria-current={isActive(item.key) ? "page" : undefined}
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
            </div>

            <Link href="/" className="logo" aria-label="Power Seven Canvas, home">
              <img src="/img/psc-logo.webp" alt="Power Seven Canvas" />
            </Link>

            <div className="bar__r">
              <Link className="ibtn" href="/shop" aria-label="Search products">
                <Icon name="search" size={20} />
              </Link>
              <a
                className="ibtn hide-t"
                href="https://wa.me/263783836348"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp us"
              >
                <Icon name="message-circle" size={20} />
              </a>
              <Link className="ps-btn ps-btn--ink ps-btn--sm hide-t" href="/contact">
                Get a quote
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Editorial Full-Screen Mobile & Tablet Menu Drawer */}
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 120,
            background: "var(--stone)",
            color: "var(--ink)",
            display: "flex",
            flexDirection: "column",
            overflowY: "auto",
            WebkitOverflowScrolling: "touch",
          }}
        >
          {/* Top Utility Row: Close | Logo | Quick Icons */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr auto 1fr",
              alignItems: "center",
              padding: "16px 20px",
              gap: 12,
            }}
          >
            <div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  background: "var(--stone-2)",
                  color: "var(--ink)",
                  border: 0,
                  borderRadius: "var(--radius-xs)",
                  padding: "7px 12px",
                  fontSize: 13,
                  fontWeight: 500,
                  cursor: "pointer",
                }}
              >
                <Icon name="x" size={14} />
                Close
              </button>
            </div>

            <Link
              href="/"
              onClick={() => setOpen(false)}
              aria-label="Power Seven Canvas, home"
              style={{ display: "inline-flex", alignItems: "center" }}
            >
              <img
                src="/img/psc-logo.webp"
                alt="Power Seven Canvas"
                style={{ height: 48, width: "auto" }}
              />
            </Link>

            <div style={{ display: "flex", justifyContent: "flex-end", gap: 4 }}>
              <Link
                href="/shop"
                onClick={() => setOpen(false)}
                className="ibtn"
                aria-label="Shop"
              >
                <Icon name="shopping-bag" size={19} />
              </Link>
              <a
                href="https://wa.me/263783836348"
                target="_blank"
                rel="noopener noreferrer"
                className="ibtn"
                aria-label="WhatsApp"
              >
                <Icon name="phone" size={19} />
              </a>
              <Link
                href="/shop"
                onClick={() => setOpen(false)}
                className="ibtn"
                aria-label="Search"
              >
                <Icon name="search" size={19} />
              </Link>
            </div>
          </div>

          {/* Hairline Editorial Navigation List */}
          <nav
            aria-label="Mobile navigation"
            style={{
              padding: "12px 20px 36px",
              display: "grid",
              marginTop: 8,
            }}
          >
            <Link
              href="/"
              onClick={() => setOpen(false)}
              style={{
                borderTop: "1px solid var(--line)",
                padding: "16px 0",
                fontSize: "clamp(26px, 6.5vw, 34px)",
                fontWeight: 600,
                letterSpacing: "-0.03em",
                lineHeight: 1.15,
              }}
            >
              Home
            </Link>

            {/* Collections / Shop Accordion (+6) */}
            <div style={{ borderTop: "1px solid var(--line)" }}>
              <button
                type="button"
                onClick={() => setShopExpanded((v) => !v)}
                aria-expanded={shopExpanded}
                style={{
                  width: "100%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  background: "none",
                  border: 0,
                  padding: "16px 0",
                  cursor: "pointer",
                  color: "var(--ink)",
                  textAlign: "left",
                }}
              >
                <span
                  style={{
                    fontSize: "clamp(26px, 6.5vw, 34px)",
                    fontWeight: 600,
                    letterSpacing: "-0.03em",
                    lineHeight: 1.15,
                    display: "inline-flex",
                    alignItems: "flex-start",
                    gap: 6,
                  }}
                >
                  Shop
                  <sup
                    style={{
                      fontSize: 13,
                      fontWeight: 500,
                      color: "var(--ink-muted)",
                      marginTop: 4,
                    }}
                  >
                    (+{SHOP_SUBS.length})
                  </sup>
                </span>
                <Icon name={shopExpanded ? "minus" : "plus"} size={20} />
              </button>

              {shopExpanded && (
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: "12px 20px",
                    paddingBottom: 22,
                  }}
                >
                  {SHOP_SUBS.map((sub) => (
                    <Link
                      key={sub.label}
                      href={sub.href}
                      onClick={() => setOpen(false)}
                      style={{
                        fontSize: 16,
                        color: "var(--ink-muted)",
                        fontWeight: 400,
                        lineHeight: 1.4,
                      }}
                    >
                      {sub.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              href="/truck-branding"
              onClick={() => setOpen(false)}
              style={{
                borderTop: "1px solid var(--line)",
                padding: "16px 0",
                fontSize: "clamp(26px, 6.5vw, 34px)",
                fontWeight: 600,
                letterSpacing: "-0.03em",
                lineHeight: 1.15,
              }}
            >
              Truck Branding
            </Link>

            <Link
              href="/relief-tents"
              onClick={() => setOpen(false)}
              style={{
                borderTop: "1px solid var(--line)",
                padding: "16px 0",
                fontSize: "clamp(26px, 6.5vw, 34px)",
                fontWeight: 600,
                letterSpacing: "-0.03em",
                lineHeight: 1.15,
              }}
            >
              Relief Tents
            </Link>

            {/* Solutions Accordion (+2) */}
            <div style={{ borderTop: "1px solid var(--line)" }}>
              <button
                type="button"
                onClick={() => setServicesExpanded((v) => !v)}
                aria-expanded={servicesExpanded}
                style={{
                  width: "100%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  background: "none",
                  border: 0,
                  padding: "16px 0",
                  cursor: "pointer",
                  color: "var(--ink)",
                  textAlign: "left",
                }}
              >
                <span
                  style={{
                    fontSize: "clamp(26px, 6.5vw, 34px)",
                    fontWeight: 600,
                    letterSpacing: "-0.03em",
                    lineHeight: 1.15,
                    display: "inline-flex",
                    alignItems: "flex-start",
                    gap: 6,
                  }}
                >
                  Custom Solutions
                  <sup
                    style={{
                      fontSize: 13,
                      fontWeight: 500,
                      color: "var(--ink-muted)",
                      marginTop: 4,
                    }}
                  >
                    (+{SERVICE_SUBS.length})
                  </sup>
                </span>
                <Icon name={servicesExpanded ? "minus" : "plus"} size={20} />
              </button>

              {servicesExpanded && (
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: "12px 20px",
                    paddingBottom: 22,
                  }}
                >
                  {SERVICE_SUBS.map((sub) => (
                    <Link
                      key={sub.label}
                      href={sub.href}
                      onClick={() => setOpen(false)}
                      style={{
                        fontSize: 16,
                        color: "var(--ink-muted)",
                        fontWeight: 400,
                        lineHeight: 1.4,
                      }}
                    >
                      {sub.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              href="/about"
              onClick={() => setOpen(false)}
              style={{
                borderTop: "1px solid var(--line)",
                padding: "16px 0",
                fontSize: "clamp(26px, 6.5vw, 34px)",
                fontWeight: 600,
                letterSpacing: "-0.03em",
                lineHeight: 1.15,
              }}
            >
              About
            </Link>

            <Link
              href="/blog"
              onClick={() => setOpen(false)}
              style={{
                borderTop: "1px solid var(--line)",
                padding: "16px 0",
                fontSize: "clamp(26px, 6.5vw, 34px)",
                fontWeight: 600,
                letterSpacing: "-0.03em",
                lineHeight: 1.15,
              }}
            >
              Journal
            </Link>

            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              style={{
                borderTop: "1px solid var(--line)",
                borderBottom: "1px solid var(--line)",
                padding: "16px 0",
                fontSize: "clamp(26px, 6.5vw, 34px)",
                fontWeight: 600,
                letterSpacing: "-0.03em",
                lineHeight: 1.15,
              }}
            >
              Get a Quote
            </Link>
          </nav>
        </div>
      )}
    </>
  );
}
