interface MachineBlueprintProps {
  variant: "a1" | "a1-mini" | "pending";
  modelName: string;
}

/**
 * Precision orthographic CAD schematic rendered in place of unverified or missing
 * official machine photography so no mismatched stock images represent real hardware.
 */
export function MachineBlueprint({ variant, modelName }: MachineBlueprintProps) {
  const isMini = variant === "a1-mini";
  const isPending = variant === "pending";

  return (
    <div
      role="img"
      aria-label={`${modelName} architectural schematic — official photograph pending confirmation`}
      className="relative w-full h-full flex items-center justify-center tech-grid-bg bg-surface-secondary p-6 overflow-hidden"
    >
      {/* Subtle lime focal glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(215,255,63,0.08),transparent_62%)]"
      />

      {/* Top technical status tag */}
      <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
        <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-muted border border-border bg-background/90 px-2.5 py-1 rounded-[4px]">
          {isPending ? "MODEL SLOT · UNCONFIRMED" : "CAD SCHEMATIC · VERIFIED MODEL"}
        </span>
        <span className="font-mono text-[10px] tracking-[0.12em] uppercase text-primary">
          {isMini ? "COMPACT" : isPending ? "TBD" : "FULL DESKTOP"}
        </span>
      </div>

      {/* Orthographic Hardware Silhouette */}
      <svg
        viewBox="0 0 320 220"
        className="w-full max-w-[280px] h-auto relative z-10"
        fill="none"
        aria-hidden="true"
      >
        {/* Base footprint */}
        <rect
          x={isMini ? 78 : 54}
          y="168"
          width={isMini ? 164 : 212}
          height="18"
          rx="2"
          fill="#141914"
          stroke="#485341"
          strokeWidth="1.5"
        />
        {/* Heated bed */}
        <rect
          x={isMini ? 98 : 74}
          y="156"
          width={isMini ? 124 : 172}
          height="8"
          rx="1"
          fill="#0D100D"
          stroke="#D7FF3F"
          strokeOpacity="0.65"
          strokeWidth="1.3"
        />

        {isMini ? (
          /* Cantilever arm style schematic for compact bed-slinger */
          <>
            <rect
              x="76"
              y="52"
              width="16"
              height="116"
              fill="#171D16"
              stroke="#5A6652"
              strokeWidth="1.5"
            />
            <rect
              x="76"
              y="74"
              width="156"
              height="14"
              fill="#1A2118"
              stroke="#5A6652"
              strokeWidth="1.5"
            />
            <rect
              x="148"
              y="70"
              width="28"
              height="32"
              rx="2"
              fill="#080A09"
              stroke="#D7FF3F"
              strokeWidth="1.6"
            />
            <path d="M162 102V112" stroke="#D7FF3F" strokeWidth="1.6" />
          </>
        ) : isPending ? (
          /* Dashed blueprint wireframe for unconfirmed third comparison slot */
          <>
            <rect
              x="68"
              y="46"
              width="184"
              height="122"
              rx="3"
              stroke="#687360"
              strokeWidth="1.5"
              strokeDasharray="6 6"
            />
            <line
              x1="68"
              y1="92"
              x2="252"
              y2="92"
              stroke="#D7FF3F"
              strokeOpacity="0.45"
              strokeDasharray="4 4"
            />
            <circle
              cx="160"
              cy="92"
              r="18"
              stroke="#D7FF3F"
              strokeOpacity="0.6"
              strokeDasharray="3 3"
            />
          </>
        ) : (
          /* Full gantry frame schematic for desktop workhorse */
          <>
            <rect
              x="62"
              y="42"
              width="14"
              height="126"
              fill="#171D16"
              stroke="#5A6652"
              strokeWidth="1.5"
            />
            <rect
              x="244"
              y="42"
              width="14"
              height="126"
              fill="#171D16"
              stroke="#5A6652"
              strokeWidth="1.5"
            />
            <rect
              x="62"
              y="36"
              width="196"
              height="12"
              fill="#1B221A"
              stroke="#5A6652"
              strokeWidth="1.5"
            />
            <rect
              x="62"
              y="84"
              width="196"
              height="12"
              fill="#1A2118"
              stroke="#64725B"
              strokeWidth="1.5"
            />
            <rect
              x="144"
              y="76"
              width="32"
              height="34"
              rx="2"
              fill="#080A09"
              stroke="#D7FF3F"
              strokeWidth="1.6"
            />
            <path d="M160 110V120" stroke="#D7FF3F" strokeWidth="1.6" />
          </>
        )}

        {/* Printed part silhouette on bed */}
        <path
          d="M142 156L148 124H172L178 156Z"
          fill="#22291E"
          stroke="#A6AAA1"
          strokeOpacity="0.7"
          strokeWidth="1.2"
        />

        {/* Dimension guides */}
        <line
          x1={isMini ? 98 : 74}
          y1="198"
          x2={isMini ? 222 : 246}
          y2="198"
          stroke="#485341"
          strokeWidth="1"
        />
        <circle cx={isMini ? 98 : 74} cy="198" r="2" fill="#D7FF3F" />
        <circle cx={isMini ? 222 : 246} cy="198" r="2" fill="#D7FF3F" />
      </svg>

      {/* Bottom notice */}
      <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-center justify-between text-[10px] font-mono tracking-[0.1em] uppercase text-muted border-t border-border/70 pt-2.5">
        <span>{modelName}</span>
        <span>OFFICIAL PHOTO PENDING</span>
      </div>
    </div>
  );
}
