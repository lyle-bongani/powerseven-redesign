"use client";

import { useEffect, useState } from "react";
import { Icon } from "./Icon";

export function FloatingActions() {
  const [showTop, setShowTop] = useState(false);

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

  return (
    <div className="floats" aria-label="Quick actions">
      <a
        className="wa"
        href="https://wa.me/263783836348"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Talk to us on WhatsApp, available 24/7"
      >
        <Icon name="message-circle" size={20} />
        <span className="wa__t">
          <strong>Talk to us!</strong>
          <span>Available 24/7</span>
        </span>
      </a>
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
