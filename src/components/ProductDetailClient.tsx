"use client";

import Link from "next/link";
import { FormEvent, useRef, useState } from "react";
import { Icon } from "./Icon";
import { getProductImageSrc, STATIC_PRODUCTS, type Product } from "@/lib/products";

const SWATCHES = [
  { name: "Khaki", hex: "#b9a77c" },
  { name: "Olive", hex: "#5b6236" },
  { name: "Blue", hex: "#2f5d8a" },
  { name: "White", hex: "#f2f1ec" },
  { name: "Charcoal", hex: "#3b3d3a" },
];

const SIZES = ["Standard", "Made to measure"] as const;

export function ProductDetailClient({ product }: { product: Product }) {
  const [colour, setColour] = useState(SWATCHES[0].name);
  const [size, setSize] = useState<string>(SIZES[0]);
  const [quoteOpen, setQuoteOpen] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [quantity, setQuantity] = useState("1");
  const [notes, setNotes] = useState("");
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState<{ ok: boolean; msg: string } | null>(null);

  const railRef = useRef<HTMLDivElement>(null);

  const imgSrc = getProductImageSrc(product);
  const isTautliner = /Tautliner/i.test(product.name);

  const related = STATIC_PRODUCTS.filter(
    (x) => x.slug !== product.slug && x.cats.some((c) => product.cats.includes(c))
  )
    .sort((a, b) => (b.photo ? 1 : 0) - (a.photo ? 1 : 0))
    .slice(0, 8);

  const waText = encodeURIComponent(
    `Hi Power Seven, I'd like a quote for ${product.name} (${colour}, ${size}).`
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
          message: notes.trim() || `Quote request for ${product.name} (${colour}, ${size}, qty ${quantity || "1"}).`,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setStatus({ ok: false, msg: data.message || "Could not send quote request. Please try again." });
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

  const scrollRelated = (dir: number) => {
    const row = railRef.current;
    if (row) row.scrollBy({ left: dir * row.clientWidth * 0.75, behavior: "smooth" });
  };

  return (
    <>
      <section className="wrap">
        <nav className="crumbs b-sm" aria-label="Breadcrumb">
          <Link href="/">Home</Link>/<Link href="/shop">Shop</Link>/<span>{product.name}</span>
        </nav>

        <div className="pdp">
          <div className="pdp__gal">
            <div className="pdp__main">
              {imgSrc ? (
                <img src={imgSrc} alt={product.name} loading="eager" referrerPolicy="no-referrer" />
              ) : (
                <div className="ph">
                  <Icon name={product.icon || "package"} className="ps-icon ph__i" size={40} />
                  <span className="ph__t">Custom made to order</span>
                </div>
              )}
              {product.badge && (
                <span className={`ps-badge ps-badge--${product.badge[0]} ps-on-photo`}>
                  <Icon name={product.badge[1]} size={14} />
                  {product.badge[2]}
                </span>
              )}
            </div>
          </div>

          <div className="pdp__info">
            <span
              className="ps-badge ps-badge--plain pdp__chip"
              style={{ boxShadow: "inset 0 0 0 1px var(--line)" }}
            >
              {product.cats.join(" · ")}
            </span>

            <div className="stack" style={{ gap: 10 }}>
              <h1 className="d-md">{product.name}</h1>
              <p className="pdp__price">Price on quote</p>
            </div>

            {product.short && <p className="b mut">{product.short}</p>}

            <div>
              <p className="opt__l">
                Colour: <span>{colour}</span>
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

            <div>
              <p className="opt__l">
                Size: <span>{size}</span>
              </p>
              <div className="sizes" role="group" aria-label="Size">
                {SIZES.map((s) => (
                  <button
                    key={s}
                    type="button"
                    className="size"
                    aria-pressed={size === s}
                    onClick={() => setSize(s)}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div className="buy">
              <button
                type="button"
                className="ps-btn ps-btn--accent"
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
                className="paper stack"
                style={{
                  padding: 20,
                  borderRadius: "var(--radius-md)",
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
                  <button type="submit" className="ps-btn ps-btn--ink" disabled={sending}>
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

            <div className="minib">
              <div>
                <Icon name="truck" size={20} />
                <p style={{ margin: 0 }}>
                  <strong>Nationwide Delivery</strong>
                  <span>Fast delivery across Zimbabwe</span>
                </p>
              </div>
              <div>
                <Icon name="shield-check" size={20} />
                <p style={{ margin: 0 }}>
                  <strong>Quality Guaranteed</strong>
                  <span>Premium materials &amp; craftsmanship</span>
                </p>
              </div>
              <div>
                <Icon name="phone" size={20} />
                <p style={{ margin: 0 }}>
                  <strong>Expert Support</strong>
                  <span>We&apos;re here to help you</span>
                </p>
              </div>
            </div>

            {isTautliner && (
              <div className="acc acc--light">
                <details open>
                  <summary>
                    <span>
                      <Icon name="shield-check" size={18} />
                      Premium 900gsm PVC
                    </span>
                    <Icon name="plus" className="ps-icon pm" size={18} />
                  </summary>
                  <p>
                    Engineered for superior strength, durability, and long-term performance in
                    demanding transport conditions.
                  </p>
                </details>
                <details>
                  <summary>
                    <span>
                      <Icon name="sun" size={18} />
                      UV Glaze Coating
                    </span>
                    <Icon name="plus" className="ps-icon pm" size={18} />
                  </summary>
                  <p>
                    Prevents color fading, cracking, and material degradation, while keeping a
                    professional branded appearance.
                  </p>
                </details>
                <details>
                  <summary>
                    <span>
                      <Icon name="layers" size={18} />
                      Defender Mesh
                    </span>
                    <Icon name="plus" className="ps-icon pm" size={18} />
                  </summary>
                  <p>
                    Internal mesh reinforcement with heavy-duty buckles and tensioning systems to
                    secure cargo throughout transit.
                  </p>
                </details>
              </div>
            )}

            <details className="acc acc--light" open style={{ borderTop: "1px solid var(--line)" }}>
              <summary className="h-sm" style={{ padding: "16px 0" }}>
                Product details <Icon name="plus" className="ps-icon pm" size={18} />
              </summary>
              <div className="pdp__desc">
                {(product.desc.length ? product.desc : [product.short]).map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            </details>
          </div>
        </div>
      </section>

      <section className="sec paper">
        <div className="wrap">
          <div className="railhead">
            <h2 className="slash">/ Top picks for you</h2>
            <div className="arrows">
              <button type="button" aria-label="Previous" onClick={() => scrollRelated(-1)}>
                <Icon name="chevron-left" size={18} />
              </button>
              <button type="button" aria-label="Next" onClick={() => scrollRelated(1)}>
                <Icon name="chevron-right" size={18} />
              </button>
            </div>
          </div>
          <div ref={railRef} className="scrollrow">
            {related.map((p) => {
              const rImg = getProductImageSrc(p);
              return (
                <Link key={p.slug} className="mini" href={`/products/${p.slug}`}>
                  <div className="mini__img">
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
                        <Icon name={p.badge[1]} size={14} />
                        {p.badge[2]}
                      </span>
                    )}
                  </div>
                  <h3 className="tile__name">{p.name}</h3>
                  <p className="tile__meta">Get a quote</p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="sec--s">
        <div className="wrap">
          <div className="banner rv">
            <img src="/img/truck-full-wrap.jpg" alt="Branded truck" loading="lazy" />
            <div className="banner__txt">
              <h2 className="d-md">Built to last, on and off the road.</h2>
              <p className="b-lg">
                Branded curtains, covers and tents, made in our Bulawayo and Harare factories.
              </p>
              <div className="row">
                <Link className="ps-btn ps-btn--light" href="/shop">
                  Shop all products <Icon name="arrow-right" size={16} />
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
          </div>
        </div>
      </section>
    </>
  );
}
