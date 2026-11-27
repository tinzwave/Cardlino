"use client";

import { useEffect, useState } from "react";
import Logo from "./Logo";
import { NAV, SITE } from "@/lib/site";
import { Close, Menu, Phone } from "./Icons";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-500 ${
        scrolled || open ? "bg-white/90 shadow-[0_1px_0_var(--color-line)] backdrop-blur-xl" : "bg-transparent"
      }`}
    >
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2">
        Skip to content
      </a>
      <div className="mx-auto flex h-[76px] max-w-[1240px] items-center justify-between gap-6 px-5 sm:px-8">
        <a href="#top" aria-label="Cardlino Digital Solutions — back to top">
          <Logo />
        </a>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-1 rounded-full border border-line bg-white/70 p-1 backdrop-blur">
            {NAV.map((n) => (
              <li key={n.href}>
                <a href={n.href} className="block rounded-full px-4 py-2 text-[0.88rem] font-semibold text-navy/75 transition-colors hover:bg-mist hover:text-navy">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a href={`tel:${SITE.phone.intl}`} className="btn btn-navy hidden !min-h-[44px] !px-5 !text-[0.85rem] sm:inline-flex">
            <Phone width={16} height={16} /> {SITE.phone.display}
          </a>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-white text-navy lg:hidden"
          >
            {open ? <Close width={20} height={20} /> : <Menu width={20} height={20} />}
          </button>
        </div>
      </div>

      {/* Mobile panel */}
      <div
        id="mobile-nav"
        inert={!open}
        className={`grid overflow-hidden transition-[grid-template-rows] duration-500 ease-out-soft lg:hidden ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
      >
        <div className="min-h-0">
          <nav aria-label="Mobile" className="mx-5 mb-5 rounded-3xl border border-line bg-white p-3 shadow-[0_30px_60px_-30px_rgb(10_42_90/0.3)] sm:mx-8">
            <ul>
              {NAV.map((n) => (
                <li key={n.href}>
                  <a href={n.href} onClick={() => setOpen(false)} className="block rounded-2xl px-4 py-3.5 text-lg font-semibold text-navy hover:bg-mist">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
            <a href={`tel:${SITE.phone.intl}`} className="btn btn-navy mt-2 w-full">
              <Phone width={16} height={16} /> Call {SITE.phone.display}
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}
