export type FenceArtKind = "privacy" | "cedar" | "vinyl" | "chain-link" | "two-rail" | "gate";

const ground = <path d="M4 68h152" strokeWidth="2.5" />;

/** Boards of width `w`, starting at `x`, with a given top shape. */
function boards(count: number, x: number, w: number, step: number, top: "flat" | "point" | "dog") {
  return Array.from({ length: count }, (_, i) => {
    const left = x + i * step;
    const right = left + w;
    const d =
      top === "point"
        ? `M${left} 68V20L${left + w / 2} 12L${right} 20V68`
        : top === "dog"
          ? `M${left} 68V19L${left + 4} 14H${right - 4}L${right} 19V68`
          : `M${left} 68V14H${right}V68`;
    return <path key={i} d={d} />;
  });
}

const drawings: Record<FenceArtKind, React.ReactNode> = {
  privacy: <>{boards(9, 8, 16, 16, "dog")}</>,
  cedar: (
    <>
      {boards(7, 12, 13, 21, "point")}
      <path d="M6 30h6M25 30h8M46 30h8M67 30h8M88 30h8M109 30h8M130 30h8M151 30h4M6 54h6M25 54h8M46 54h8M67 54h8M88 54h8M109 54h8M130 54h8M151 54h4" />
    </>
  ),
  vinyl: (
    <>
      <path d="M10 68V10h10v58M140 68V10h10v58M75 68V10h10v58" />
      <path d="M20 18h55M20 60h55M85 18h55M85 60h55M34 18v42M48 18v42M62 18v42M99 18v42M113 18v42M127 18v42" />
    </>
  ),
  "chain-link": (
    <>
      <path d="M10 68V12M80 68V12M150 68V12M10 16h140" />
      <path
        strokeWidth="1.25"
        d="M10 40l24-24M10 64l48-48M30 68l52-52M54 68l52-52M78 68l52-52M102 68l48-48M126 68l24-24M10 40l28 28M10 16l52 52M34 16l52 52M58 16l52 52M82 16l52 52M106 16l44 44M130 16l20 20"
      />
    </>
  ),
  "two-rail": (
    <>
      <path d="M18 68V24h9v44M76 68V24h9v44M134 68V24h9v44" />
      <path d="M4 32h14M27 32h49M85 32h49M143 32h13M4 48h14M27 48h49M85 48h49M143 48h13" strokeWidth="4" />
    </>
  ),
  gate: (
    <>
      <path d="M22 68V10h12v58M126 68V10h12v58" />
      <path d="M38 62V24q42-20 84 0v38zM38 62l84-38M52 19v43M66 16v46M80 14v48M94 16v46M108 19v43" />
    </>
  ),
};

export function FenceArt({ kind, className }: { kind: FenceArtKind; className?: string }) {
  return (
    <svg
      viewBox="0 0 160 76"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {drawings[kind]}
      {ground}
    </svg>
  );
}
