"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Play, ArrowRight, Award, Globe2, Sparkle,
  Zap, Shield, Star, ChevronRight,
  Users, TrendingUp, CheckCircle2, Quote,
  ArrowUpRight, Camera, Palette, BarChart3,
  Mail, Phone, MessageSquare, Rocket
} from "lucide-react";
import { stats, tickerItems } from "@/lib/data";
import PreLoader from "@/components/PreLoader";

export default function Home() {
  const [loaderVisible, setLoaderVisible] = useState(true);
  const [loaderExit, setLoaderExit] = useState(false);
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  useEffect(() => {
    const exitTimer = setTimeout(() => setLoaderExit(true), 2000);
    const hideTimer = setTimeout(() => setLoaderVisible(false), 2850);
    return () => {
      clearTimeout(exitTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative bg-background text-foreground overflow-x-hidden flex-1">
      {/* ── PreLoader ── */}
      <PreLoader visible={loaderVisible} exit={loaderExit} />

      <main className="mx-auto w-full">

        {/* ════════════════════════════════════════
            HERO
        ════════════════════════════════════════ */}
        <section className="relative max-w-[1400px] mx-auto px-6 lg:px-12 py-24 lg:py-36">
          {/* Ambient blobs */}
          <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
            <div className="absolute -top-40 left-[10%] w-[650px] h-[650px] bg-gradient-radial from-brand/12 via-brand/4 to-transparent rounded-full blur-3xl opacity-60 animate-ambient" />
            <div className="absolute top-[25%] right-[5%] w-[500px] h-[500px] bg-gradient-radial from-accent/10 via-accent/3 to-transparent rounded-full blur-3xl opacity-50 animate-ambient" style={{ animationDelay: '2s' }} />
            <div className="absolute -bottom-20 left-[40%] w-[450px] h-[450px] bg-gradient-radial from-secondary/8 via-secondary/2 to-transparent rounded-full blur-3xl opacity-40 animate-ambient" style={{ animationDelay: '4s' }} />
          </div>

          {/* Badge */}
          <div className="fade-in-up flex justify-center mb-10">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-brand/20 bg-surface/60 px-5 py-2.5 backdrop-blur-xl shadow-luxury">
              <div className="relative">
                <div className="absolute inset-0 bg-brand/40 rounded-full blur-sm" />
                <Award className="relative h-4 w-4 text-brand" />
              </div>
              <span className="text-sm font-medium text-foreground/80 tracking-wide">
                Trusted by 500+ Premium Brands Across India & GCC
              </span>
              <div className="h-1.5 w-1.5 rounded-full bg-brand animate-pulse" />
            </div>
          </div>

          {/* Headline */}
          <div className="text-center mb-10">
            <h1 className="fade-in-up text-6xl md:text-7xl lg:text-8xl font-bold leading-[1.08] tracking-tight mb-6 animate-delay-1">
              <span className="block mb-2 luxury-gradient-text">
                We Create Content
              </span>
              <span className="block text-foreground/95">
                That Drives Growth.
              </span>
            </h1>

            <p className="fade-in-up text-lg md:text-xl text-muted max-w-2xl mx-auto leading-relaxed font-light animate-delay-2">
              Premium video production, motion design, and marketing strategy —
              crafted for ambitious brands across India and the GCC.
            </p>
          </div>

          {/* CTAs */}
          <div className="fade-in-up flex flex-col sm:flex-row gap-4 justify-center mb-20 animate-delay-3">
            <Link
              href="/portfolio"
              className="group relative inline-flex items-center justify-center gap-3 rounded-full bg-gradient-to-r from-brand via-brand-strong to-brand px-10 py-4 text-base font-semibold text-white overflow-hidden shadow-luxury hover:shadow-luxury-lg transition-all duration-500"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-brand-strong to-accent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <Play className="relative h-5 w-5" fill="currentColor" />
              <span className="relative">Watch Our Work</span>
            </Link>

            <Link
              href="/contact"
              className="group inline-flex items-center justify-center gap-3 rounded-full border-2 border-foreground/15 bg-surface/40 backdrop-blur-sm px-10 py-4 text-base font-semibold text-foreground hover:border-brand/40 hover:bg-surface/60 transition-all duration-300 shadow-premium"
            >
              Start a Project
              <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
            </Link>
          </div>

          {/* Stats */}
          <div className="fade-in-up grid grid-cols-2 lg:grid-cols-4 gap-5 max-w-4xl mx-auto animate-delay-4">
            {stats.map((stat) => (
              <div key={stat.label} className="stat-card-premium group cursor-pointer">
                <div className="relative bg-gradient-to-br from-surface/90 via-surface/70 to-surface/90 backdrop-blur-xl rounded-2xl p-7 border border-foreground/10 hover:border-brand/25 transition-all duration-500 shadow-card hover:shadow-card-hover overflow-hidden text-center">
                  <div className="absolute inset-0 bg-gradient-to-br from-brand/5 via-transparent to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <p className="relative text-4xl lg:text-5xl font-bold mb-1.5 luxury-gradient-text">
                    {stat.value}
                  </p>
                  <p className="relative text-xs text-muted font-medium tracking-wide uppercase">
                    {stat.label}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Floating decorations */}
          <div className="absolute top-24 left-10 w-18 h-18 border border-brand/15 rounded-2xl rotate-12 float opacity-25 hidden lg:block" />
          <div className="absolute top-48 right-14 w-14 h-14 border border-accent/20 rounded-full float opacity-20 hidden lg:block" style={{ animationDelay: "1.2s" }} />
          <div className="absolute bottom-28 left-[18%] w-10 h-10 bg-gradient-to-br from-brand/15 to-transparent rounded-lg rotate-45 float opacity-15 hidden lg:block" style={{ animationDelay: "2.5s" }} />
        </section>

        {/* ════════════════════════════════════════
            MARQUEE TICKER
        ════════════════════════════════════════ */}
        <section className="relative py-4">
          <div className="overflow-hidden bg-gradient-to-r from-brand via-brand-strong to-accent shadow-luxury-lg">
            <div className="marquee-track py-5">
              {[...tickerItems, ...tickerItems].map((item, i) => (
                <span
                  key={`${item}-${i}`}
                  className="inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/15 backdrop-blur-sm px-6 py-2.5 text-sm font-semibold text-white whitespace-nowrap hover:bg-white/25 transition-colors duration-300 cursor-default"
                >
                  <Sparkle className="h-3.5 w-3.5" fill="currentColor" />
                  {item}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* ════════════════════════════════════════
            VIDEO-FIRST INTRO BLOCK
        ════════════════════════════════════════ */}
        <section className="relative max-w-[1400px] mx-auto px-6 lg:px-12 py-24 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left — Text */}
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 rounded-full border border-brand/20 bg-surface/50 backdrop-blur-sm px-4 py-2">
                <Camera className="h-4 w-4 text-brand" />
                <span className="text-sm font-medium text-muted">Video & Marketing Experts</span>
              </div>

              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                <span className="text-foreground">Content That </span>
                <span className="luxury-gradient-text">Speaks Volumes</span>
              </h2>

              <p className="text-lg text-muted leading-relaxed">
                In today's fast-moving digital landscape, great content is the difference
                between being seen and being remembered. We produce videos and campaigns
                that don't just look good — they convert.
              </p>

              <div className="space-y-4">
                {videoPoints.map((point) => {
                  const Icon = point.icon;
                  return (
                    <div key={point.text} className="flex items-start gap-4">
                      <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-brand/20 to-accent/20 border border-brand/25 flex-shrink-0 mt-0.5">
                        <Icon className="h-5 w-5 text-brand" />
                      </div>
                      <div>
                        <p className="font-semibold text-foreground text-sm">{point.title}</p>
                        <p className="text-muted text-sm mt-0.5">{point.text}</p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <Link
                href="/services"
                className="group inline-flex items-center gap-2 text-brand font-semibold hover:gap-3 transition-all duration-300"
              >
                Explore all services
                <ArrowRight className="h-5 w-5" />
              </Link>
            </div>

            {/* Right — Visual Reel Card */}
            <div className="relative">
              {/* Main video card */}
              <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-surface/90 to-surface/60 border border-foreground/10 shadow-luxury-lg aspect-video">
                {/* Gradient background simulating video */}
                <div className="absolute inset-0 bg-gradient-to-br from-brand/25 via-accent/15 to-secondary/20" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                {/* Shimmer sweep */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/8 to-transparent -translate-x-full animate-shimmer-slow" />

                {/* Play button */}
                <Link
                  href="/portfolio"
                  className="absolute inset-0 flex items-center justify-center group/play cursor-pointer"
                >
                  <div className="relative">
                    <div className="absolute inset-0 bg-brand/30 rounded-full blur-2xl scale-75 group-hover/play:scale-110 transition-transform duration-500" />
                    <div className="relative w-20 h-20 rounded-full bg-white/15 backdrop-blur-md border border-white/25 flex items-center justify-center group-hover/play:scale-110 group-hover/play:bg-white/25 transition-all duration-500 shadow-luxury">
                      <Play className="h-8 w-8 text-white ml-1" fill="currentColor" />
                    </div>
                  </div>
                </Link>

                {/* Bottom label */}
                <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between">
                  <span className="text-white/80 text-sm font-medium">Our Latest Showreel</span>
                  <span className="text-white/50 text-xs">2026</span>
                </div>
              </div>

              {/* Floating stat card */}
              <div className="absolute -top-6 -right-6 bg-gradient-to-br from-surface/95 to-surface/80 backdrop-blur-xl rounded-2xl p-5 border border-foreground/10 shadow-luxury hidden lg:block">
                <p className="text-3xl font-bold luxury-gradient-text">500+</p>
                <p className="text-xs text-muted mt-1 font-medium">Videos Delivered</p>
              </div>

              {/* Floating client card */}
              <div className="absolute -bottom-6 -left-6 bg-gradient-to-br from-surface/95 to-surface/80 backdrop-blur-xl rounded-2xl p-5 border border-foreground/10 shadow-luxury hidden lg:block">
                <div className="flex items-center gap-3">
                  <div className="flex -space-x-2">
                    {["A", "M", "P"].map((letter, i) => (
                      <div
                        key={i}
                        className="w-8 h-8 rounded-full bg-gradient-to-br from-brand to-accent border-2 border-surface flex items-center justify-center text-white text-xs font-bold"
                      >
                        {letter}
                      </div>
                    ))}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground">150+ Clients</p>
                    <div className="flex gap-0.5 mt-0.5">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className="h-3 w-3 fill-brand text-brand" />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ════════════════════════════════════════
            WHY EDITRON
        ════════════════════════════════════════ */}
        <section className="relative bg-gradient-to-b from-surface/40 to-transparent py-24 lg:py-32">
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-2 rounded-full border border-brand/20 bg-surface/50 backdrop-blur-sm px-4 py-2 mb-6">
                <Star className="h-4 w-4 text-brand" fill="currentColor" />
                <span className="text-sm font-medium text-muted">Why Editron</span>
              </div>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                <span className="luxury-gradient-text">Built for Scale,</span>
                <br />
                <span className="text-foreground">Crafted for Excellence</span>
              </h2>
              <p className="text-lg text-muted max-w-2xl mx-auto">
                We combine cutting-edge technology with world-class creative talent to deliver
                content that elevates your brand across all platforms.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {whyChooseUs.map((item, index) => (
                <div
                  key={item.title}
                  className="group relative bg-gradient-to-br from-surface/90 via-surface/70 to-surface/90 backdrop-blur-xl rounded-3xl p-8 border border-foreground/10 hover:border-brand/30 transition-all duration-500 shadow-card hover:shadow-card-hover overflow-hidden cursor-default"
                  style={{ animationDelay: `${index * 80}ms` }}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-brand/5 via-transparent to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  <div className="relative z-10">
                    <div className="inline-flex items-center justify-center w-13 h-13 rounded-2xl bg-gradient-to-br from-brand/20 to-accent/20 border border-brand/25 mb-6 group-hover:scale-110 transition-transform duration-500 p-3">
                      <item.icon className="h-6 w-6 text-brand" />
                    </div>

                    <h3 className="text-lg font-bold mb-3 text-foreground group-hover:text-brand transition-colors duration-300">
                      {item.title}
                    </h3>
                    <p className="text-sm text-muted leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="absolute -bottom-8 -right-8 w-28 h-28 bg-gradient-to-br from-brand/8 to-transparent rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ════════════════════════════════════════
            OUR SERVICES
        ════════════════════════════════════════ */}
        <section className="relative max-w-[1400px] mx-auto px-6 lg:px-12 py-24 lg:py-32">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 rounded-full border border-brand/20 bg-surface/50 backdrop-blur-sm px-4 py-2 mb-6">
              <Palette className="h-4 w-4 text-brand" />
              <span className="text-sm font-medium text-muted">Our Services</span>
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              <span className="text-foreground">Everything Your Brand </span>
              <span className="luxury-gradient-text">Needs to Shine</span>
            </h2>
            <p className="text-lg text-muted max-w-2xl mx-auto">
              From concept to delivery — video, motion, and marketing handled in-house.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-6">
            {services.map((service) => (
              <Link
                key={service.title}
                href={service.href}
                className="group relative bg-gradient-to-br from-surface/90 via-surface/70 to-surface/90 backdrop-blur-xl rounded-3xl p-10 border border-foreground/10 hover:border-brand/40 transition-all duration-500 shadow-card hover:shadow-card-hover overflow-hidden cursor-pointer"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-brand/5 via-transparent to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div className="relative z-10">
                  <div className="flex items-start justify-between mb-6">
                    <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-brand/20 to-accent/20 border border-brand/25 group-hover:scale-110 transition-transform duration-500">
                      <service.icon className="h-7 w-7 text-brand" />
                    </div>
                    <ArrowUpRight className="h-6 w-6 text-muted/50 group-hover:text-brand group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300" />
                  </div>

                  <h3 className="text-xl font-bold mb-3 text-foreground group-hover:text-brand transition-colors duration-300">
                    {service.title}
                  </h3>
                  <p className="text-muted leading-relaxed text-sm mb-5">
                    {service.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {service.features.map((feature) => (
                      <span
                        key={feature}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-muted bg-surface/50 border border-foreground/10 rounded-full px-3 py-1.5"
                      >
                        <CheckCircle2 className="h-3 w-3 text-brand" />
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="absolute -bottom-12 -right-12 w-36 h-36 bg-gradient-to-br from-brand/8 to-transparent rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </Link>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              href="/services"
              className="group inline-flex items-center gap-2 text-brand font-semibold text-sm hover:gap-3 transition-all duration-300"
            >
              View all services
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>

        {/* ════════════════════════════════════════
            PROCESS
        ════════════════════════════════════════ */}
        <section className="relative bg-gradient-to-b from-surface/40 to-transparent py-24 lg:py-32">
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-2 rounded-full border border-brand/20 bg-surface/50 backdrop-blur-sm px-4 py-2 mb-6">
                <Zap className="h-4 w-4 text-brand" />
                <span className="text-sm font-medium text-muted">Our Process</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                <span className="luxury-gradient-text">Simple. Transparent.</span>
                <br />
                <span className="text-foreground">Results-Driven.</span>
              </h2>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {process.map((step, index) => {
                const Icon = step.icon;
                return (
                  <div key={step.title} className="relative group cursor-default">
                    <div className="relative bg-gradient-to-br from-surface/90 via-surface/70 to-surface/90 backdrop-blur-xl rounded-3xl p-8 border border-foreground/10 hover:border-brand/30 transition-all duration-500 shadow-card hover:shadow-card-hover overflow-hidden h-full text-center">
                      <div className="absolute inset-0 bg-gradient-to-br from-brand/5 via-transparent to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                      <div className="relative z-10">
                        <div className="inline-flex items-center justify-center w-14 h-14 mx-auto rounded-2xl bg-gradient-to-br from-brand via-brand-strong to-accent text-white mb-5 group-hover:scale-110 transition-transform duration-500 shadow-lg">
                          <Icon className="h-7 w-7" />
                        </div>

                        <h3 className="text-lg font-bold mb-3 text-foreground group-hover:text-brand transition-colors duration-300">
                          {step.title}
                        </h3>
                        <p className="text-sm text-muted leading-relaxed">
                          {step.description}
                        </p>
                      </div>
                    </div>

                    {/* Connector */}
                    {index < process.length - 1 && (
                      <div className="hidden lg:block absolute top-14 -right-3 w-6 h-0.5 bg-gradient-to-r from-brand/40 to-transparent z-20" />
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ════════════════════════════════════════
            TESTIMONIALS
        ════════════════════════════════════════ */}
        <section className="relative max-w-[1400px] mx-auto px-6 lg:px-12 py-24 lg:py-32">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 rounded-full border border-brand/20 bg-surface/50 backdrop-blur-sm px-4 py-2 mb-6">
              <Quote className="h-4 w-4 text-brand" />
              <span className="text-sm font-medium text-muted">Client Stories</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="text-foreground">Trusted by </span>
              <span className="luxury-gradient-text">Industry Leaders</span>
            </h2>
          </div>

          <div className="relative max-w-4xl mx-auto">
            <div className="relative bg-gradient-to-br from-surface/90 via-surface/70 to-surface/90 backdrop-blur-xl rounded-3xl p-10 lg:p-14 border border-foreground/10 shadow-luxury overflow-hidden cursor-default">
              <div className="absolute inset-0 bg-gradient-to-br from-brand/5 via-transparent to-accent/5" />
              <Quote className="absolute top-8 left-8 h-14 w-14 text-brand/15" />

              <div className="relative z-10">
                <p className="text-xl md:text-2xl text-foreground/85 leading-relaxed mb-8 font-light italic">
                  "{testimonials[activeTestimonial].quote}"
                </p>

                <div className="flex items-center gap-4">
                  <div className="w-13 h-13 rounded-full bg-gradient-to-br from-brand to-accent flex items-center justify-center text-white font-bold text-lg p-3">
                    {testimonials[activeTestimonial].name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-bold text-foreground">{testimonials[activeTestimonial].name}</p>
                    <p className="text-sm text-muted">{testimonials[activeTestimonial].position}</p>
                    <p className="text-xs text-muted/60 mt-0.5">{testimonials[activeTestimonial].company}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Dots */}
            <div className="flex justify-center gap-2 mt-8">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveTestimonial(index)}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${index === activeTestimonial
                    ? "w-8 bg-brand"
                    : "w-2 bg-muted/25 hover:bg-muted/50"
                    }`}
                  aria-label={`View testimonial ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </section>

        {/* ════════════════════════════════════════
            CONTACT CTA
        ════════════════════════════════════════ */}
        <section className="relative max-w-[1400px] mx-auto px-6 lg:px-12 pb-24 lg:pb-32">
          <div className="relative bg-gradient-to-br from-brand via-brand-strong to-accent rounded-md md:rounded-3xl p-12 lg:p-16 overflow-hidden shadow-luxury-lg">
            <div className="absolute top-0 right-0 w-96 h-96 bg-white/8 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-80 h-80 bg-black/10 rounded-full blur-3xl" />

            <div className="relative z-10 text-center max-w-2xl mx-auto">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-5">
                Let's Create Something Extraordinary
              </h2>
              <p className="text-lg text-white/80 mb-10 leading-relaxed">
                Partner with Editron to bring your creative vision to life.
                Our team is ready to transform your brand with content that resonates.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
                <Link
                  href="/contact"
                  className="group inline-flex text-nowrap items-center justify-center gap-3 rounded-full bg-white text-brand px-10 py-4 text-base font-semibold hover:bg-white/95 transition-all duration-300 shadow-xl hover:shadow-2xl hover:scale-105 cursor-pointer"
                >
                  Start Your Project
                  <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
                </Link>

                <Link
                  href="/portfolio"
                  className="group inline-flex items-center justify-center gap-3 rounded-full border-2 border-white/25 bg-white/10 text-white px-10 py-4 text-base font-semibold hover:bg-white/20 hover:border-white/40 transition-all duration-300 cursor-pointer"
                >
                  <Play className="h-5 w-5" fill="currentColor" />
                  View Our Work
                </Link>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-white/70 text-sm">
                <a href="tel:+971 55 334 3164" className="flex items-center gap-2 hover:text-white transition-colors cursor-pointer">
                  <Phone className="h-4 w-4" />
                  <span>+971 55 334 3164</span>
                </a>
                <div className="hidden sm:block w-1 h-1 rounded-full bg-white/30" />
                <a href="mailto:hello@editron.com" className="flex items-center gap-2 hover:text-white transition-colors cursor-pointer">
                  <Mail className="h-4 w-4" />
                  <span>hello@editron.com</span>
                </a>
              </div>
            </div>
          </div>
        </section>

      </main>
    </div>
  );
}

// ── PAGE DATA ──────────────────────────────────────────────────

const videoPoints = [
  {
    icon: Camera,
    title: "Cinematic Video Production",
    text: "4K/8K shoots with professional color grading and sound design that elevate your brand."
  },
  {
    icon: Zap,
    title: "Fast Turnaround",
    text: "Rapid delivery without compromise — most projects completed within 3–5 business days."
  },
  {
    icon: TrendingUp,
    title: "Performance-Focused",
    text: "Content engineered to drive engagement, views, and conversions on every platform."
  }
];

const whyChooseUs = [
  {
    icon: Zap,
    title: "Lightning-Fast Delivery",
    description: "Rapid turnaround times with no quality trade-offs. Our streamlined workflows deliver on schedule, every time."
  },
  {
    icon: Award,
    title: "Award-Winning Creatives",
    description: "Handpicked professionals with proven track records creating content for global brands across industries."
  },
  {
    icon: Shield,
    title: "Fully Confidential",
    description: "Bank-level data protection, NDA compliance, and secure file handling on every engagement."
  },
  {
    icon: Users,
    title: "Dedicated Account Manager",
    description: "A single point of contact who knows your brand inside-out and ensures consistent quality across all deliverables."
  },
  {
    icon: TrendingUp,
    title: "Data-Driven Approach",
    description: "Every creative decision is backed by analytics. We optimize content based on what actually resonates."
  },
  {
    icon: Globe2,
    title: "India & GCC Expertise",
    description: "Deep cultural understanding of both markets — creating content that genuinely connects with your audience."
  }
];

const services = [
  {
    icon: Camera,
    title: "Video Editing & Production",
    description: "From corporate films to social reels — we transform raw footage into compelling stories with expert editing, color grading, and sound design.",
    features: ["4K/8K Editing", "Color Grading", "Sound Design", "VFX"],
    href: "/services"
  },
  {
    icon: Palette,
    title: "Motion Graphics & Animation",
    description: "Stunning 2D/3D animations and motion design that bring your brand identity to life across every touchpoint.",
    features: ["2D/3D Animation", "Logo Animation", "Explainer Videos", "Kinetic Type"],
    href: "/services"
  },
  {
    icon: BarChart3,
    title: "Digital Marketing & Strategy",
    description: "Data-driven campaigns and content strategies that grow your audience and drive measurable business results.",
    features: ["Social Media", "Content Strategy", "SEO/SEM", "Analytics"],
    href: "/services"
  },
  {
    icon: Sparkle,
    title: "Brand & Creative Direction",
    description: "Build a powerful brand identity — from logo and visual guidelines to complete creative direction that sets you apart.",
    features: ["Brand Identity", "Visual Guidelines", "Creative Direction", "Positioning"],
    href: "/services"
  }
];

const process = [
  {
    icon: MessageSquare,
    title: "Brief & Discovery",
    description: "Share your vision and goals. We listen, ask the right questions, and map out a clear creative plan."
  },
  {
    icon: Users,
    title: "Team Assignment",
    description: "We match you with the perfect creative team based on your project type, industry, and style."
  },
  {
    icon: Camera,
    title: "Create & Produce",
    description: "Our team crafts your content with precision. You get live progress updates and collaborative feedback."
  },
  {
    icon: Rocket,
    title: "Deliver & Launch",
    description: "Polished, platform-ready files delivered on time. We support you through launch and beyond."
  }
];

const testimonials = [
  {
    quote: "Editron transformed our social media presence completely. The quality of video content and strategic approach resulted in a 300% increase in engagement within just 3 months.",
    name: "Ahmed Al-Mansouri",
    position: "Marketing Director",
    company: "Emirates Retail Group, Dubai"
  },
  {
    quote: "Working with Editron feels like having an in-house creative team with world-class expertise. Their motion graphics work for our product launches has been exceptional.",
    name: "Priya Sharma",
    position: "Chief Brand Officer",
    company: "TechVista Solutions, Bangalore"
  },
  {
    quote: "The level of professionalism is unmatched. Editron delivered our corporate campaign ahead of schedule, exceeding our ROI expectations by 250%.",
    name: "Mohammed bin Rashid",
    position: "CEO",
    company: "Al-Noor Investments, Abu Dhabi"
  },
  {
    quote: "Editron's flexible approach and consistent quality have been instrumental in building our brand across GCC markets. A true creative partner.",
    name: "Rajesh Kumar",
    position: "Founder & CMO",
    company: "StartupHub India, Mumbai"
  }
];