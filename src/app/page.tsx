"use client";

import { useState, type CSSProperties } from "react";
import {
  BarChart3,
  Clapperboard,
  Film,
  Menu,
  Megaphone,
  Mic2,
  Palette,
  PenSquare,
  Sparkles,
  X,
  type LucideIcon,
} from "lucide-react";
import Image from "next/image";

type ServiceIconType =
  | "creator"
  | "video"
  | "reels"
  | "ads"
  | "branding"
  | "writing"
  | "audio"
  | "marketing";

type Service = {
  title: string;
  description: string;
  tags: string[];
  icon: ServiceIconType;
};

const stats = [
  { value: "2,500+", label: "Creator Profiles" },
  { value: "6", label: "GCC Markets Covered" },
  { value: "24h", label: "Average First Match" },
];

const tickerServices = [
  "YouTube Video Editing (Long-Form, Vlogs, Shorts)",
  "Instagram Reels & TikTok Editing",
  "Podcast Production & Audiobook Narration",
  "Content Writing & Blog Writing (SEO-Focused)",
  "Script Writing (Video Scripts, Ad Copy, Storyboards)",
  "Logo Design & Brand Identity",
  "Digital Marketing & Social Media Ads (Meta, Google)",
  "Promotional & Ad Videos (Motion Graphics, Brand Films)",
];

const services: Service[] = [
  {
    title: "YouTube Video Editing",
    description: "Retention-focused edits for long-form videos, vlogs, and Shorts that keep audiences engaged.",
    tags: ["Long-Form", "Vlogs", "Shorts"],
    icon: "video",
  },
  {
    title: "Instagram Reels & TikTok Editing",
    description: "Fast-turn vertical video editing optimized for social trends, hooks, and platform-native pacing.",
    tags: ["Reels", "TikTok", "Vertical"],
    icon: "reels",
  },
  {
    title: "Podcast Production & Audiobook Narration",
    description: "End-to-end audio workflows covering cleanup, mastering, and polished voice-first delivery.",
    tags: ["Podcasts", "Audiobooks", "Narration"],
    icon: "audio",
  },
  {
    title: "Content Writing & Blog Writing",
    description: "SEO-focused writing for website content and blogs built to improve search visibility and trust.",
    tags: ["SEO", "Blogs", "Content"],
    icon: "writing",
  },
  {
    title: "Script Writing",
    description: "Clear, conversion-oriented writing for video scripts, ad copy, and storyboard-ready concepts.",
    tags: ["Video Scripts", "Ad Copy", "Storyboards"],
    icon: "creator",
  },
  {
    title: "Logo Design & Brand Identity",
    description: "Distinct visual identities through logo systems, brand kits, and cohesive design direction.",
    tags: ["Logo", "Brand Identity", "Brand Kit"],
    icon: "branding",
  },
  {
    title: "Digital Marketing & Social Media Ads",
    description: "Paid growth support across Meta and Google campaigns with creative and performance alignment.",
    tags: ["Meta Ads", "Google Ads", "Performance"],
    icon: "marketing",
  },
  {
    title: "Promotional & Ad Videos",
    description: "Motion graphics and brand-film style creatives tailored for launches, ads, and campaigns.",
    tags: ["Motion Graphics", "Brand Films", "Promo Videos"],
    icon: "ads",
  },
];

const clientJourney = [
  "Share your project brief, budget, and preferred delivery timeline.",
  "Receive curated talent matches aligned to your service and style needs.",
  "Review portfolios, start with milestones, and track progress transparently.",
  "Approve final delivery and continue with recurring creators if required.",
];

const freelancerJourney = [
  "Create your profile with portfolio samples and service specialization.",
  "Get matched with relevant GCC and India projects based on your strengths.",
  "Collaborate through structured milestones and clear revision loops.",
  "Build recurring client relationships and scale into team-based delivery.",
];

const countries = ["UAE", "Saudi Arabia", "Qatar", "Kuwait", "Oman", "Bahrain", "India"];

const perks = [
  "Bilingual creators for English + regional communication contexts",
  "Same-timezone and near-timezone collaboration for faster turnaround",
  "Platform model optimized for social media and growth-first businesses",
];

const testimonials = [
  {
    quote:
      "editron helped us launch weekly content in half the time. We found the right video and copy talent in one place.",
    name: "Mariam Al Nuaimi",
    role: "Brand Manager",
    region: "Dubai, UAE",
  },
  {
    quote:
      "The workflow is smooth for freelancers. Briefs are clear, revisions are organized, and repeat projects keep coming.",
    name: "Arjun Mehta",
    role: "Video Editor",
    region: "Mumbai, India",
  },
  {
    quote:
      "For fast ad creatives and short-form edits, this model is practical and reliable. It fits agency speed.",
    name: "Faisal Al Harbi",
    role: "Growth Consultant",
    region: "Riyadh, Saudi Arabia",
  },
];

const footerLinks = {
  platform: ["Services", "How It Works", "Regions", "Testimonials"],
  company: ["About", "Security", "Terms", "Privacy"],
  contact: ["hello@editron.io", "+91 98765 43210", "Support Center", "Book a Demo"],
};

const navLinks = [
  { label: "Services", href: "#services" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Testimonials", href: "#testimonials" },
];

const serviceIconMap: Record<ServiceIconType, LucideIcon> = {
  creator: Sparkles,
  video: Clapperboard,
  reels: Film,
  ads: Megaphone,
  branding: Palette,
  writing: PenSquare,
  audio: Mic2,
  marketing: BarChart3,
};

const designTokens = {
  "--background": "#f1f4ff",
  "--foreground": "#111835",
  "--surface": "#ffffff",
  "--surface-strong": "#e8eeff",
  "--brand": "#07065f",
  "--brand-strong": "#040447",
  "--accent": "#6f84d9",
  "--muted": "#55608a",
} as CSSProperties;

function ServiceIcon({ type }: { type: ServiceIconType }) {
  const Icon = serviceIconMap[type];
  return <Icon className="h-5 w-5 text-brand" strokeWidth={1.75} aria-hidden="true" />;
}

export default function Home() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="relative z-10 min-h-screen text-foreground" style={designTokens}>
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <span className="blob blob-page-one" />
        <span className="blob blob-page-two" />
      </div>
      <header className="fade-in sticky top-0 z-40 border-b border-brand/15 bg-background/90 backdrop-blur-lg">
        <nav className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
          <div className="flex items-center gap-3">
            <Image
              src="/logo2.png"
              alt="editron logo"
              width={42}
              height={42}
              className="h-10 w-10 rounded-lg border border-brand/20 object-cover"
              priority
            />
            <div>
              <p className="font-display text-lg font-semibold tracking-tight text-brand-strong">editron</p>
              <p className="text-xs text-muted">Creative Freelancer Platform</p>
            </div>
          </div>
          <div className="hidden items-center gap-6 md:flex">
            <ul className="flex items-center gap-5 text-sm font-medium text-muted">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a className="transition hover:text-brand-strong" href={link.href}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="flex items-center gap-2 sm:gap-3">
              <a
                href="/hire-talent"
                className="btn-tone rounded-full border border-brand/30 bg-surface px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-brand hover:bg-brand hover:text-white"
              >
                Hire Talent
              </a>
              <a
                href="/join-creator"
                className="btn-tone rounded-full bg-brand px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-white hover:bg-brand-strong"
              >
                Join Creator
              </a>
            </div>
          </div>
          <button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={isMobileMenuOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-brand/20 bg-surface text-brand-strong md:hidden"
            onClick={() => setIsMobileMenuOpen((open) => !open)}
          >
            {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </nav>
        <div
          className={`overflow-hidden border-t border-brand/10 transition-all duration-300 md:hidden ${
            isMobileMenuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="mx-auto flex w-full max-w-7xl flex-col gap-4 px-6 py-4 lg:px-8">
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={`mobile-${link.href}`}>
                  <a
                    href={link.href}
                    className="block rounded-xl border border-brand/10 bg-surface px-4 py-2.5 text-sm font-medium text-foreground"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              <a
                href="/hire-talent"
                className="btn-tone rounded-full bg-brand px-4 py-2.5 text-center text-sm font-semibold text-white hover:bg-brand-strong"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Hire Talent
              </a>
              <a
                href="/join-creator"
                className="btn-tone rounded-full border border-brand/30 bg-surface px-4 py-2.5 text-center text-sm font-semibold text-brand-strong hover:border-brand hover:bg-brand/5"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Join Creator
              </a>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-10 px-6 py-10 lg:gap-14 lg:px-8 lg:py-14">
        <section className="relative isolate grid gap-8 overflow-hidden rounded-3xl border border-brand/10 bg-surface/80 p-6 lg:grid-cols-[1.12fr_0.88fr] lg:items-center md:p-8">
          <div aria-hidden className="hero-dot-grid absolute inset-0 -z-10" />
          <div aria-hidden className="blob blob-hero-one -z-10" />
          <div aria-hidden className="blob blob-hero-two -z-10" />
          <div className="fade-up space-y-6">
            <p className="inline-flex rounded-full border border-brand/20 bg-surface px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-brand">
              GCC x India Creator Network
            </p>
            <h1 className="font-display text-4xl leading-tight font-semibold text-brand-strong md:text-6xl">
              Hire specialized creators for content, video, branding, and growth
            </h1>
            <p className="max-w-2xl text-base leading-7 text-muted md:text-lg">
              editron connects businesses with vetted freelancers for YouTube, reels, brand design,
              copy, and marketing execution with reliable, milestone-based delivery.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="/hire-talent"
                className="btn-tone rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white hover:bg-brand-strong"
              >
                Hire Talent
              </a>
              <a
                href="/join-creator"
                className="btn-tone rounded-full border border-brand/30 bg-surface px-6 py-3 text-sm font-semibold text-brand-strong hover:border-brand hover:bg-brand/5"
              >
                Join as Creator
              </a>
            </div>
            <div className="grid max-w-xl gap-3 sm:grid-cols-3">
              {stats.map((stat) => (
                <article
                  key={stat.label}
                  className="card-lift rounded-2xl border border-brand/12 bg-surface px-4 py-4 shadow-[0_10px_20px_rgba(8,17,82,0.1)]"
                >
                  <p className="font-display text-2xl font-semibold text-brand-strong">{stat.value}</p>
                  <p className="mt-1 text-xs font-medium uppercase tracking-[0.12em] text-muted">
                    {stat.label}
                  </p>
                </article>
              ))}
            </div>
          </div>

          <div className="fade-up relative min-h-104">
            <div className="absolute inset-x-3 inset-y-8 rounded-3xl border border-brand/15 bg-linear-to-b from-brand to-brand-strong p-6 text-white shadow-[0_25px_60px_rgba(8,17,82,0.36)]">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/80">
                Active Talent Highlights
              </p>
              <h2 className="mt-3 font-display text-2xl font-semibold">Match-ready profiles for every brief</h2>
              <p className="mt-3 max-w-sm text-sm leading-6 text-white/85">
                Browse specialists in reels, YouTube edits, script writing, and digital marketing
                ready for GCC and India market campaigns.
              </p>
            </div>
            <article className="float absolute left-0 top-12 w-[73%] rounded-2xl border border-brand/10 bg-surface p-4 shadow-[0_14px_32px_rgba(8,17,82,0.18)]">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-brand">Video Editor</p>
              <p className="mt-1 text-sm font-medium text-foreground">YouTube + Podcast Specialist</p>
              <p className="mt-2 text-xs text-muted">Arabic subtitle workflows and retention-focused cuts.</p>
            </article>
            <article
              className="float absolute right-0 top-44 w-[65%] rounded-2xl border border-brand/10 bg-surface p-4 shadow-[0_14px_32px_rgba(8,17,82,0.18)]"
              style={{ animationDelay: "0.9s" }}
            >
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-brand">Reels Creator</p>
              <p className="mt-1 text-sm font-medium text-foreground">Short-Form Growth Editor</p>
              <p className="mt-2 text-xs text-muted">Fast 24-hour social clip packaging for campaigns.</p>
            </article>
            <article
              className="float absolute left-6 bottom-2 w-[62%] rounded-2xl border border-brand/10 bg-surface p-4 shadow-[0_14px_32px_rgba(8,17,82,0.18)]"
              style={{ animationDelay: "1.6s" }}
            >
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-brand">Brand Designer</p>
              <p className="mt-1 text-sm font-medium text-foreground">Logo + Visual Identity</p>
              <p className="mt-2 text-xs text-muted">Launch-ready kits for startups and scaling brands.</p>
            </article>
          </div>
        </section>

        <section className="fade-up -mx-3 overflow-hidden rounded-2xl bg-brand-strong py-4 text-white sm:mx-0">
          <div className="marquee-track">
            {[...tickerServices, ...tickerServices].map((service, index) => (
              <span
                key={`${service}-${index}`}
                className="ticker-item inline-flex items-center rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium"
              >
                {service}
              </span>
            ))}
          </div>
        </section>

        <section
          id="services"
          className="fade-up card-lift rounded-3xl border border-brand/10 bg-surface p-6 shadow-[0_14px_30px_rgba(8,17,82,0.1)] md:p-8"
        >
          <div className="flex flex-col gap-2">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">Services</p>
            <h2 className="font-display text-3xl font-semibold text-brand-strong">
              Specialized categories for content and marketing teams
            </h2>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {services.map((service, index) => (
              <article
                key={service.title}
                className="fade-up card-lift rounded-2xl border border-brand/12 bg-surface-strong p-5 shadow-[0_10px_22px_rgba(8,17,82,0.12)]"
                style={{ animationDelay: `${index * 80}ms` }}
              >
                <div className="inline-flex rounded-xl border border-brand/15 bg-white p-2">
                  <ServiceIcon type={service.icon} />
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold text-brand-strong">{service.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{service.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {service.tags.map((tag) => (
                    <span
                      key={`${service.title}-${tag}`}
                      className="rounded-full border border-brand/20 bg-white px-2.5 py-1 text-[11px] font-semibold uppercase tracking-widest text-brand"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="how-it-works" className="space-y-5">
          <div className="fade-up space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">How It Works</p>
            <h2 className="font-display text-3xl font-semibold text-brand-strong">
              Built for both hiring teams and freelancers
            </h2>
          </div>
          <div className="grid gap-5 lg:grid-cols-2">
            <article className="fade-up card-lift rounded-3xl border border-brand/12 bg-surface p-6 shadow-[0_12px_28px_rgba(8,17,82,0.12)]">
              <p className="text-xs font-semibold uppercase tracking-[0.15em] text-brand">For Clients</p>
              <h3 className="mt-2 font-display text-2xl font-semibold text-brand-strong">Hire with confidence</h3>
              <ul className="mt-4 space-y-3">
                {clientJourney.map((step) => (
                  <li key={step} className="flex gap-3 text-sm leading-6 text-muted">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-brand" />
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </article>
            <article
              className="fade-up card-lift rounded-3xl border border-brand/12 bg-surface p-6 shadow-[0_12px_28px_rgba(8,17,82,0.12)]"
              style={{ animationDelay: "120ms" }}
            >
              <p className="text-xs font-semibold uppercase tracking-[0.15em] text-brand">For Freelancers</p>
              <h3 className="mt-2 font-display text-2xl font-semibold text-brand-strong">
                Grow through quality projects
              </h3>
              <ul className="mt-4 space-y-3">
                {freelancerJourney.map((step) => (
                  <li key={step} className="flex gap-3 text-sm leading-6 text-muted">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-brand" />
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </section>

        <section className="grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
          <article className="fade-up card-lift rounded-3xl border border-brand/12 bg-brand p-6 text-white shadow-[0_16px_34px_rgba(8,17,82,0.32)] md:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-white/85">Regions</p>
            <h3 className="mt-2 font-display text-2xl font-semibold">GCC countries + India talent hub</h3>
            <div className="mt-5 flex flex-wrap gap-2.5">
              {countries.map((country) => (
                <span
                  key={country}
                  className="rounded-full border border-white/25 bg-white/10 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.12em]"
                >
                  {country}
                </span>
              ))}
            </div>
          </article>
          <article
            className="fade-up card-lift rounded-3xl border border-brand/12 bg-surface p-6 shadow-[0_12px_26px_rgba(8,17,82,0.12)] md:p-8"
            style={{ animationDelay: "100ms" }}
          >
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-brand">Perks</p>
            <h3 className="mt-2 font-display text-2xl font-semibold text-brand-strong">Operational advantages</h3>
            <ul className="mt-4 space-y-3">
              {perks.map((perk) => (
                <li key={perk} className="flex gap-3 text-sm leading-6 text-muted">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-brand" />
                  <span>{perk}</span>
                </li>
              ))}
            </ul>
          </article>
        </section>

        <section id="testimonials" className="space-y-5">
          <div className="fade-up space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">Testimonials</p>
            <h2 className="font-display text-3xl font-semibold text-brand-strong">
              Trusted by clients and creators across the region
            </h2>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {testimonials.map((item, index) => (
              <article
                key={item.name}
                className="fade-up card-lift rounded-3xl border border-brand/12 bg-surface p-5 shadow-[0_10px_24px_rgba(8,17,82,0.12)]"
                style={{ animationDelay: `${index * 90}ms` }}
              >
                <p className="text-sm leading-7 text-muted">&quot;{item.quote}&quot;</p>
                <p className="mt-5 font-display text-lg font-semibold text-brand-strong">{item.name}</p>
                <p className="text-xs font-semibold uppercase tracking-[0.11em] text-brand">
                  {item.role} | {item.region}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="grid gap-4 md:grid-cols-2">
          <article
            className="fade-up card-lift rounded-3xl border border-brand/12 bg-surface p-6 shadow-[0_12px_28px_rgba(8,17,82,0.12)]"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-brand">For Businesses</p>
            <h3 className="mt-2 font-display text-2xl font-semibold text-brand-strong">Hire Talent</h3>
            <p className="mt-2 text-sm leading-6 text-muted">
              Tell us your goals, timeline, and budget, then we will match you with the right specialists.
            </p>
            <a
              href="/hire-talent"
              className="btn-tone mt-5 inline-flex rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-strong"
            >
              Open Hire Talent Form
            </a>
          </article>
          <article
            className="fade-up card-lift rounded-3xl border border-brand/12 bg-brand p-6 text-white shadow-[0_12px_28px_rgba(8,17,82,0.3)]"
            style={{ animationDelay: "110ms" }}
          >
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-white/85">For Freelancers</p>
            <h3 className="mt-2 font-display text-2xl font-semibold">Join as Creator</h3>
            <p className="mt-2 text-sm leading-6 text-white/85">
              Share your portfolio and availability to get discovered by GCC-focused clients.
            </p>
            <a
              href="/join-creator"
              className="btn-tone mt-5 inline-flex rounded-full border border-white/25 bg-white px-5 py-2.5 text-sm font-semibold text-brand transition hover:bg-white/90"
            >
              Open Creator Form
            </a>
          </article>
        </section>
      </main>

      <footer className="border-t border-brand/12 bg-surface/70">
        <div className="mx-auto grid w-full max-w-7xl gap-8 px-6 py-10 md:grid-cols-4 lg:px-8">
          <div>
            <div className="flex items-center gap-2">
              <Image
                src="/logo2.png"
                alt="editron logo"
                width={30}
                height={30}
                className="h-7 w-7 rounded-md border border-brand/20 object-cover"
              />
              <p className="font-display text-lg font-semibold text-brand-strong">editron</p>
            </div>
            <p className="mt-3 text-sm leading-6 text-muted">
              Freelancer platform showcase for GCC and India content, media, and growth talent.
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand">Platform</p>
            <ul className="mt-3 space-y-2 text-sm text-muted">
              {footerLinks.platform.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand">Company</p>
            <ul className="mt-3 space-y-2 text-sm text-muted">
              {footerLinks.company.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand">Contact</p>
            <ul className="mt-3 space-y-2 text-sm text-muted">
              {footerLinks.contact.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </footer>
    </div>
  );
}
