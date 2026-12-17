export function StampBadge({ light = false }: { light?: boolean }) {
  const id = light ? "ps-stamp-light" : "ps-stamp-dark";
  return (
    <svg
      className="ps-stamp"
      viewBox="0 0 120 120"
      width="112"
      height="112"
      aria-hidden="true"
      style={{ color: light ? "var(--flame)" : "var(--paper)" }}
    >
      <defs>
        <path
          id={id}
          d="M 60,60 m -44,0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
        />
      </defs>
      <circle
        cx="60"
        cy="60"
        r="56"
        fill={light ? "#141808" : "#141808cc"}
        stroke="currentColor"
        strokeWidth="1.25"
      />
      <text
        fill="currentColor"
        fontSize="8.8"
        fontWeight="600"
        letterSpacing="2.4"
        fontFamily="var(--font-sans)"
      >
        <textPath href={`#${id}`} startOffset="0%">
          POWER SEVEN CANVAS · BUILT TO LAST · EST 2002 ·
        </textPath>
      </text>
      <text
        x="60"
        y="65"
        textAnchor="middle"
        fill="currentColor"
        fontSize="16"
        fontWeight="700"
        fontFamily="var(--font-sans)"
      >
        PSC
      </text>
    </svg>
  );
}
