"use client";

import { useState, type FormEvent } from "react";
import { SERVICES, wa } from "@/lib/site";
import { ArrowRight, WhatsApp } from "./Icons";

/** Builds a neat WhatsApp message — nothing is stored on the site. */
export default function EnquiryForm() {
  const [error, setError] = useState("");

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) || "").trim();
    if (!get("name") || !get("phone")) {
      setError("Please add your name and phone number so we can reach you.");
      return;
    }
    setError("");
    const lines = ["Hello Cardlino Digital Solutions,", "", `Name: ${get("name")}`, `Phone: ${get("phone")}`];
    if (get("service")) lines.push(`Service: ${get("service")}`);
    if (get("business")) lines.push(`Business: ${get("business")}`);
    if (get("message")) lines.push(`Details: ${get("message")}`);
    window.open(wa(lines.join("\n")), "_blank", "noopener,noreferrer");
  };

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-4 sm:grid-cols-2">
      <label className="block">
        <span className="mb-2 block text-sm font-semibold text-navy">Full name</span>
        <input name="name" autoComplete="name" required className="field" placeholder="Your name" />
      </label>
      <label className="block">
        <span className="mb-2 block text-sm font-semibold text-navy">Phone / WhatsApp</span>
        <input name="phone" type="tel" inputMode="tel" autoComplete="tel" required className="field" placeholder="080…" />
      </label>
      <label className="block">
        <span className="mb-2 block text-sm font-semibold text-navy">Service</span>
        <select name="service" className="field" defaultValue="">
          <option value="">Choose a service…</option>
          {SERVICES.map((p) => (
            <option key={p.id}>{p.name}</option>
          ))}
          <option>Something else</option>
        </select>
      </label>
      <label className="block">
        <span className="mb-2 block text-sm font-semibold text-navy">Business <span className="font-normal text-muted">(optional)</span></span>
        <input name="business" autoComplete="organization" className="field" placeholder="Business name" />
      </label>
      <label className="block sm:col-span-2">
        <span className="mb-2 block text-sm font-semibold text-navy">How can we help?</span>
        <textarea name="message" rows={4} className="field resize-none" placeholder="e.g. 2GB MTN data for 0803…, or a website for my shop." />
      </label>
      {error && (
        <p role="alert" className="text-sm font-medium text-[#b42318] sm:col-span-2">
          {error}
        </p>
      )}
      <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <button type="submit" className="btn btn-navy w-full sm:w-auto">
          <WhatsApp width={18} height={18} /> Send on WhatsApp <ArrowRight />
        </button>
        <p className="text-xs text-muted">Opens WhatsApp with your message ready to send.</p>
      </div>
    </form>
  );
}
