"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { Icon } from "./Icon";

export function Footer() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("");
  const [error, setError] = useState(false);
  const [sending, setSending] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const trimmed = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError(true);
      setStatus("Enter a full email address, like name@company.co.zw");
      return;
    }
    setError(false);
    setSending(true);
    setStatus("Subscribing...");
    try {
      const res = await fetch("/api/newsletter.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: trimmed }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(true);
        setStatus(data.message || "Could not subscribe right now. Please try again.");
      } else {
        setStatus(data.message || "Subscribed for product and stock updates.");
        setEmail("");
      }
    } catch {
      setError(true);
      setStatus("Could not reach the server. Please try again or email saleshre@powerseven.co.zw.");
    } finally {
      setSending(false);
    }
  }

  return (
    <footer className="ft">
      <div className="wrap">
        <div className="ft__grid">
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 18, flexWrap: "wrap" }}>
              <span className="ft__logo">
                <img src="/img/psc-logo.webp" alt="Power Seven Canvas" />
              </span>
              <span
                aria-hidden="true"
                style={{
                  width: 1,
                  height: 64,
                  background: "rgba(255,255,255,0.18)",
                }}
              />
              <img
                src="/img/sango-tough-white.png"
                alt="Sango Tough — Built to Endure. Made for Adventure."
                style={{ height: 82, width: "auto" }}
              />
            </div>
            <p className="ft__l" style={{ marginTop: 18, maxWidth: "34ch" }}>
              At Power Seven Canvas and Industrial, we are dedicated to crafting top-quality canvas
              and PVC products that stand the test of time.
            </p>
            <div className="row" style={{ gap: 8, marginTop: 18 }}>
              <a
                className="ft__soc"
                href="https://facebook.com/PowerSevenCanvas/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
              >
                <svg className="ps-icon" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
              <a
                className="ft__soc"
                href="https://x.com/powersevenZW"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X"
              >
                <svg className="ps-icon" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
                </svg>
              </a>
              <a
                className="ft__soc"
                href="https://instagram.com/power_seven_canvas/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
              >
                <svg className="ps-icon" viewBox="0 0 24 24" aria-hidden="true">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
              <a
                className="ft__soc"
                href="https://zw.linkedin.com/company/power-seven-canvas-and-industrial"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <svg className="ps-icon" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect width="4" height="12" x="2" y="9" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </a>
            </div>
          </div>

          <div>
            <p className="ft__h">Shop</p>
            <p className="ft__l">
              <Link href="/shop?cat=Tents">Tents</Link>
            </p>
            <p className="ft__l">
              <Link href="/shop?cat=Transport+%26+Covering">Transport &amp; Covering</Link>
            </p>
            <p className="ft__l">
              <Link href="/shop?cat=Outdoor+%26+Leisure">Outdoor &amp; Leisure</Link>
            </p>
            <p className="ft__l">
              <Link href="/shop?cat=Farming">Farming</Link>
            </p>
            <p className="ft__l">
              <Link href="/shop?cat=Mining+%26+Industrial">Mining &amp; Industrial</Link>
            </p>
          </div>

          <div>
            <p className="ft__h">Harare</p>
            <p className="ft__l">451 Sandton industrial area, Mt Hampden</p>
            <p className="ft__l">+263-242-667314 / 458</p>
            <p className="ft__l">+263 715 273 416</p>
            <p className="ft__l">
              <a href="mailto:saleshre@powerseven.co.zw">saleshre@powerseven.co.zw</a>
            </p>
          </div>

          <div>
            <p className="ft__h">Bulawayo</p>
            <p className="ft__l">7 Swansea street, Belmont</p>
            <p className="ft__l">+263 2922 64004/5</p>
            <p className="ft__l">+263 714 819 771</p>
            <p className="ft__l">
              <a href="mailto:salesbyo@powerseven.co.zw">salesbyo@powerseven.co.zw</a>
            </p>
          </div>

          <form onSubmit={onSubmit} noValidate>
            <p className="ft__h">Join the list</p>
            <p className="ft__l">New products and stock updates by email.</p>
            <div className="news">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                aria-label="Email address"
                aria-invalid={error}
                disabled={sending}
              />
              <button type="submit" aria-label="Subscribe" disabled={sending}>
                <Icon name="arrow-right" size={18} />
              </button>
            </div>
            {status && (
              <p
                className="form-msg"
                role="status"
                style={{ color: error ? "#fca5a5" : "var(--army-green-200)", marginTop: 8 }}
              >
                {status}
              </p>
            )}
          </form>
        </div>

        <div className="ft__bot" style={{ marginTop: 40 }}>
          <p className="ft__l" style={{ fontSize: 13 }}>
            Product photos show typical finishes. Sizes, colours and branding are made to order and
            confirmed on your quote.
          </p>
          <p className="ft__l" style={{ fontSize: 13 }}>
            2026 © Power Seven Canvas &amp; Industrial |{" "}
            <a
              href="https://www.spemedia.co.zw/"
              target="_blank"
              rel="noopener noreferrer"
              style={{ textDecoration: "underline", textUnderlineOffset: 3 }}
            >
              speMEDIA Website Design
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
