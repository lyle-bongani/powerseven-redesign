"use client";

import Link from "next/link";
import { FormEvent, useEffect, useState } from "react";
import { Icon } from "./Icon";
import { DriveImage } from "./DriveImage";
import {
  fetchLiveProducts,
  getProductImageSrc,
  STATIC_PRODUCTS,
  type Product,
} from "@/lib/products";

const SWATCHES = [
  { name: "Khaki", hex: "#b9a77c" },
  { name: "Olive", hex: "#5b6236" },
  { name: "Blue", hex: "#2f5d8a" },
  { name: "White", hex: "#f2f1ec" },
  { name: "Charcoal", hex: "#3b3d3a" },
];

const SIZES = ["Standard", "Made to measure", "Custom fleet"] as const;

export function ProductDetailClient({ product: initialProduct }: { product: Product }) {
  const [product, setProduct] = useState<Product>(initialProduct);
  const [colour, setColour] = useState(SWATCHES[0].name);
  const [size, setSize] = useState<string>(SIZES[0]);
  const [quoteOpen, setQuoteOpen] = useState(false);

  useEffect(() => {
    let active = true;
    fetchLiveProducts().then((live) => {
      if (!active) return;
      const match = live.find((x) => x.slug === initialProduct.slug);
      if (match) setProduct(match);
    });
    return () => {
      active = false;
    };
  }, [initialProduct.slug]);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [quantity, setQuantity] = useState("1");
  const [notes, setNotes] = useState("");
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState<{ ok: boolean; msg: string } | null>(null);

  const primaryImg = getProductImageSrc(product);

  const related = STATIC_PRODUCTS.filter(
    (x) => x.slug !== product.slug && x.cats.some((c) => product.cats.includes(c))
  )
    .sort((a, b) => (getProductImageSrc(b) ? 1 : 0) - (getProductImageSrc(a) ? 1 : 0))
    .slice(0, 4);

  const waText = encodeURIComponent(
    `Hi Power Seven Canvas, I'd like a quote for ${product.name} (${colour}, ${size}).`
  );

  async function submitQuote(e: FormEvent) {
    e.preventDefault();
    if (!name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setStatus({ ok: false, msg: "Please enter your name and a valid email address." });
      return;
    }
    setSending(true);
    setStatus(null);
    try {
      const res = await fetch("/api/contact.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          subject: "Request a Quote",
          product: product.name,
          colour,
          size,
          quantity: quantity.trim() || "1",
          message:
            notes.trim() ||
            `Quote request for ${product.name} (${colour}, ${size}, qty ${quantity || "1"}).`,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setStatus({ ok: false, msg: data.message || "Could not send quote request." });
      } else {
        setStatus({ ok: true, msg: data.message });
        setName("");
        setEmail("");
        setPhone("");
        setNotes("");
      }
    } catch {
      setStatus({
        ok: false,
        msg: "Could not reach the quote server. Please WhatsApp +263 78 383 6348 or email saleshre@powerseven.co.zw.",
      });
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="paper">
      <section className="wrap" style={{ paddingTop: 24, paddingBottom: 64 }}>
        <nav className="crumbs b-sm" aria-label="Breadcrumb" style={{ paddingBottom: 20 }}>
          <Link href="/">Home</Link>/<Link href="/shop">Shop</Link>/
          <span style={{ color: "var(--ink)" }}>{product.name}</span>
        </nav>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 380px), 1fr))",
            gap: "clamp(28px, 4cqi, 56px)",
            alignItems: "start",
          }}
        >
          {/* Left: Rounded Editorial Image Stage */}
          <div style={{ display: "grid", gap: 14 }}>
            <div
              style={{
                position: "relative",
                aspectRatio: "4 / 3",
                borderRadius: 20,
                overflow: "hidden",
                background: "var(--stone)",
                border: "1px solid var(--line-soft)",
                padding: 16,
              }}
            >
              <DriveImage
                localPhoto={product.photo}
                remoteUrl={product.rawDriveUrl || product.remoteImageUrl}
                alt={product.name}
                fallbackIcon={product.icon || "package"}
                loading="eager"
                style={{ width: "100%", height: "100%", objectFit: "contain" }}
              />
              {product.badge && (
                <span className={`ps-badge ps-badge--${product.badge[0]} ps-on-photo`}>
                  <Icon name={product.badge[1]} size={14} />
                  {product.badge[2]}
                </span>
              )}
            </div>
          </div>

          {/* Right: Structured Spec & Quote Panel */}
          <div style={{ display: "grid", gap: 20 }}>
            <div>
              <span
                className="ps-badge ps-badge--plain"
                style={{ boxShadow: "inset 0 0 0 1px var(--line)" }}
              >
                {product.cats.join(" · ")}
              </span>
              <h1 className="d-md" style={{ marginTop: 12 }}>
                {product.name}
              </h1>
              <p className="h-md" style={{ marginTop: 8, color: "var(--army-green)" }}>
                Price on quote
              </p>
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                padding: "10px 14px",
                borderRadius: "var(--radius-pill)",
                border: "1px solid var(--line)",
                fontSize: 13,
                color: "var(--ink-muted)",
              }}
            >
              <Icon name="clock" size={15} />
              <span>Ample stock in Harare &amp; Bulawayo · Overnight dispatch nationwide</span>
            </div>

            {product.short && <p className="b mut">{product.short}</p>}

            {/* Colour Selector */}
            <div style={{ display: "grid", gap: 8 }}>
              <p className="b-sm" style={{ margin: 0, fontWeight: 500 }}>
                Select Colour: <span className="mut">{colour}</span>
              </p>
              <div className="ps-swatches" role="group" aria-label="Colour">
                {SWATCHES.map((sw) => (
                  <button
                    key={sw.name}
                    type="button"
                    className="ps-swatch"
                    style={{ background: sw.hex }}
                    aria-label={sw.name}
                    aria-pressed={colour === sw.name}
                    onClick={() => setColour(sw.name)}
                  />
                ))}
              </div>
            </div>

            {/* Size Selector Pills */}
            <div style={{ display: "grid", gap: 8 }}>
              <p className="b-sm" style={{ margin: 0, fontWeight: 500 }}>
                Select Size: <span className="mut">{size}</span>
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }} role="group" aria-label="Size">
                {SIZES.map((s) => {
                  const on = size === s;
                  return (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setSize(s)}
                      aria-pressed={on}
                      style={{
                        padding: "10px 20px",
                        borderRadius: "var(--radius-pill)",
                        border: on ? "1px solid var(--ink)" : "1px solid var(--line)",
                        background: on ? "var(--ink)" : "var(--paper)",
                        color: on ? "var(--paper)" : "var(--ink)",
                        fontSize: 14,
                        fontWeight: 500,
                        cursor: "pointer",
                      }}
                    >
                      {s}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Full-width Primary CTA + WhatsApp */}
            <div style={{ display: "flex", gap: 10 }}>
              <button
                type="button"
                className="ps-btn ps-btn--ink"
                style={{ flex: 1, justifyContent: "center" }}
                onClick={() => setQuoteOpen((v) => !v)}
                aria-expanded={quoteOpen}
              >
                <Icon name="file-text" size={16} />
                {quoteOpen ? "Hide quote form" : "Request a quote"}
              </button>
              <a
                className="ps-btn wsq"
                href={`https://wa.me/263783836348?text=${waText}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Ask on WhatsApp"
              >
                <Icon name="message-circle" size={20} />
              </a>
            </div>

            {quoteOpen && (
              <form
                onSubmit={submitQuote}
                noValidate
                className="stack"
                style={{
                  padding: 20,
                  borderRadius: 16,
                  background: "var(--stone)",
                  border: "1px solid var(--line)",
                  gap: 12,
                }}
              >
                <p className="h-sm">
                  Quote for {product.name} ({colour}, {size})
                </p>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                  <label className="ps-field">
                    <span className="ps-field__label">Name</span>
                    <input
                      className="ps-field__control"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      required
                    />
                  </label>
                  <label className="ps-field">
                    <span className="ps-field__label">Email</span>
                    <input
                      className="ps-field__control"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.co.zw"
                      required
                    />
                  </label>
                  <label className="ps-field">
                    <span className="ps-field__label">Phone</span>
                    <input
                      className="ps-field__control"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+263 7XX XXX XXX"
                    />
                  </label>
                  <label className="ps-field">
                    <span className="ps-field__label">Quantity</span>
                    <input
                      className="ps-field__control"
                      type="number"
                      min="1"
                      value={quantity}
                      onChange={(e) => setQuantity(e.target.value)}
                    />
                  </label>
                </div>
                <label className="ps-field">
                  <span className="ps-field__label">Dimensions or branding notes</span>
                  <textarea
                    className="ps-field__control"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Truck size, dimensions, delivery city or custom branding details..."
                  />
                </label>
                <div className="row">
                  <button type="submit" className="ps-btn ps-btn--accent" disabled={sending}>
                    <Icon name="send" size={16} />
                    {sending ? "Sending..." : "Send quote request"}
                  </button>
                  {status && (
                    <p
                      className="b-sm"
                      role="status"
                      style={{ color: status.ok ? "var(--army-green)" : "var(--logo-red)" }}
                    >
                      {status.msg}
                    </p>
                  )}
                </div>
              </form>
            )}

            {/* Description & Fit Accordion Card */}
            <details
              open
              style={{
                border: "1px solid var(--line-soft)",
                borderRadius: 16,
                padding: "16px 20px",
              }}
            >
              <summary
                style={{
                  listStyle: "none",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  cursor: "pointer",
                  fontWeight: 600,
                  fontSize: 15,
                }}
              >
                <span>Description &amp; Specifications</span>
                <Icon name="chevron-down" size={18} />
              </summary>
              <div className="pdp__desc" style={{ marginTop: 12 }}>
                {(product.desc.length ? product.desc : [product.short]).map((para, i) => (
                  <p key={i} className="b-sm mut" style={{ marginTop: i === 0 ? 0 : 10 }}>
                    {para}
                  </p>
                ))}
              </div>
            </details>

            {/* Delivery & Factory Info Card (2x2 icon grid) */}
            <details
              open
              style={{
                border: "1px solid var(--line-soft)",
                borderRadius: 16,
                padding: "16px 20px",
              }}
            >
              <summary
                style={{
                  listStyle: "none",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  cursor: "pointer",
                  fontWeight: 600,
                  fontSize: 15,
                }}
              >
                <span>Delivery &amp; Manufacturing</span>
                <Icon name="chevron-down" size={18} />
              </summary>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 16,
                  marginTop: 16,
                }}
              >
                {[
                  { icon: "factory", label: "Manufactured", val: "Bulawayo & Harare" },
                  { icon: "package", label: "Finish", val: "Standard or Custom" },
                  { icon: "truck", label: "Dispatch", val: "Overnight Nationwide" },
                  { icon: "shield-check", label: "Price Promise", val: "We beat lower quotes" },
                ].map((info) => (
                  <div key={info.label} style={{ display: "flex", gap: 10, alignItems: "center" }}>
                    <span
                      style={{
                        width: 36,
                        height: 36,
                        borderRadius: "50%",
                        background: "var(--stone)",
                        display: "inline-grid",
                        placeItems: "center",
                        flexShrink: 0,
                      }}
                    >
                      <Icon name={info.icon} size={16} />
                    </span>
                    <div>
                      <p style={{ margin: 0, fontSize: 12, color: "var(--ink-muted)" }}>
                        {info.label}
                      </p>
                      <p style={{ margin: 0, fontSize: 13, fontWeight: 600 }}>{info.val}</p>
                    </div>
                  </div>
                ))}
              </div>
            </details>
          </div>
        </div>
      </section>

      {/* Centered "You might also like" 4-column grid */}
      <section className="sec--s" style={{ borderTop: "1px solid var(--line-soft)" }}>
        <div className="wrap">
          <h2 className="d-md" style={{ textAlign: "center", marginBottom: 36 }}>
            You might also like
          </h2>
          <div className="tiles">
            {related.map((p) => {
              const rImg = getProductImageSrc(p);
              return (
                <Link key={p.slug} className="tile pcard" href={`/products/${p.slug}`}>
                  <div className="tile__img">
                    {rImg ? (
                      <img src={rImg} alt={p.name} loading="lazy" referrerPolicy="no-referrer" />
                    ) : (
                      <div className="ph">
                        <Icon name={p.icon || "package"} className="ps-icon ph__i" size={28} />
                        <span className="ph__t">Custom made to order</span>
                      </div>
                    )}
                    {p.badge && (
                      <span className={`ps-badge ps-badge--${p.badge[0]} ps-on-photo`}>
                        <Icon name={p.badge[1]} size={13} />
                        {p.badge[2]}
                      </span>
                    )}
                  </div>
                  <div className="tile__txt">
                    <h3 className="tile__name">{p.name}</h3>
                    <p className="tile__meta">{p.cats[0]} · Price on quote</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
