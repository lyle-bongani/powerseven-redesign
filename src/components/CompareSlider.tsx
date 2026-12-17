"use client";

import { useCallback, useRef, useState } from "react";
import { Icon } from "./Icon";

export function CompareSlider({ wide = false }: { wide?: boolean }) {
  const [pct, setPct] = useState(50);
  const boxRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const updateFromX = useCallback((clientX: number) => {
    const el = boxRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const raw = ((clientX - rect.left) / rect.width) * 100;
    setPct(Math.max(4, Math.min(96, Math.round(raw))));
  }, []);

  return (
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
      <img src="/img/truck-plain-tautliner.webp" alt="Original plain tautliner truck" loading="lazy" />
      <img
        className="cmp__over"
        src="/img/truck-full-wrap.jpg"
        alt="Power Seven Canvas branded truck wrap"
        loading="lazy"
      />
      <span className="ps-badge ps-badge--custom ps-on-photo">
        <Icon name="printer" size={14} />
        PSC branded
      </span>
      <span className="ps-badge ps-badge--plain ps-on-photo ps-on-photo--right">Original</span>
      <div className="cmp__line">
        <button
          type="button"
          className="ps-btn ps-btn--light ps-btn--icon cmp__knob"
          role="slider"
          aria-label="Drag to compare plain and branded truck"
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
  );
}
