import type { ReactNode } from "react";
import Header from "@/components/Header";
import Logo, { Mark } from "@/components/Logo";
import EnquiryForm from "@/components/EnquiryForm";
import RevealObserver from "@/components/RevealObserver";
import {
  ArrowRight,
  ArrowUpRight,
  Bolt,
  Check,
  Clock,
  Code,
  Compass,
  Phone,
  Phone2,
  Shield,
  Signal,
  Spark,
  Tv,
  Users,
  Wallet,
  WhatsApp,
  Wifi,
} from "@/components/Icons";
import { NAV, PILLARS, SERVICES, SITE, STEPS, wa, type ServiceIcon } from "@/lib/site";

const ICONS: Record<ServiceIcon, (p: { width?: number; height?: number; className?: string }) => ReactNode> = {
  signal: Signal,
  wallet: Wallet,
  code: Code,
  compass: Compass,
  spark: Spark,
};

const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

async function Year() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}

export default function Home() {
  return (
    <>
      <RevealObserver />
      <Header />
      <main id="main">
        <Hero />
        <Ticker />
        <Services />
        <Why />
        <How />
        <CtaBand />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

/* ───────────────────────────── Hero ───────────────────────────── */

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-[76px]">
      <div aria-hidden className="grid-lines absolute inset-0" />
      <div aria-hidden className="absolute -right-40 top-10 h-[520px] w-[520px] rounded-full bg-green/15 blur-[120px]" />
      <div aria-hidden className="absolute -left-40 bottom-0 h-[420px] w-[420px] rounded-full bg-blue/10 blur-[120px]" />

      <div className="relative mx-auto grid max-w-[1240px] items-center gap-14 px-5 pb-20 pt-12 sm:px-8 lg:grid-cols-[1.08fr_1fr] lg:gap-10 lg:pb-28 lg:pt-20">
        <div>
          <p className="fade-up inline-flex items-center gap-2.5 rounded-full border border-line bg-white/80 py-1.5 pl-2 pr-4 text-[0.8rem] font-semibold text-navy backdrop-blur" style={d(0)}>
            <span className="pulse-dot h-2 w-2 rounded-full bg-green" />
            CAC-registered technology business
          </p>
          <h1 className="h-display fade-up mt-6 text-[2.6rem] text-navy sm:text-[3.6rem] lg:text-[4.3rem]" style={d(90)}>
            Empowering lives through <span className="text-brand">technology.</span>
          </h1>
          <p className="fade-up mt-6 max-w-[34rem] text-[1.06rem] leading-relaxed text-muted sm:text-lg" style={d(180)}>
            VTU services, digital financial solutions, software development and IT consultancy, all from one
            team whose goal is to make technology simple, accessible and reliable.
          </p>
          <div className="fade-up mt-9 flex flex-col gap-3 sm:flex-row" style={d(270)}>
            <a href={wa("Hello Cardlino, I’d like to buy airtime / data.")} target="_blank" rel="noopener noreferrer" className="btn btn-green">
              <WhatsApp width={18} height={18} /> Buy airtime &amp; data
            </a>
            <a href="#services" className="btn btn-ghost">
              Explore services <ArrowRight />
            </a>
          </div>
          <ul className="fade-up mt-10 grid max-w-[34rem] grid-cols-3 gap-4 border-t border-line pt-6" style={d(360)}>
            {[
              { icon: Clock, label: "Fast top-ups" },
              { icon: Shield, label: "Every order confirmed" },
              { icon: Users, label: "Real people, real help" },
            ].map(({ icon: Icon, label }) => (
              <li key={label} className="flex flex-col gap-2 text-[0.84rem] font-semibold leading-snug text-navy sm:flex-row sm:items-center">
                <Icon width={20} height={20} className="shrink-0 text-green-deep" />
                {label}
              </li>
            ))}
          </ul>
        </div>

        <div className="fade-up relative mx-auto w-full max-w-[460px]" style={d(200)}>
          <PhoneMock />
        </div>
      </div>
    </section>
  );
}

function PhoneMock() {
  const actions = [
    { icon: Phone2, label: "Airtime" },
    { icon: Wifi, label: "Data" },
    { icon: Bolt, label: "Electricity" },
    { icon: Tv, label: "Cable TV" },
  ];
  const recent = [
    { t: "MTN Data · 2GB", a: "₦1,000", tone: "bg-[#fff4cc] text-[#8a6a00]", i: Wifi },
    { t: "Electricity token", a: "₦5,000", tone: "bg-green/12 text-green-ink", i: Bolt },
    { t: "Airtel Airtime", a: "₦500", tone: "bg-[#ffe5e5] text-[#b42318]", i: Phone2 },
  ];
  return (
    <div className="relative">
      {/* Phone */}
      <div className="relative mx-auto w-[300px] rounded-[2.8rem] bg-navy-deep p-2.5 shadow-[0_50px_100px_-30px_rgb(6_26_58/0.55)] sm:w-[320px]">
        <div className="overflow-hidden rounded-[2.3rem] bg-mist">
          <div className="flex items-center justify-between px-6 pb-2 pt-4 text-[0.68rem] font-bold text-navy">
            <span>9:41</span>
            <span className="h-5 w-20 rounded-full bg-navy-deep" />
            <span className="flex items-center gap-1">
              <Signal width={13} height={13} />
            </span>
          </div>

          <div className="px-4 pb-5">
            <div className="flex items-center justify-between py-2">
              <div>
                <p className="text-[0.7rem] text-muted">Welcome back</p>
                <p className="font-display text-[0.95rem] font-semibold text-navy">Your wallet</p>
              </div>
              <Mark className="h-8 w-8" />
            </div>

            {/* Card */}
            <div className="relative mt-2 overflow-hidden rounded-2xl bg-gradient-to-br from-navy via-blue to-navy-deep p-4 text-white">
              <div aria-hidden className="absolute -right-8 -top-10 h-32 w-32 rounded-full bg-green/30 blur-2xl" />
              <div className="relative flex items-start justify-between">
                <p className="text-[0.66rem] font-semibold uppercase tracking-[0.16em] text-white/60">Balance</p>
                <span className="h-6 w-8 rounded-md bg-gradient-to-br from-[#eef0f3] to-[#a9aeb5]" />
              </div>
              <p className="relative mt-2 font-display text-[1.6rem] font-semibold tracking-tight">₦24,500.00</p>
              <div className="relative mt-3 flex items-center justify-between text-[0.66rem] text-white/60">
                <span>•••• 0162</span>
                <span className="rounded-full bg-green px-2.5 py-1 font-bold text-navy-deep">+ Fund</span>
              </div>
            </div>

            {/* Quick actions */}
            <div className="mt-4 grid grid-cols-4 gap-2">
              {actions.map(({ icon: Icon, label }) => (
                <div key={label} className="flex flex-col items-center gap-1.5 rounded-xl bg-white py-3 shadow-[0_1px_0_var(--color-line)]">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-navy/[0.06] text-navy">
                    <Icon width={16} height={16} />
                  </span>
                  <span className="text-[0.6rem] font-semibold text-navy">{label}</span>
                </div>
              ))}
            </div>

            {/* Recent */}
            <p className="mt-5 text-[0.7rem] font-bold text-navy">Recent</p>
            <ul className="mt-2 space-y-2">
              {recent.map(({ t, a, tone, i: Icon }) => (
                <li key={t} className="flex items-center gap-3 rounded-xl bg-white px-3 py-2.5">
                  <span className={`flex h-8 w-8 items-center justify-center rounded-lg ${tone}`}>
                    <Icon width={15} height={15} />
                  </span>
                  <span className="flex-1">
                    <span className="block text-[0.7rem] font-semibold text-navy">{t}</span>
                    <span className="block text-[0.6rem] text-green-ink">Successful</span>
                  </span>
                  <span className="text-[0.72rem] font-bold text-navy">{a}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Floating confirmations */}
      <div className="float-slow absolute -left-2 bottom-[18%] w-[210px] rounded-2xl border border-line bg-white/95 p-3.5 shadow-[0_24px_50px_-20px_rgb(10_42_90/0.35)] backdrop-blur sm:-left-16">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-green text-white">
            <Check width={16} height={16} />
          </span>
          <span>
            <span className="block text-[0.78rem] font-bold text-navy">Top-up successful</span>
            <span className="block text-[0.68rem] text-muted">2GB data delivered</span>
          </span>
        </div>
      </div>
      <div className="float-slow absolute -right-1 -top-5 hidden rounded-2xl border border-line bg-white/95 px-4 py-3 shadow-[0_24px_50px_-20px_rgb(10_42_90/0.35)] backdrop-blur sm:block sm:-right-12" style={{ animationDelay: "-3s" }}>
        <span className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-navy text-white">
            <Code width={16} height={16} />
          </span>
          <span>
            <span className="block text-[0.74rem] font-bold text-navy">Web &amp; mobile apps</span>
            <span className="block text-[0.64rem] text-muted">Built for your business</span>
          </span>
        </span>
      </div>
    </div>
  );
}

/* ──────────────────────────── Ticker ──────────────────────────── */

function Ticker() {
  const items = [...SERVICES.map((s) => s.name), "Simple", "Accessible", "Reliable"];
  return (
    <div className="overflow-hidden border-y border-line bg-white py-5" aria-hidden>
      <div className="ticker">
        {[0, 1].map((k) => (
          <div key={k} className="flex shrink-0 items-center">
            {items.map((t) => (
              <span key={t} className="flex items-center gap-6 px-6 font-display text-[1.05rem] font-medium text-navy/80">
                {t}
                <span className="h-1.5 w-1.5 rotate-45 bg-green" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─────────────────────────── Services ─────────────────────────── */

function SectionHead({ eyebrow, title, text, light = false }: { eyebrow: string; title: ReactNode; text?: string; light?: boolean }) {
  return (
    <div className="max-w-[40rem]">
      <p className={`eyebrow reveal ${light ? "text-white/70" : "text-green-ink"}`}>{eyebrow}</p>
      <h2 className={`h-section reveal mt-4 text-[2.1rem] sm:text-[2.8rem] ${light ? "text-white" : "text-navy"}`} style={d(80)}>
        {title}
      </h2>
      {text && (
        <p className={`reveal mt-5 text-[1.05rem] leading-relaxed ${light ? "text-white/70" : "text-muted"}`} style={d(160)}>
          {text}
        </p>
      )}
    </div>
  );
}

function Services() {
  const [vtu, fin, ...rest] = SERVICES;
  return (
    <section id="services" className="py-24 sm:py-32">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHead
            eyebrow="What we do"
            title={<>Everything digital, under one trusted name.</>}
            text="Five services, one dependable team. Whether you need a quick top-up or a full software build, you deal with people who answer the phone."
          />
          <a href="#contact" className="btn btn-ghost reveal self-start lg:self-auto" style={d(200)}>
            Talk to us <ArrowUpRight />
          </a>
        </div>

        <div className="mt-14 grid gap-4 lg:grid-cols-6">
          {/* VTU — feature card */}
          <article className="reveal relative overflow-hidden rounded-[1.75rem] bg-navy p-7 text-white sm:p-9 lg:col-span-4">
            <div aria-hidden className="absolute -right-20 -top-24 h-72 w-72 rounded-full bg-green/25 blur-3xl" />
            <Mark tone="light" className="pointer-events-none absolute -bottom-16 -right-10 h-64 w-64 opacity-[0.07]" />
            <div className="relative grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
              <div>
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-green text-navy-deep">
                  <Signal />
                </span>
                <h3 className="mt-6 font-display text-[1.7rem] font-semibold tracking-tight">{vtu.name}</h3>
                <p className="mt-3 max-w-[28rem] leading-relaxed text-white/70">{vtu.text}</p>
                <a href={wa("Hello Cardlino, I’d like to make a VTU purchase.")} target="_blank" rel="noopener noreferrer" className="btn btn-green mt-7 !min-h-[46px] !px-5">
                  <WhatsApp width={17} height={17} /> Top up now
                </a>
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                {[
                  { i: Phone2, l: "Airtime" },
                  { i: Wifi, l: "Data" },
                  { i: Bolt, l: "Electricity" },
                  { i: Tv, l: "Cable TV" },
                ].map(({ i: Icon, l }) => (
                  <div key={l} className="flex w-[124px] flex-col gap-3 rounded-2xl border border-white/10 bg-white/[0.06] p-4 backdrop-blur">
                    <Icon width={20} height={20} className="text-green" />
                    <span className="text-sm font-semibold">{l}</span>
                  </div>
                ))}
              </div>
            </div>
          </article>

          {/* Finance */}
          <ServiceCard s={fin} className="lg:col-span-2" delay={80}>
            <div aria-hidden className="mt-7 flex h-20 items-end gap-2">
              {[38, 55, 46, 70, 62, 88, 100].map((h, i) => (
                <span key={i} className="flex-1 rounded-t-md bg-gradient-to-t from-blue/80 to-green/80" style={{ height: `${h}%`, opacity: 0.35 + i * 0.1 }} />
              ))}
            </div>
          </ServiceCard>

          {rest.map((s, i) => (
            <ServiceCard key={s.id} s={s} className="lg:col-span-2" delay={i * 80} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceCard({ s, className = "", delay = 0, children }: { s: (typeof SERVICES)[number]; className?: string; delay?: number; children?: ReactNode }) {
  const Icon = ICONS[s.icon];
  return (
    <article className={`reveal group flex flex-col rounded-[1.75rem] border border-line bg-white p-7 transition-[border-color,box-shadow] duration-500 hover:border-navy/20 hover:shadow-[0_30px_60px_-35px_rgb(10_42_90/0.35)] sm:p-8 ${className}`} style={d(delay)}>
      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-mist text-navy transition-colors duration-500 group-hover:bg-navy group-hover:text-green">
        <Icon />
      </span>
      <h3 className="mt-6 font-display text-[1.3rem] font-semibold tracking-tight text-navy">{s.name}</h3>
      <p className="mt-3 leading-relaxed text-muted">{s.text}</p>
      {children}
      <ul className="mt-auto flex flex-wrap gap-2 pt-6">
        {s.points.map((p) => (
          <li key={p} className="rounded-full bg-mist px-3 py-1.5 text-[0.78rem] font-semibold text-navy/80">
            {p}
          </li>
        ))}
      </ul>
    </article>
  );
}

/* ──────────────────────────── Why ─────────────────────────────── */

function Why() {
  return (
    <section id="why" className="relative overflow-hidden bg-navy-deep py-24 text-white sm:py-32">
      <div aria-hidden className="absolute inset-0 opacity-60 [background-image:radial-gradient(rgb(255_255_255/0.07)_1px,transparent_1px)] [background-size:24px_24px]" />
      <div aria-hidden className="absolute -left-32 top-1/3 h-96 w-96 rounded-full bg-blue/40 blur-[120px]" />
      <div className="relative mx-auto grid max-w-[1240px] gap-16 px-5 sm:px-8 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
        <div>
          <p className="eyebrow reveal text-white/60">Why Cardlino</p>
          <blockquote className="reveal mt-6 font-display text-[2rem] font-medium leading-[1.15] tracking-tight sm:text-[2.7rem]" style={d(80)}>
            “Our goal is to make technology <span className="text-green">simple</span>,{" "}
            <span className="text-green">accessible</span> and <span className="text-green">reliable</span>.”
          </blockquote>
          <p className="reveal mt-7 max-w-[32rem] leading-relaxed text-white/65" style={d(160)}>
            Cardlino Digital Solutions is a CAC-registered technology business. We exist so that buying data,
            paying a bill or building your first app never feels complicated.
          </p>
          <dl className="reveal mt-12 grid grid-cols-3 gap-4 border-t border-white/10 pt-8" style={d(240)}>
            {[
              { k: "5", v: "Core services" },
              { k: "1", v: "Number to call" },
              { k: "CAC", v: "Registered" },
            ].map(({ k, v }) => (
              <div key={v}>
                <dt className="font-display text-[2rem] font-semibold tracking-tight text-white sm:text-[2.4rem]">{k}</dt>
                <dd className="mt-1 text-sm text-white/60">{v}</dd>
              </div>
            ))}
          </dl>
        </div>

        <ol className="space-y-4">
          {PILLARS.map((p, i) => (
            <li key={p.word} className="reveal group rounded-[1.5rem] border border-white/10 bg-white/[0.04] p-7 transition-colors duration-500 hover:bg-white/[0.07]" style={d(i * 100)}>
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="font-display text-[1.5rem] font-semibold tracking-tight">{p.word}</h3>
                <span className="font-display text-sm text-green">0{i + 1}</span>
              </div>
              <p className="mt-3 leading-relaxed text-white/65">{p.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ──────────────────────────── How ─────────────────────────────── */

function How() {
  return (
    <section id="how" className="py-24 sm:py-32">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="mx-auto max-w-[40rem] text-center">
          <p className="eyebrow reveal justify-center text-green-ink">How it works</p>
          <h2 className="h-section reveal mt-4 text-[2.1rem] text-navy sm:text-[2.8rem]" style={d(80)}>
            Three steps. No stress.
          </h2>
          <p className="reveal mt-5 text-[1.05rem] leading-relaxed text-muted" style={d(160)}>
            Getting started with Cardlino is as easy as sending a message.
          </p>
        </div>

        <ol className="relative mt-16 grid gap-5 md:grid-cols-3">
          <span aria-hidden className="absolute left-[16%] right-[16%] top-[2.1rem] hidden h-px bg-[repeating-linear-gradient(90deg,var(--color-line)_0_8px,transparent_8px_14px)] md:block" />
          {STEPS.map((s, i) => (
            <li key={s.n} className="reveal relative flex flex-col items-center rounded-[1.75rem] bg-mist px-7 pb-9 pt-0 text-center" style={d(i * 120)}>
              <span className={`-mt-0 flex h-[4.2rem] w-[4.2rem] items-center justify-center rounded-full border-[6px] border-white font-display text-lg font-semibold ${i === 2 ? "bg-green text-navy-deep" : "bg-navy text-white"}`}>
                {s.n}
              </span>
              <h3 className="mt-5 font-display text-[1.3rem] font-semibold tracking-tight text-navy">{s.title}</h3>
              <p className="mt-3 max-w-[18rem] leading-relaxed text-muted">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ─────────────────────────── CTA band ─────────────────────────── */

function CtaBand() {
  return (
    <section className="px-5 sm:px-8">
      <div className="reveal relative mx-auto max-w-[1240px] overflow-hidden rounded-[2rem] bg-gradient-to-br from-blue via-navy to-navy-deep px-7 py-14 text-white sm:px-14 sm:py-16">
        <div aria-hidden className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-green/35 blur-[90px]" />
        <Mark tone="light" className="pointer-events-none absolute -bottom-20 right-6 hidden h-80 w-80 opacity-[0.08] md:block" />
        <div className="relative max-w-[38rem]">
          <h2 className="h-section text-[2rem] sm:text-[2.6rem]">Need a top-up or a tech partner? One message is all it takes.</h2>
          <p className="mt-4 text-white/70">Call or WhatsApp {SITE.phone.display}. We’ll take it from there.</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href={wa("Hello Cardlino, I need help with…")} target="_blank" rel="noopener noreferrer" className="btn btn-green">
              <WhatsApp width={18} height={18} /> Chat on WhatsApp
            </a>
            <a href={`tel:${SITE.phone.intl}`} className="btn btn-ghost-light">
              <Phone width={16} height={16} /> Call {SITE.phone.display}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────── Contact ──────────────────────────── */

function Contact() {
  return (
    <section id="contact" className="py-24 sm:py-32">
      <div className="mx-auto grid max-w-[1240px] gap-12 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div>
          <SectionHead eyebrow="Contact" title="Let’s get you sorted." text="Send your request and it opens straight in WhatsApp, ready to send. Prefer to talk? Just call." />
          <ul className="reveal mt-10 space-y-3" style={d(200)}>
            <li>
              <a href={`tel:${SITE.phone.intl}`} className="group flex items-center gap-4 rounded-2xl border border-line p-4 transition-colors hover:border-navy/25">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy text-white">
                  <Phone width={18} height={18} />
                </span>
                <span className="flex-1">
                  <span className="block text-xs font-semibold uppercase tracking-[0.14em] text-muted">Call us</span>
                  <span className="block font-display text-lg font-semibold text-navy">{SITE.phone.display}</span>
                </span>
                <ArrowUpRight className="text-navy/40 transition-colors group-hover:text-navy" />
              </a>
            </li>
            <li>
              <a href={wa("Hello Cardlino,")} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-4 rounded-2xl border border-line p-4 transition-colors hover:border-navy/25">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-green text-white">
                  <WhatsApp width={20} height={20} />
                </span>
                <span className="flex-1">
                  <span className="block text-xs font-semibold uppercase tracking-[0.14em] text-muted">WhatsApp</span>
                  <span className="block font-display text-lg font-semibold text-navy">{SITE.phone.display}</span>
                </span>
                <ArrowUpRight className="text-navy/40 transition-colors group-hover:text-navy" />
              </a>
            </li>
            <li className="flex items-center gap-4 rounded-2xl bg-mist p-4">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-green-deep">
                <Shield width={20} height={20} />
              </span>
              <span>
                <span className="block text-xs font-semibold uppercase tracking-[0.14em] text-muted">Registered</span>
                <span className="block font-semibold text-navy">CAC-registered business in Nigeria</span>
              </span>
            </li>
          </ul>
        </div>

        <div className="reveal rounded-[1.75rem] border border-line bg-white p-6 shadow-[0_40px_80px_-50px_rgb(10_42_90/0.4)] sm:p-9" style={d(120)}>
          <h3 className="font-display text-xl font-semibold tracking-tight text-navy">Send a request</h3>
          <p className="mb-7 mt-1.5 text-sm text-muted">We usually reply quickly during working hours.</p>
          <EnquiryForm />
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────── Footer ───────────────────────────── */

function Footer() {
  return (
    <footer className="bg-navy-deep text-white">
      <div className="mx-auto max-w-[1240px] px-5 pb-10 pt-16 sm:px-8">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Logo tone="light" />
            <p className="mt-5 max-w-[22rem] leading-relaxed text-white/60">{SITE.tagline} Making technology simple, accessible and reliable.</p>
          </div>
          <nav aria-label="Footer">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-white/40">Explore</p>
            <ul className="mt-4 space-y-2.5">
              {NAV.map((n) => (
                <li key={n.href}>
                  <a href={n.href} className="text-white/75 transition-colors hover:text-green">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-white/40">Get in touch</p>
            <a href={`tel:${SITE.phone.intl}`} className="mt-4 block font-display text-xl font-semibold transition-colors hover:text-green">
              {SITE.phone.display}
            </a>
            <a href={wa("Hello Cardlino,")} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-2 text-white/75 transition-colors hover:text-green">
              <WhatsApp width={16} height={16} /> Chat on WhatsApp
            </a>
          </div>
        </div>
        <div className="mt-14 flex flex-col gap-2 border-t border-white/10 pt-6 text-sm text-white/45 sm:flex-row sm:justify-between">
          <p>
            © <Year /> {SITE.name}. All rights reserved.
          </p>
          <p>CAC-registered · Nigeria</p>
        </div>
      </div>
    </footer>
  );
}
