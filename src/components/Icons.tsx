import type { SVGProps } from "react";

export type IconName =
  | "arrow"
  | "phone"
  | "mail"
  | "pin"
  | "clock"
  | "whatsapp"
  | "route"
  | "box"
  | "message"
  | "check"
  | "truck"
  | "home"
  | "building"
  | "package"
  | "search"
  | "swap"
  | "shield"
  | "clipboard"
  | "star";

const paths: Record<IconName, React.ReactNode> = {
  arrow: (
    <>
      <path d="M4 12h15" />
      <path d="M13 6l6 6-6 6" />
    </>
  ),
  phone: (
    <path d="M6.6 3.8h2.6l1.4 3.9-1.9 1.4a11.8 11.8 0 0 0 5.2 5.2l1.4-1.9 3.9 1.4v2.6a2 2 0 0 1-2.2 2A16.4 16.4 0 0 1 4.6 6a2 2 0 0 1 2-2.2z" />
  ),
  mail: (
    <>
      <rect x="3" y="5.5" width="18" height="13" rx="2.2" />
      <path d="M3.8 7l8.2 6 8.2-6" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21s7-5.6 7-11.2A7 7 0 0 0 5 9.8C5 15.4 12 21 12 21z" />
      <circle cx="12" cy="9.8" r="2.4" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 1.8" />
    </>
  ),
  whatsapp: (
    <path d="M12 3.5a8.4 8.4 0 0 0-7.2 12.7L3.6 20.4l4.3-1.2A8.4 8.4 0 1 0 12 3.5zm4.3 11.8c-.2.6-1.1 1.1-1.6 1.2-.4 0-.9.1-1.5-.1a10.7 10.7 0 0 1-5.1-4.5c-.5-.9-.7-1.7-.6-2.4.1-.5.5-1.2 1-1.4.3-.2.7-.1.9.2l.9 1.5c.1.3.1.5-.1.8l-.4.6c-.1.2-.1.4 0 .6a7.4 7.4 0 0 0 3 2.6c.2.1.4.1.6-.1l.6-.6c.2-.2.4-.2.6-.1l1.6.8c.2.1.3.4.2.6z" />
  ),
  route: (
    <>
      <circle cx="6" cy="18" r="2.2" />
      <circle cx="18" cy="6" r="2.2" />
      <path d="M8.2 18h5.3a3.5 3.5 0 0 0 3.5-3.5v-1a3 3 0 0 0-3-3h-4a3 3 0 0 1-3-3v-.3" />
    </>
  ),
  box: (
    <>
      <path d="M3.5 8.2 12 3.5l8.5 4.7v7.6L12 20.5l-8.5-4.7V8.2z" />
      <path d="M3.8 8.3 12 12.8l8.2-4.5" />
      <path d="M12 12.8v7.7" />
    </>
  ),
  message: (
    <path d="M4 5.5h16a1.5 1.5 0 0 1 1.5 1.5v8.5a1.5 1.5 0 0 1-1.5 1.5H9.5L4.5 20v-3H4a1.5 1.5 0 0 1-1.5-1.5V7A1.5 1.5 0 0 1 4 5.5z" />
  ),
  check: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M8 12.3l2.6 2.6L16 9.5" />
    </>
  ),
  truck: (
    <>
      <path d="M2.5 6.5h11v9.5h-11z" />
      <path d="M13.5 9.5h3.6l3.4 3.5v3h-7z" />
      <circle cx="6.5" cy="17.5" r="1.8" />
      <circle cx="16.8" cy="17.5" r="1.8" />
    </>
  ),
  home: (
    <>
      <path d="M3.5 11.2 12 4l8.5 7.2" />
      <path d="M5.8 9.8V20h12.4V9.8" />
      <path d="M10 20v-5.5h4V20" />
    </>
  ),
  building: (
    <>
      <rect x="5" y="3.5" width="14" height="17" rx="1.5" />
      <path d="M9 8h2M13 8h2M9 11.5h2M13 11.5h2M9 15h2M13 15h2M10.5 20.5v-2.5h3v2.5" />
    </>
  ),
  package: (
    <>
      <rect x="4" y="7" width="16" height="13" rx="2" />
      <path d="M4 11.5h16M9.5 7V4.5h5V7M12 11.5V20" />
    </>
  ),
  search: (
    <>
      <circle cx="10.8" cy="10.8" r="6.3" />
      <path d="M15.5 15.5 20 20" />
    </>
  ),
  swap: (
    <>
      <path d="M7 4.5v15M7 4.5 3.8 7.8M7 4.5l3.2 3.3" />
      <path d="M17 19.5v-15M17 19.5l3.2-3.3M17 19.5l-3.2-3.3" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3.5 19 6v5.6c0 4.3-2.9 7.4-7 8.9-4.1-1.5-7-4.6-7-8.9V6l7-2.5z" />
      <path d="M9 12l2.2 2.2L15.2 10" />
    </>
  ),
  clipboard: (
    <>
      <rect x="5" y="4.5" width="14" height="16.5" rx="2.2" />
      <rect x="8.5" y="2.8" width="7" height="3.8" rx="1.3" fill="currentColor" stroke="none" />
      <path d="M9 11h6M9 14.6h6M9 18.2h4" />
    </>
  ),
  star: (
    <path
      d="M12 3.4l2.65 5.37 5.93.86-4.29 4.18 1.01 5.9L12 16.93l-5.3 2.78 1.01-5.9L3.42 9.63l5.93-.86L12 3.4z"
      fill="currentColor"
      stroke="none"
    />
  ),
};

export function Icon({
  name,
  size = 18,
  ...rest
}: { name: IconName; size?: number } & SVGProps<SVGSVGElement>) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      {paths[name]}
    </svg>
  );
}

/**
 * Hizmet kartlarında kullanılan iki tonlu özel illüstrasyonlar.
 * Renkler currentColor ve --glyph-accent değişkeni üzerinden kart temasıyla uyum sağlar.
 */
export function ServiceGlyph({ slug, size = 44 }: { slug: string; size?: number }) {
  const base: SVGProps<SVGSVGElement> = {
    width: size,
    height: size,
    viewBox: "0 0 48 48",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.6,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
    focusable: "false",
  };

  switch (slug) {
    case "evden-eve-nakliyat":
      return (
        <svg {...base}>
          {/* house */}
          <path d="M8 22 24 9 40 22" />
          <path d="M11 21v18h26V21" />
          <rect x="20" y="28" width="8" height="11" rx="1.4" />
          <path d="M20 33.5h8" />
          <rect x="14" y="24" width="5" height="5" rx="1" fill="var(--glyph-accent)" />
          <rect x="29" y="24" width="5" height="5" rx="1" fill="var(--glyph-accent)" />
          {/* moving box in front */}
          <rect x="5" y="33" width="12" height="9" rx="1.6" fill="var(--glyph-accent)" />
          <path d="M5 36.5h12M11 33v9" strokeWidth="1.2" />
          <path d="M4 42h40" opacity=".35" />
        </svg>
      );
    case "sehirler-arasi-nakliyat":
      return (
        <svg {...base}>
          {/* road */}
          <path d="M3 40h42" strokeWidth="2.2" />
          <path d="M8 40v-3M16 40v-3M24 40v-3M32 40v-3M40 40v-3" opacity=".4" strokeWidth="1.2" />
          {/* truck */}
          <rect x="6" y="22" width="20" height="11" rx="2" fill="var(--glyph-accent)" />
          <path d="M26 26h6.5l4.5 4.5V33h-11" />
          <circle cx="12" cy="34.5" r="2.6" />
          <circle cx="12" cy="34.5" r="1" fill="currentColor" stroke="none" />
          <circle cx="31" cy="34.5" r="2.6" />
          <circle cx="31" cy="34.5" r="1" fill="currentColor" stroke="none" />
          {/* location pin */}
          <path
            d="M38 6a4.6 4.6 0 0 0-4.6 4.6c0 3.4 4.6 7.6 4.6 7.6s4.6-4.2 4.6-7.6A4.6 4.6 0 0 0 38 6z"
            fill="var(--glyph-accent)"
          />
          <circle cx="38" cy="10.6" r="1.6" fill="currentColor" stroke="none" />
        </svg>
      );
    case "ofis-ve-is-yeri-tasimaciligi":
      return (
        <svg {...base}>
          {/* tall office building */}
          <rect x="7" y="8" width="15" height="32" rx="2" fill="var(--glyph-accent)" />
          <path d="M10 13h3M15 13h4M10 18h3M15 18h4M10 23h3M15 23h4M10 28h3M15 28h4" strokeWidth="1.4" />
          <path d="M12 40v-6h5v6" />
          {/* second building */}
          <rect x="26" y="18" width="13" height="22" rx="2" />
          <path d="M29 23h2.5M33.5 23h2.5M29 28h2.5M33.5 28h2.5M29 33h2.5M33.5 33h2.5" strokeWidth="1.4" />
          {/* moving cart with box */}
          <rect x="2" y="34" width="9" height="7" rx="1.4" fill="var(--glyph-accent)" />
          <path d="M2 37h9" strokeWidth="1.2" />
          <circle cx="4.2" cy="42.5" r="1.3" />
          <circle cx="8.8" cy="42.5" r="1.3" />
          <path d="M4 44h38" opacity=".35" />
        </svg>
      );
    default:
      return (
        <svg {...base}>
          {/* stacked boxes */}
          <rect x="9" y="24" width="18" height="12" rx="2" fill="var(--glyph-accent)" />
          <path d="M9 29h18M18 24v12" strokeWidth="1.3" />
          <rect x="13" y="13" width="16" height="11" rx="2" />
          <path d="M13 18.5h16M21 13v11" strokeWidth="1.3" />
          {/* small item on top */}
          <path d="M30 9l4 2.5-4 2.5-4-2.5 4-2.5z" fill="var(--glyph-accent)" />
          <path d="M26 11.5v3l4 2.5 4-2.5v-3" />
          <path d="M7 40h34" opacity=".35" />
        </svg>
      );
  }
}

export function trustIcon(name: string): IconName {
  switch (name) {
    case "route":
      return "route";
    case "box":
      return "box";
    case "message":
      return "message";
    default:
      return "check";
  }
}
