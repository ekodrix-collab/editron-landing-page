"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Play, Sparkles, ArrowRight } from "lucide-react";
import { stats, tickerItems } from "@/lib/data";

export default function Home() {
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
    <div className="relative bg-background text-foreground overflow-x-hidden flex-1">
      {/* ── Intro Loader ── */}
      {loaderVisible && (
        <div className={`loader-overlay ${loaderExit ? "loader-exit" : ""}`}>
          <div className="loader-ring loader-ring-1" />
          <div className="loader-ring loader-ring-2" />
          <div className="loader-ring loader-ring-3" />
          <div className="loader-logo">
            <Image
              src="/logo2.png"
              alt="Editron"
              width={200}
              height={200}
              className="object-contain"
              priority
            />
          </div>
          <p className="loader-brand">editron</p>
          <div className="loader-bar-wrap">
            <div className="loader-bar" />
          </div>
        </div>
      )}

      <main className="mx-auto w-full max-w-7xl space-y-24 px-6 py-16 lg:px-8 lg:py-24">
        {/* ── Hero ── */}
        <section className="relative text-center space-y-8">
          {/* Ambient blobs — multi-color */}
          <div className="pointer-events-none absolute inset-0 -z-10">
            <div className="absolute -top-20 left-1/4 w-80 h-80 bg-brand/25 rounded-full blur-3xl opacity-60 animate-pulse" />
            <div className="absolute top-10 right-1/5 w-64 h-64 bg-secondary/20 rounded-full blur-3xl opacity-50 animate-pulse" style={{ animationDelay: "0.8s" }} />
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-highlight/12 rounded-full blur-3xl opacity-40 animate-pulse" style={{ animationDelay: "1.5s" }} />
          </div>

          <div className="fade-in-up inline-flex items-center gap-2 rounded-full border border-brand/30 bg-surface/50 px-4 py-2 backdrop-blur-sm">
            <Sparkles className="h-4 w-4 text-secondary" />
            <span className="text-sm font-medium text-muted">
              India &amp; GCC&apos;s Premier Creative Platform
            </span>
          </div>

          <h1 className="fade-in-up text-5xl md:text-7xl font-bold leading-tight animate-delay-1">
            <span className="gradient-text">Hire Top Creatives.</span>
            <br />
            <span className="text-foreground">Grow Your Brand.</span>
          </h1>

          <p className="fade-in-up text-lg md:text-xl text-muted max-w-2xl mx-auto leading-relaxed animate-delay-2">
            Editron connects brands with expert video editors, motion designers, and marketing strategists across India &amp; GCC — so you can ship stunning content, fast.
          </p>

          <div className="fade-in-up flex flex-col sm:flex-row gap-4 justify-center animate-delay-3">
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand via-secondary to-highlight px-8 py-3.5 text-sm font-semibold text-white hover:shadow-xl hover:shadow-brand/40 transition duration-300 glow-pulse"
            >
              <Play className="h-4 w-4" />
              See Our Work
            </Link>
            <Link
              href="/pricing"
              className="inline-flex items-center gap-2 rounded-full border-2 border-secondary/40 px-8 py-3.5 text-sm font-semibold text-foreground hover:bg-brand/10 hover:border-secondary/60 transition duration-300"
            >
              View Pricing
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Stats */}
          <div className="fade-in-up pt-8 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-2xl mx-auto animate-delay-4">
            {stats.map((stat) => (
              <div key={stat.label} className="relative group">
                <div className="absolute inset-0 bg-gradient-to-br from-brand/25 via-secondary/15 to-highlight/20 rounded-xl blur opacity-0 group-hover:opacity-100 transition duration-300" />
                <div className="relative bg-surface/50 backdrop-blur-sm rounded-xl p-4 border border-brand/15 hover:border-secondary/40 transition duration-300 card-lift">
                  <p className="text-2xl font-bold gradient-text">{stat.value}</p>
                  <p className="text-xs text-muted mt-1">{stat.label}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Floating decorations */}
          <div className="absolute top-16 left-8 w-16 h-16 border border-secondary/25 rounded-lg float pointer-events-none opacity-40" />
          <div className="absolute bottom-16 right-8 w-12 h-12 border border-highlight/25 rounded-full float pointer-events-none opacity-40" style={{ animationDelay: "1s" }} />
        </section>

        {/* ── Marquee ticker ── */}
        <section className="-mx-6 lg:-mx-8 overflow-hidden rounded-2xl bg-gradient-to-r from-brand-strong via-brand to-secondary py-4">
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
      </main>
    </div>
  );
}
