export function ToriiGate({ className = "w-24 h-16" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 140 86"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Top curved beam (kasagi) */}
      <path
        d="M8 14C34 22 106 22 132 14L129 22C104 29 36 29 11 22L8 14Z"
        fill="#050505"
      />
      <path
        d="M15 24C38 30 102 30 125 24L124 29C102 34 38 34 16 29L15 24Z"
        fill="#050505"
      />
      {/* Lower horizontal beam (nuki) */}
      <rect x="20" y="42" width="100" height="8" rx="1.5" fill="#050505" />
      {/* Center strut (gakuzuka) */}
      <rect x="65" y="29" width="10" height="15" fill="#050505" />
      {/* Two main pillars (hashira) */}
      <path d="M36 28H46L44 84H34L36 28Z" fill="#050505" />
      <path d="M94 28H104L106 84H96L94 28Z" fill="#050505" />
    </svg>
  );
}

export function MenuPlaque({ title = "MENU" }: { title?: string }) {
  return (
    <div className="relative inline-flex flex-col items-center">
      <ToriiGate className="w-24 h-14 sm:w-28 sm:h-16 -mb-3 relative z-10" />
      <div className="relative px-10 py-3 sm:px-16 sm:py-4">
        <svg
          viewBox="0 0 360 120"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full drop-shadow-[0_10px_24px_rgba(0,0,0,0.35)]"
          aria-hidden="true"
        >
          <path
            d="M24,6 H336 A20,20 0 0 0 354,24 V96 A20,20 0 0 0 336,114 H24 A20,20 0 0 0 6,96 V24 A20,20 0 0 0 24,6 Z"
            fill="#030303"
            stroke="#FFF4E8"
            strokeWidth="3.5"
          />
          <path
            d="M28,12 H332 A15,15 0 0 0 348,28 V92 A15,15 0 0 0 332,108 H28 A15,15 0 0 0 12,92 V28 A15,15 0 0 0 28,12 Z"
            fill="none"
            stroke="#FFF4E8"
            strokeWidth="1.2"
            opacity="0.7"
          />
        </svg>
        <h1 className="relative z-10 font-blades text-[#FFFAFA] text-5xl sm:text-6xl md:text-7xl leading-none tracking-wider select-none">
          {title}
        </h1>
      </div>
    </div>
  );
}

export function Lantern({
  size = "md",
  className = "",
}: {
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const dims =
    size === "lg"
      ? "w-14 h-28 sm:w-20 sm:h-40"
      : size === "sm"
      ? "w-7 h-16 sm:w-9 sm:h-20"
      : "w-10 h-24 sm:w-12 sm:h-28";

  return (
    <svg
      viewBox="0 0 64 132"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${dims} ${className}`}
      aria-hidden="true"
    >
      {/* Hanging string */}
      <line x1="32" y1="0" x2="32" y2="20" stroke="#4D0A10" strokeWidth="2.5" />
      {/* Top cap */}
      <rect x="21" y="19" width="22" height="7" rx="2" fill="#3B0B10" />
      {/* Glowing lantern body */}
      <ellipse cx="32" cy="58" rx="24" ry="34" fill="#FFD13B" />
      <ellipse cx="32" cy="58" rx="18" ry="33" fill="#FFE475" opacity="0.65" />
      {/* Subtle ribs */}
      <path d="M12 42 Q32 48 52 42" stroke="#E09A00" strokeWidth="1.3" opacity="0.65" />
      <path d="M9 58 Q32 64 55 58" stroke="#E09A00" strokeWidth="1.3" opacity="0.65" />
      <path d="M12 74 Q32 80 52 74" stroke="#E09A00" strokeWidth="1.3" opacity="0.65" />
      {/* Bottom cap */}
      <rect x="22" y="90" width="20" height="7" rx="2" fill="#3B0B10" />
      {/* Inner glow dot */}
      <rect x="28" y="51" width="8" height="14" rx="2" fill="#B81120" opacity="0.85" />
      {/* Tassel */}
      <path d="M32 97V118" stroke="#FFD13B" strokeWidth="3" strokeLinecap="round" />
      <path d="M27 104L24 122M37 104L40 122" stroke="#FFB800" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function CornerLattice({
  position,
}: {
  position: "top-left" | "top-right" | "bottom-left" | "bottom-right";
}) {
  const rotation =
    position === "top-left"
      ? ""
      : position === "top-right"
      ? "scale-x-[-1]"
      : position === "bottom-left"
      ? "scale-y-[-1]"
      : "scale-[-1]";

  return (
    <svg
      viewBox="0 0 92 92"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`w-12 h-12 sm:w-16 sm:h-16 pointer-events-none select-none ${rotation}`}
      aria-hidden="true"
    >
      <path
        d="M6 6H52V32H22V18H38V48H6V6Z"
        stroke="#FFFAFA"
        strokeWidth="4.2"
        strokeLinejoin="miter"
      />
      <path
        d="M6 48H22V74H6V48Z"
        stroke="#FFFAFA"
        strokeWidth="4.2"
        strokeLinejoin="miter"
      />
      <path
        d="M52 6H74V20H52V6Z"
        stroke="#FFFAFA"
        strokeWidth="4.2"
        strokeLinejoin="miter"
      />
    </svg>
  );
}
