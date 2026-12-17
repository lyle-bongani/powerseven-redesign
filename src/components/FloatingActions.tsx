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
        <Icon name={chatOpen ? "x" : "message-circle"} size={20} />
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
