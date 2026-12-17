"use client";

import { useCallback, useRef, useState } from "react";
import { Icon } from "./Icon";

export type BrandingMode = "full-wrap" | "tautliner";

const OPTIONS: { key: BrandingMode; label: string; image: string; alt: string }[] = [
  {
    key: "full-wrap",
    label: "Full Wrap",
    image: "/img/truck-option-1.jpg",
    alt: "Power Seven Canvas full wrap branded truck",
  },
  {
    key: "tautliner",
    label: "Tautliner",
    image: "/img/truck-option-2.jpg",
    alt: "Power Seven Canvas branded tautliner curtain truck",
  },
];

export function CompareSlider({
  wide = false,
  showToggle = true,
}: {
  wide?: boolean;
  showToggle?: boolean;
}) {
  const [mode, setMode] = useState<BrandingMode>("full-wrap");
  const [pct, setPct] = useState(50);
  const boxRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const active = OPTIONS.find((o) => o.key === mode) || OPTIONS[0];

  const updateFromX = useCallback((clientX: number) => {
    const el = boxRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const raw = ((clientX - rect.left) / rect.width) * 100;
    setPct(Math.max(4, Math.min(96, Math.round(raw))));
  }, []);

  return (
    <div style={{ display: "grid", gap: 16 }}>
      {showToggle && (
        <div
          className="row"
          role="group"
          aria-label="Branding option"
          style={{ gap: 8 }}
        >
          {OPTIONS.map((opt) => {
            const on = mode === opt.key;
            return (
              <button
                key={opt.key}
                type="button"
                className={`ps-btn ps-btn--sm ${on ? "ps-btn--accent" : "ps-btn--outline"}`}
                aria-pressed={on}
                onClick={() => setMode(opt.key)}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      )}

      <div
        ref={boxRef}
        className={`cmp rv${wide ? " cmp--wide" : ""}`}
        style={{ ["--p" as string]: `${pct}%` }}
        onPointerDown={(e) => {
          dragging.current = true;
          (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
          updateFromX(e.clientX);
        }}
        onPointerMove={(e) => {
          if (dragging.current) updateFromX(e.clientX);
        }}
        onPointerUp={() => {
          dragging.current = false;
        }}
        onPointerCancel={() => {
          dragging.current = false;
        }}
      >
        <img
          src="/img/truck-base.jpg"
          alt="Original unbranded truck"
          loading="lazy"
          draggable={false}
        />
        <img
          className="cmp__over"
          src={active.image}
          alt={active.alt}
          loading="lazy"
          draggable={false}
        />
        <span className="ps-badge ps-badge--custom ps-on-photo">
          <Icon name="printer" size={14} />
          PSC Branded · {active.label}
        </span>
        <span className="ps-badge ps-badge--plain ps-on-photo ps-on-photo--right">
          Original
        </span>
        <div className="cmp__line">
          <button
            type="button"
            className="ps-btn ps-btn--light ps-btn--icon cmp__knob"
            role="slider"
            aria-label="Drag to compare original and branded truck"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={pct}
            onKeyDown={(e) => {
              if (e.key === "ArrowLeft") setPct((v) => Math.max(4, v - 5));
              if (e.key === "ArrowRight") setPct((v) => Math.min(96, v + 5));
            }}
          >
            <Icon name="move-horizontal" size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
