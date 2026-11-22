import type { BrewMethodId } from "#/lib/types";

interface MethodIconProps {
  method: BrewMethodId;
  size?: number;
  strokeWidth?: number;
}

export function MethodIcon({ method, size = 24, strokeWidth = 1.7 }: MethodIconProps) {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };

  if (method === "v60") {
    return (
      <svg {...common}>
        <path d="M5 5h14l-5.2 7.5h-3.6L5 5Z" />
        <path d="M12 12.5V17" />
        <path d="M8.5 20h7" />
        <path d="M9.5 17h5" />
      </svg>
    );
  }

  if (method === "aeropress") {
    return (
      <svg {...common}>
        <rect x="7" y="3" width="10" height="11" rx="2" />
        <path d="M12 3V1.5" />
        <path d="M7 8.5h10" />
        <path d="M9 14v3.5l3 2 3-2V14" />
        <path d="M4 21h16" />
      </svg>
    );
  }

  if (method === "french-press") {
    return (
      <svg {...common}>
        <path d="M8 3h8" />
        <path d="M12 3v5" />
        <rect x="6.5" y="8" width="11" height="12" rx="2.5" />
        <path d="M9.5 12h5" />
        <path d="M9.5 17h5" />
        <path d="M4.5 20h15" />
      </svg>
    );
  }

  if (method === "moka-pot") {
    return (
      <svg {...common}>
        <path d="M7 4.5h10l-1.5 5.5h-7L7 4.5Z" />
        <path d="M8.5 10h7l1.5 7.5h-10L8.5 10Z" />
        <path d="M17 7h2.5l1.5 2" />
        <path d="M7 7H4.5L3 9" />
        <path d="M7 20h10" />
      </svg>
    );
  }

  if (method === "cold-brew") {
    return (
      <svg {...common}>
        <path d="M8 3h8" />
        <path d="M9 3v4l-2 2v9.5A1.5 1.5 0 0 0 8.5 20h7a1.5 1.5 0 0 0 1.5-1.5V9l-2-2V3" />
        <path d="M9 13h6" />
        <path d="M11 17h2" />
      </svg>
    );
  }

  return (
    <svg {...common}>
      <path d="M5 8h12l-1.3 9.5a2 2 0 0 1-2 1.5H8.3a2 2 0 0 1-2-1.5L5 8Z" />
      <path d="M17 10h1.5a2.5 2.5 0 0 1 0 5H16.6" />
      <path d="M9 5c0-1 .7-1.4.7-2.5" />
      <path d="M12.5 5c0-1 .7-1.4.7-2.5" />
    </svg>
  );
}
