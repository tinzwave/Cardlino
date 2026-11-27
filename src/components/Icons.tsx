import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;

const base = (p: P, w = 1.7) => ({
  fill: "none",
  stroke: "currentColor",
  strokeWidth: w,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
  ...p,
});

export const ArrowRight = (p: P) => (
  <svg viewBox="0 0 24 24" width="18" height="18" {...base(p)}>
    <path d="M4 12h15M13 6l6 6-6 6" />
  </svg>
);

export const ArrowUpRight = (p: P) => (
  <svg viewBox="0 0 24 24" width="18" height="18" {...base(p)}>
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
);

export const Phone = (p: P) => (
  <svg viewBox="0 0 24 24" width="18" height="18" {...base(p)}>
    <path d="M5 3h3l2 5-2.5 1.5a11 11 0 0 0 7 7L16 14l5 2v3a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2Z" />
  </svg>
);

export const Check = (p: P) => (
  <svg viewBox="0 0 24 24" width="18" height="18" {...base(p, 2.2)}>
    <path d="m5 12.5 4.5 4.5L19 7.5" />
  </svg>
);

export const Menu = (p: P) => (
  <svg viewBox="0 0 24 24" width="24" height="24" {...base(p)}>
    <path d="M4 8h16M4 16h16" />
  </svg>
);

export const Close = (p: P) => (
  <svg viewBox="0 0 24 24" width="24" height="24" {...base(p)}>
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
);

export const WhatsApp = (p: P) => (
  <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" {...p}>
    <path
      fill="currentColor"
      d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.9-4.45 9.9-9.91A9.85 9.85 0 0 0 12.04 2Zm0 18.15h-.01a8.23 8.23 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.25-8.23a8.23 8.23 0 0 1 8.24 8.24c0 4.54-3.7 8.23-8.24 8.23Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.25-.64.81-.79.97-.14.17-.29.19-.54.06a6.7 6.7 0 0 1-3.37-2.94c-.25-.44.25-.41.72-1.36.08-.17.04-.31-.02-.43-.06-.13-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.42h-.48a.92.92 0 0 0-.67.31c-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.24 3.74 1.58.68 2.2.74 2.99.62.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.08.14-1.18-.06-.1-.22-.16-.47-.29Z"
    />
  </svg>
);

/* Service icons — 24px line set */
const L = (p: P, c: React.ReactNode, w = 1.7) => (
  <svg viewBox="0 0 24 24" width="24" height="24" {...base(p, w)}>
    {c}
  </svg>
);

export const Signal = (p: P) => L(p, <><path d="M5 20v-3M10 20v-7M15 20V9M20 20V4" /></>, 2);
export const Wallet = (p: P) => L(p, <><path d="M19 7V5a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-4a2 2 0 0 0 0 4h4v3a1 1 0 0 1-1 1H5a2 2 0 0 1-2-2V6" /><path d="M21 13v4" /></>);
export const Code = (p: P) => L(p, <><path d="m8 8-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14" /></>);
export const Compass = (p: P) => L(p, <><circle cx="12" cy="12" r="9" /><path d="m15.5 8.5-2 5-5 2 2-5Z" /></>);
export const Spark = (p: P) => L(p, <><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18" /></>);
export const Bolt = (p: P) => L(p, <path d="M13 3 5 13.5h6L10 21l8-10.5h-6Z" />);
export const Wifi = (p: P) => L(p, <><path d="M2.5 9a14 14 0 0 1 19 0M5.5 12.5a9.5 9.5 0 0 1 13 0M8.5 16a5 5 0 0 1 7 0" /><path d="M12 19.5h.01" /></>, 2);
export const Tv = (p: P) => L(p, <><rect x="3" y="6" width="18" height="12" rx="2" /><path d="m8 2 4 4 4-4M8 21h8" /></>);
export const Phone2 = (p: P) => L(p, <><rect x="6" y="2.5" width="12" height="19" rx="2.5" /><path d="M10.5 18.5h3" /></>);
export const Shield = (p: P) => L(p, <><path d="M12 3 4.5 6v6c0 4.6 3.2 8 7.5 9.5 4.3-1.5 7.5-4.9 7.5-9.5V6Z" /><path d="m8.8 12 2.2 2.2 4.3-4.4" /></>);
export const Clock = (p: P) => L(p, <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>);
export const Users = (p: P) => L(p, <><circle cx="9" cy="8" r="3.5" /><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.6a3.5 3.5 0 0 1 0 6.8M18 14.2a6.5 6.5 0 0 1 3.5 5.8" /></>);
