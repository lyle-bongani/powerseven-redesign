"use client";

import { FormEvent, useEffect, useState } from "react";
import { Icon } from "./Icon";

const QUICK_TOPICS = [
  "Request a Quote",
  "Branded Tautliners",
  "Safari or Relief Tents",
  "Bakkie & Tarpaulin Covers",
  "Branch Hours & Directions",
];

export function FloatingActions() {
  const [showTop, setShowTop] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [draft, setDraft] = useState("");

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > window.innerHeight);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  };

  const openWhatsApp = (text: string) => {
    const msg =
      text.trim() ||
      "Hi Power Seven Canvas, I would like to inquire about your products.";
    const url = `https://wa.me/263783836348?text=${encodeURIComponent(msg)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    openWhatsApp(draft);
  };

  return (
    <div className="floats" aria-label="Quick actions">
      {chatOpen && (
        <div
          role="dialog"
          aria-label="Chat with Power Seven Canvas on WhatsApp"
          style={{
            width: "min(340px, calc(100vw - 32px))",
            background: "var(--paper)",
            color: "var(--ink)",
            borderRadius: "var(--radius-md)",
            border: "1px solid var(--line)",
            boxShadow: "var(--shadow-float)",
            overflow: "hidden",
            marginBottom: 4,
          }}
        >
          <div
            style={{
              background: "var(--army-green-900)",
              color: "var(--army-white)",
              padding: "14px 16px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 12,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <img
                src="/img/psc-mark.jpg"
                alt="PSC"
                width={36}
                height={36}
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: "50%",
                  objectFit: "cover",
                  background: "var(--paper)",
                  flexShrink: 0,
                }}
              />
              <div>
                <p style={{ margin: 0, fontWeight: 600, fontSize: 15, lineHeight: "20px" }}>
                  Power Seven Canvas
                </p>
                <p
                  style={{
                    margin: 0,
                    fontSize: 12,
                    color: "var(--army-green-200)",
                    display: "flex",
                    alignItems: "center",
                    gap: 6,
                  }}
                >
                  <span
                    style={{
                      width: 8,
                      height: 8,
                      borderRadius: "50%",
                      background: "var(--whatsapp)",
                      display: "inline-block",
                    }}
                  />
                  Online · Replies on WhatsApp
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setChatOpen(false)}
              aria-label="Close chat"
              style={{
                background: "transparent",
                border: 0,
                color: "var(--army-white)",
                cursor: "pointer",
                padding: 4,
                display: "inline-grid",
                placeItems: "center",
              }}
            >
              <Icon name="x" size={18} />
            </button>
          </div>

          <div
            style={{
              background: "var(--stone)",
              padding: 16,
              display: "grid",
              gap: 12,
            }}
          >
            <div
              style={{
                background: "var(--paper)",
                padding: "12px 14px",
                borderRadius: "2px 12px 12px 12px",
                border: "1px solid var(--line-soft)",
                fontSize: 14,
                lineHeight: "20px",
              }}
            >
              <p style={{ margin: 0, fontWeight: 600, fontSize: 12, color: "var(--army-green)" }}>
                PSC Sales Team
              </p>
              <p style={{ margin: "4px 0 0" }}>
                Hi! Welcome to Power Seven Canvas &amp; Industrial. Pick a topic below or type your
                message to continue on WhatsApp.
              </p>
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
              {QUICK_TOPICS.map((topic) => (
                <button
                  key={topic}
                  type="button"
                  onClick={() => openWhatsApp(`Hi Power Seven Canvas, I'd like to ask about: ${topic}.`)}
                  style={{
                    background: "var(--paper)",
                    color: "var(--ink)",
                    border: "1px solid var(--line)",
                    borderRadius: "var(--radius-pill)",
                    padding: "6px 12px",
                    fontSize: 12,
                    fontWeight: 500,
                    cursor: "pointer",
                  }}
                >
                  {topic}
                </button>
              ))}
            </div>
          </div>

          <form
            onSubmit={onSubmit}
            style={{
              display: "flex",
              gap: 8,
              padding: "10px 12px",
              background: "var(--paper)",
              borderTop: "1px solid var(--line-soft)",
            }}
          >
            <input
              type="text"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Type a message to PSC..."
              aria-label="Message to Power Seven Canvas"
              style={{
                flex: 1,
                border: "1px solid var(--line)",
                borderRadius: "var(--radius-pill)",
                padding: "8px 14px",
                fontSize: 14,
                outline: "none",
              }}
            />
            <button
              type="submit"
              aria-label="Send on WhatsApp"
              style={{
                background: "var(--whatsapp)",
                color: "var(--army-green-900)",
                border: 0,
                borderRadius: "50%",
                width: 38,
                height: 38,
                display: "inline-grid",
                placeItems: "center",
                cursor: "pointer",
                flexShrink: 0,
              }}
            >
              <Icon name="send" size={16} />
            </button>
          </form>
        </div>
      )}

      <button
        type="button"
        className="wa"
        onClick={() => setChatOpen((v) => !v)}
        aria-expanded={chatOpen}
        aria-label="Talk to us on WhatsApp, available 24/7"
        style={{ border: 0, cursor: "pointer", textAlign: "left" }}
      >
        {chatOpen ? (
          <Icon name="x" size={22} />
        ) : (
          <svg
            viewBox="0 0 32 32"
            width="24"
            height="24"
            fill="currentColor"
            aria-hidden="true"
            style={{ flexShrink: 0 }}
          >
            <path d="M16.01 3.2c-7.07 0-12.8 5.73-12.8 12.8 0 2.26.59 4.46 1.71 6.4L3.1 28.8l6.58-1.73a12.76 12.76 0 0 0 6.33 1.67h.01c7.06 0 12.8-5.73 12.8-12.8 0-3.42-1.33-6.64-3.75-9.05a12.73 12.73 0 0 0-9.06-3.69zm0 23.38h-.01a10.6 10.6 0 0 1-5.41-1.48l-.39-.23-3.9 1.02 1.04-3.8-.25-.4a10.56 10.56 0 0 1-1.63-5.64c0-5.85 4.76-10.61 10.62-10.61 2.84 0 5.5 1.11 7.5 3.11a10.55 10.55 0 0 1 3.11 7.51c0 5.86-4.76 10.62-10.68 10.62zm5.82-7.95c-.32-.16-1.88-.93-2.18-1.03-.29-.11-.5-.16-.71.16-.21.32-.82 1.03-1.01 1.24-.19.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.59-.95-.85-1.59-1.89-1.78-2.21-.19-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.19.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.71-1.72-.98-2.36-.26-.62-.52-.54-.71-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.11 1.09-1.11 2.65s1.14 3.08 1.3 3.29c.16.21 2.24 3.42 5.43 4.8.76.33 1.35.52 1.81.67.76.24 1.45.21 2 .13.61-.09 1.88-.77 2.15-1.51.27-.74.27-1.38.19-1.51-.08-.13-.29-.21-.61-.37z" />
          </svg>
        )}
        <span className="wa__t">
          <strong>Talk to us!</strong>
          <span>Available 24/7</span>
        </span>
      </button>

      <button
        type="button"
        className={`totop${showTop ? " on" : ""}`}
        aria-label="Back to top"
        onClick={scrollToTop}
      >
        <Icon name="arrow-up" size={20} />
      </button>
    </div>
  );
}
