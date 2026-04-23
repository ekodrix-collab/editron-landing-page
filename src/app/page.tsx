"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import {
  Play,
  Zap,
  Sparkles,
  ArrowRight,
  Menu,
  X,
  Film,
  Clapperboard,
  Palette,
  Megaphone,
  Star,
  CheckCircle,
  Mail,
  Phone,
  Globe,
  PlayCircle,
  Briefcase,
} from "lucide-react";

// ─── Data ────────────────────────────────────────────────────────────────────

const navLinks = [
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

const services = [
  {
    icon: Clapperboard,
    title: "Video Editing",
    description:
      "Cinematic edits for YouTube channels, brand films, reels, and social content. Retention-focused cuts that keep viewers hooked.",
    tags: ["YouTube", "Reels", "Brand Films", "Podcasts"],
  },
  {
    icon: Film,
    title: "Motion Graphics",
    description:
      "Stunning 2D/3D animations, title sequences, lower thirds, and visual effects that elevate your brand identity.",
    tags: ["2D Animation", "VFX", "Intros", "Explainers"],
  },
  {
    icon: Palette,
    title: "Branding & Design",
    description:
      "Complete brand identities — logos, colour palettes, typography, and brand guidelines built to make you unforgettable.",
    tags: ["Logo Design", "Brand Kit", "Typography", "Guidelines"],
  },
  {
    icon: Megaphone,
    title: "Digital Marketing",
    description:
      "Data-driven campaigns across social media, paid ads, and content strategy that convert audiences into loyal customers.",
    tags: ["Social Media", "Paid Ads", "SEO", "Strategy"],
  },
];

const stats = [
  { value: "500+", label: "Projects Delivered" },
  { value: "150+", label: "Happy Clients" },
  { value: "8+", label: "Years of Excellence" },
];

const whyUs = [
  "Fast 48–72 hour turnaround on most projects",
  "Dedicated project manager for every client",
  "Unlimited revisions until you're 100% satisfied",
  "Transparent pricing with no hidden costs",
  "GCC & India market expertise",
  "Award-winning creative team",
];

const work = [
  {
    category: "Video Editing",
    title: "Corporate Brand Film",
    desc: "A cinematic brand story for a Dubai-based fintech startup — produced, edited, and delivered in 5 days.",
  },
  {
    category: "Motion Graphics",
    title: "Product Launch Animation",
    desc: "High-impact animated launch video with custom 2D motion graphics for a consumer electronics brand.",
  },
  {
    category: "Branding",
    title: "Full Brand Identity",
    desc: "Logo, colour system, typography, and brand guidelines for a GCC lifestyle brand entering the market.",
  },
  {
    category: "Digital Marketing",
    title: "Social Media Campaign",
    desc: "6-month content strategy and execution that grew a client's Instagram from 4k to 85k followers.",
  },
];

const testimonials = [
  {
    quote:
      "Editron completely transformed our YouTube channel. The editing quality is on another level — our watch time doubled within 2 months.",
    name: "Khalid Al-Mansouri",
    role: "CEO, TechVision UAE",
  },
  {
    quote:
      "They designed our entire brand from scratch. The results were stunning and delivered faster than any agency I've worked with.",
    name: "Priya Nair",
    role: "Founder, Bloom Collective",
  },
  {
    quote:
      "Our Instagram went from 0 to 50k in 4 months thanks to Editron's content strategy. Absolute game changers.",
    name: "Mohammed Al-Rashid",
    role: "Director, Gulf Retail Group",
  },
];

const tickerItems = [
  "Video Editing",
  "Motion Graphics",
  "Brand Identity",
  "Social Media",
  "YouTube Growth",
  "Paid Advertising",
  "Reel Editing",
  "Content Strategy",
  "Logo Design",
  "Visual Effects",
];

// ─── Component ────────────────────────────────────────────────────────────────

export default function Home() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [loaderVisible, setLoaderVisible] = useState(true);
  const [loaderExit, setLoaderExit] = useState(false);

  useEffect(() => {
    // Start exit animation at 2s, fully hide at 2.7s
    const exitTimer = setTimeout(() => setLoaderExit(true), 2000);
    const hideTimer = setTimeout(() => setLoaderVisible(false), 2700);
    return () => {
      clearTimeout(exitTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-background text-foreground overflow-x-hidden">

      {/* ── Intro Loader ── */}
      {loaderVisible && (
        <div className={`loader-overlay ${loaderExit ? "loader-exit" : ""}`}>
          {/* Animated rings */}
          <div className="loader-ring loader-ring-1" />
          <div className="loader-ring loader-ring-2" />
          <div className="loader-ring loader-ring-3" />
          {/* Logo */}
          <div className="loader-logo">
            <Image
              src="/logo2.png"
              alt="Editron"
              width={140}
              height={140}
              className="object-contain"
              priority
            />
          </div>
          {/* Brand name */}
          <p className="loader-brand">editron</p>
          {/* Progress bar */}
          <div className="loader-bar-wrap">
            <div className="loader-bar" />
          </div>
        </div>
      )}
      {/* ── Navbar ── */}
      <header className="sticky top-0 z-40 border-b border-brand/10 bg-background/80 backdrop-blur-md">
        <nav className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
          {/* Logo */}
          <div className="flex items-center">
            <Image
              src="/logo2.png"
              alt="Editron logo"
              width={120}
              height={52}
              className="h-14 w-auto object-contain"
              priority
            />
          </div>

          {/* Desktop Nav */}
          <ul className="hidden items-center gap-8 text-sm font-medium md:flex">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-muted hover:text-foreground transition duration-300"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <a
            href="#contact"
            className="hidden md:inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand to-accent px-6 py-2.5 text-sm font-semibold text-white hover:shadow-lg hover:shadow-brand/40 transition duration-300"
          >
            Get a Free Quote
          </a>

          {/* Mobile toggle */}
          <button
            type="button"
            aria-label="Toggle menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-brand/20 text-brand md:hidden"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </nav>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="border-t border-brand/10 md:hidden">
            <div className="space-y-1 px-6 py-4">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="block rounded-lg px-4 py-2.5 text-sm font-medium text-muted hover:bg-surface hover:text-foreground transition"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contact"
                className="block rounded-lg bg-gradient-to-r from-brand to-accent px-4 py-2.5 text-center text-sm font-semibold text-white mt-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Get a Free Quote
              </a>
            </div>
          </div>
        )}
      </header>

      <main className="mx-auto w-full max-w-7xl space-y-24 px-6 py-16 lg:px-8 lg:py-24">

        {/* ── Hero ── */}
        <section className="relative text-center space-y-8">
          {/* Ambient blobs */}
          <div className="pointer-events-none absolute inset-0 -z-10">
            <div className="absolute top-0 left-1/4 w-72 h-72 bg-brand/20 rounded-full blur-3xl opacity-50 animate-pulse" />
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/15 rounded-full blur-3xl opacity-40 animate-pulse" style={{ animationDelay: "1.5s" }} />
          </div>

          <div className="fade-in-up inline-flex items-center gap-2 rounded-full border border-brand/30 bg-surface/40 px-4 py-2 backdrop-blur-sm">
            <Sparkles className="h-4 w-4 text-accent" />
            <span className="text-sm font-medium text-muted">
              Digital Marketing &amp; Video Editing Agency
            </span>
          </div>

          <h1 className="fade-in-up text-5xl md:text-7xl font-bold leading-tight animate-delay-1">
            <span className="gradient-text">We Make Your Brand</span>
            <br />
            <span className="text-foreground">Impossible to Ignore</span>
          </h1>

          <p className="fade-in-up text-lg md:text-xl text-muted max-w-2xl mx-auto leading-relaxed animate-delay-2">
            Editron is a full-service creative agency specialising in video editing, motion graphics, branding, and digital marketing — built for brands that want to grow fast.
          </p>

          <div className="fade-in-up flex flex-col sm:flex-row gap-4 justify-center animate-delay-3">
            <a
              href="#work"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand to-accent px-8 py-3.5 text-sm font-semibold text-white hover:shadow-xl hover:shadow-brand/40 transition duration-300 glow-pulse"
            >
              <Play className="h-4 w-4" />
              See Our Work
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border-2 border-brand/40 px-8 py-3.5 text-sm font-semibold text-foreground hover:bg-brand/10 transition duration-300"
            >
              Get a Free Quote
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          {/* Stats */}
          <div className="fade-in-up pt-8 grid grid-cols-3 gap-4 max-w-lg mx-auto animate-delay-4">
            {stats.map((stat) => (
              <div key={stat.label} className="relative group">
                <div className="absolute inset-0 bg-gradient-to-br from-brand/20 to-accent/20 rounded-xl blur opacity-0 group-hover:opacity-100 transition duration-300" />
                <div className="relative bg-surface/40 backdrop-blur-sm rounded-xl p-4 border border-brand/10 hover:border-brand/30 transition duration-300 card-lift">
                  <p className="text-2xl font-bold gradient-text">{stat.value}</p>
                  <p className="text-xs text-muted mt-1">{stat.label}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Floating decorations */}
          <div className="absolute top-16 left-8 w-16 h-16 border border-brand/20 rounded-lg float pointer-events-none opacity-40" />
          <div className="absolute bottom-16 right-8 w-12 h-12 border border-accent/20 rounded-full float pointer-events-none opacity-40" style={{ animationDelay: "1s" }} />
        </section>

        {/* ── Marquee ticker ── */}
        <section className="-mx-6 lg:-mx-8 overflow-hidden rounded-2xl bg-gradient-to-r from-brand-strong to-brand py-4">
          <div className="marquee-track">
            {[...tickerItems, ...tickerItems].map((item, i) => (
              <span
                key={`${item}-${i}`}
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-sm font-semibold text-white whitespace-nowrap"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-white/60" />
                {item}
              </span>
            ))}
          </div>
        </section>

        {/* ── Services ── */}
        <section id="services" className="space-y-12">
          <div className="text-center space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">What We Do</p>
            <h2 className="text-4xl md:text-5xl font-bold">
              Services That <span className="gradient-text">Drive Results</span>
            </h2>
            <p className="text-lg text-muted max-w-2xl mx-auto">
              From a single video edit to a full brand overhaul — we handle everything in-house, with zero outsourcing.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {services.map((service, idx) => {
              const Icon = service.icon;
              return (
                <article
                  key={service.title}
                  className="fade-up group relative rounded-2xl border border-brand/15 bg-surface/40 p-7 card-lift overflow-hidden"
                  style={{ animationDelay: `${idx * 80}ms` }}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-brand/5 to-accent/5 opacity-0 group-hover:opacity-100 transition duration-300" />
                  <div className="relative space-y-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-brand to-accent flex items-center justify-center">
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-foreground">{service.title}</h3>
                    <p className="text-sm text-muted leading-relaxed">{service.description}</p>
                    <div className="flex flex-wrap gap-2 pt-1">
                      {service.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-brand/20 bg-background/60 px-3 py-1 text-xs font-semibold text-brand"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* ── Why Editron ── */}
        <section id="about" className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left text */}
          <div className="space-y-6">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">Why Choose Us</p>
            <h2 className="text-4xl md:text-5xl font-bold leading-tight">
              An Agency That <span className="gradient-text">Actually Delivers</span>
            </h2>
            <p className="text-lg text-muted leading-relaxed">
              We&apos;ve spent 8+ years perfecting our craft. Whether you&apos;re a startup launching your first brand or an established company scaling your content — Editron has the skill, speed, and strategy to make it happen.
            </p>
            <ul className="space-y-3">
              {whyUs.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-muted">
                  <CheckCircle className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand to-accent px-7 py-3 text-sm font-semibold text-white hover:shadow-lg hover:shadow-brand/40 transition duration-300 btn-tone"
            >
              Start a Project
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          {/* Right card */}
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-brand/25 to-accent/15 rounded-3xl blur-2xl" />
            <div className="relative rounded-3xl border border-brand/20 bg-surface/60 p-8 backdrop-blur-sm grid grid-cols-2 gap-6">
              {[
                { icon: Clapperboard, label: "Video Editing", sub: "500+ videos delivered" },
                { icon: Sparkles, label: "Branding", sub: "100+ identities created" },
                { icon: Film, label: "Motion", sub: "200+ animations" },
                { icon: Megaphone, label: "Marketing", sub: "Millions of impressions" },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.label} className="rounded-2xl border border-brand/10 bg-background/40 p-5 text-center card-lift">
                    <div className="w-10 h-10 mx-auto rounded-lg bg-gradient-to-br from-brand to-accent flex items-center justify-center mb-3">
                      <Icon className="h-5 w-5 text-white" />
                    </div>
                    <p className="text-sm font-semibold text-foreground">{item.label}</p>
                    <p className="text-xs text-muted mt-1">{item.sub}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── Portfolio / Work ── */}
        <section id="work" className="space-y-12">
          <div className="text-center space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">Portfolio</p>
            <h2 className="text-4xl md:text-5xl font-bold">
              Recent <span className="gradient-text">Work</span>
            </h2>
            <p className="text-lg text-muted max-w-2xl mx-auto">
              A glimpse of what we&apos;ve built for clients across the GCC and India.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {work.map((project, idx) => (
              <article
                key={project.title}
                className="fade-up group relative overflow-hidden rounded-2xl border border-brand/15 bg-surface/40 card-lift"
                style={{ animationDelay: `${idx * 80}ms` }}
              >
                {/* Thumbnail placeholder */}
                <div className="h-52 bg-gradient-to-br from-brand/25 to-accent/20 flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition duration-700" />
                  <Film className="h-14 w-14 text-brand/30 group-hover:text-accent/50 transition duration-300" />
                </div>
                <div className="p-6 space-y-2">
                  <p className="text-xs font-semibold uppercase tracking-wider text-accent">{project.category}</p>
                  <h3 className="text-xl font-bold text-foreground">{project.title}</h3>
                  <p className="text-sm text-muted leading-relaxed">{project.desc}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ── Testimonials ── */}
        <section id="testimonials" className="space-y-10">
          <div className="text-center space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">Testimonials</p>
            <h2 className="text-4xl md:text-5xl font-bold">
              What Our <span className="gradient-text">Clients Say</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, idx) => (
              <article
                key={t.name}
                className="fade-up rounded-2xl border border-brand/15 bg-surface/40 p-6 card-lift space-y-4"
                style={{ animationDelay: `${idx * 90}ms` }}
              >
                <div className="flex gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-accent text-accent" />
                  ))}
                </div>
                <p className="text-sm text-muted leading-7">&ldquo;{t.quote}&rdquo;</p>
                <div>
                  <p className="font-semibold text-foreground">{t.name}</p>
                  <p className="text-xs text-brand font-medium mt-0.5">{t.role}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ── CTA / Contact ── */}
        <section
          id="contact"
          className="relative overflow-hidden rounded-3xl border border-brand/20 bg-gradient-to-br from-surface/60 to-background p-10 md:p-16 text-center space-y-6"
        >
          <div className="pointer-events-none absolute inset-0 -z-10">
            <div className="absolute top-0 left-1/3 w-72 h-72 bg-brand/20 rounded-full blur-3xl opacity-40" />
            <div className="absolute bottom-0 right-1/3 w-72 h-72 bg-accent/15 rounded-full blur-3xl opacity-30" />
          </div>

          <div className="inline-flex items-center gap-2 rounded-full border border-brand/30 bg-surface/40 px-4 py-2">
            <Zap className="h-4 w-4 text-accent" />
            <span className="text-sm font-medium text-muted">Ready to get started?</span>
          </div>

          <h2 className="text-4xl md:text-6xl font-bold leading-tight">
            Let&apos;s Build Something <span className="gradient-text">Amazing Together</span>
          </h2>
          <p className="text-xl text-muted max-w-2xl mx-auto">
            Get a free consultation and custom quote for your project — no strings attached.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-2">
            <a
              href="mailto:hello@editron.io"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand to-accent px-8 py-3.5 text-sm font-semibold text-white hover:shadow-2xl hover:shadow-brand/40 transition duration-300 glow-pulse btn-tone"
            >
              <Mail className="h-4 w-4" />
              hello@editron.io
            </a>
            <a
              href="tel:+971000000000"
              className="inline-flex items-center gap-2 rounded-full border-2 border-brand/40 px-8 py-3.5 text-sm font-semibold text-foreground hover:bg-brand/10 transition duration-300 btn-tone"
            >
              <Phone className="h-4 w-4" />
              Book a Call
            </a>
          </div>
        </section>
      </main>

      {/* ── Footer ── */}
      <footer className="border-t border-brand/10 bg-background/60 px-6 py-12 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
            {/* Brand */}
            <div className="md:col-span-2 space-y-3">
              <div className="flex items-center">
                <Image
                  src="/logo2.png"
                  alt="Editron logo"
                  width={120}
                  height={52}
                  className="h-14 w-auto object-contain"
                />
              </div>
              <p className="text-sm text-muted max-w-xs leading-relaxed">
                A full-service digital marketing and video editing agency. We help brands grow through powerful visuals and smart strategy.
              </p>
              <div className="flex gap-4 pt-1">
                <a href="#" aria-label="Instagram" className="text-muted hover:text-brand transition">
                  <Globe className="h-5 w-5" />
                </a>
                <a href="#" aria-label="YouTube" className="text-muted hover:text-brand transition">
                  <PlayCircle className="h-5 w-5" />
                </a>
                <a href="#" aria-label="LinkedIn" className="text-muted hover:text-brand transition">
                  <Briefcase className="h-5 w-5" />
                </a>
              </div>
            </div>

            {/* Services */}
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand mb-4">Services</p>
              <ul className="space-y-2 text-sm text-muted">
                {["Video Editing", "Motion Graphics", "Branding", "Digital Marketing"].map((s) => (
                  <li key={s}>
                    <a href="#services" className="hover:text-foreground transition">{s}</a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company */}
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand mb-4">Company</p>
              <ul className="space-y-2 text-sm text-muted">
                {["About", "Portfolio", "Testimonials", "Contact"].map((c) => (
                  <li key={c}>
                    <a href={`#${c.toLowerCase()}`} className="hover:text-foreground transition">{c}</a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="border-t border-brand/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted">
            <p>© 2026 Editron. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-foreground transition">Privacy</a>
              <a href="#" className="hover:text-foreground transition">Terms</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
