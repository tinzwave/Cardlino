import { useId } from "react";

type Tone = "dark" | "light";

/**
 * Cardlino shield, redrawn from the client's logo: a navy / green / silver
 * shield, a card chip, and an arrow rising from blue into green.
 * `light` is for dark backgrounds — the navy strokes turn white.
 */
export function Mark({ tone = "dark", className = "" }: { tone?: Tone; className?: string }) {
  const uid = useId().replace(/:/g, "");
  const navy = tone === "light" ? "#ffffff" : "#0a2a5a";
  const cut = tone === "light" ? "#061a3a" : "#ffffff";
  const sw = `sw${uid}`;
  const sv = `sv${uid}`;
  return (
    <svg viewBox="4 5 92 92" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={sw} x1="0" y1="1" x2="1" y2="0">
          <stop offset="0.35" stopColor={tone === "light" ? "#7fa6e0" : "#0f3a78"} />
          <stop offset="0.75" stopColor="#3cc24e" />
        </linearGradient>
        <linearGradient id={sv} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#e6e9ed" />
          <stop offset="1" stopColor="#a9aeb5" />
        </linearGradient>
      </defs>
      <path d="M47 10 15 21.5V50c0 19 14 34 35 43" fill="none" stroke={navy} strokeWidth="9" />
      <path d="M85 63c-5 14-17 24-35 30" fill="none" stroke="#2fae4a" strokeWidth="9" />
      <path d="M63 13.5 85 21.5V50c0 4-.5 8-1.5 11" fill="none" stroke={`url(#${sv})`} strokeWidth="9" />
      <path d="M55 9v38" stroke="#3cc24e" strokeWidth="9" />
      <path d="M55 60v15h20" fill="none" stroke="#2fae4a" strokeWidth="9" />
      <path d="M8 62c6 22 30 24 48 2l21-28" fill="none" stroke={cut} strokeWidth="13" />
      <path d="M8 62c6 22 30 24 48 2l21-28" fill="none" stroke={`url(#${sw})`} strokeWidth="7" strokeLinecap="round" />
      <path d="M85 21 66 29l13 12z" fill="#3cc24e" stroke={cut} strokeWidth="2.5" strokeLinejoin="round" />
      <rect x="25" y="33" width="19" height="16" rx="3.5" fill={`url(#${sv})`} stroke="#0a2a5a" strokeWidth="1.4" />
      <path d="M25 39h6M25 43h6M38 39h6M38 43h6M31 33v16M38 33v16" stroke="#0a2a5a" strokeWidth="1" fill="none" />
    </svg>
  );
}

export default function Logo({ tone = "dark", className = "" }: { tone?: Tone; className?: string }) {
  const word = tone === "light" ? "text-white" : "text-navy";
  const sub = tone === "light" ? "text-white/60" : "text-muted";
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <Mark tone={tone} className="h-10 w-10" />
      <span className="flex flex-col leading-none">
        <span className={`font-display text-[1.22rem] font-semibold tracking-[-0.02em] ${word}`}>Cardlino</span>
        <span className={`mt-1 text-[0.56rem] font-bold uppercase tracking-[0.24em] ${sub}`}>Digital Solutions</span>
      </span>
    </span>
  );
}
