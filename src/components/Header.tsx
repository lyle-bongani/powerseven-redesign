"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Icon } from "./Icon";

const NAV_ITEMS = [
  { href: "/shop", label: "Shop", key: "shop" },
  { href: "/truck-branding", label: "Truck branding", key: "truck-branding" },
  { href: "/relief-tents", label: "Relief tents", key: "relief-tents" },
  { href: "/about", label: "About", key: "about" },
  { href: "/blog", label: "Journal", key: "blog" },
];

export function Header() {
  const pathname = usePathname() || "/";
  const [open, setOpen] = useState(false);

  const isActive = (key: string) => {
    if (key === "shop") return pathname.startsWith("/shop") || pathname.startsWith("/products");
    if (key === "blog") return pathname.startsWith("/blog");
    return pathname.startsWith(`/${key}`);
  };

  return (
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
            <img src="/img/psc-logo.svg" alt="Power Seven Canvas" />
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

        <div className="drawer" hidden={!open}>
          {NAV_ITEMS.map((item) => (
            <Link key={item.key} href={item.href} onClick={() => setOpen(false)}>
              {item.label}
            </Link>
          ))}
          <Link href="/contact" onClick={() => setOpen(false)}>
            Contact
          </Link>
          <Link
            className="ps-btn ps-btn--accent"
            href="/contact"
            style={{ marginTop: 12 }}
            onClick={() => setOpen(false)}
          >
            Get a quote
          </Link>
        </div>
      </div>
    </header>
  );
}
