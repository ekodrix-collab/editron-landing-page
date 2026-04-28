import { Sparkle, Star, ArrowRight, Play, ArrowUpRight, Quote } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function PortfolioPage() {
  return (
    <main className="mx-auto w-full flex-1">
      {/* ── HERO SECTION ── */}
      <section className="relative max-w-[1400px] mx-auto px-6 lg:px-12 py-24 lg:py-32">
        {/* Premium ambient lighting */}
        <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute -top-32 left-[10%] w-[600px] h-[600px] bg-gradient-radial from-brand/15 via-brand/5 to-transparent rounded-full blur-3xl opacity-70 animate-ambient" />
          <div className="absolute top-[30%] right-[10%] w-[500px] h-[500px] bg-gradient-radial from-accent/12 via-accent/4 to-transparent rounded-full blur-3xl opacity-60 animate-ambient" style={{ animationDelay: '2s' }} />
        </div>

        <div className="text-center space-y-6 mb-20">
          <div className="inline-flex items-center gap-2 rounded-full border border-brand/20 bg-surface/50 backdrop-blur-sm px-4 py-2 mb-4">
            <Sparkle className="h-4 w-4 text-brand" fill="currentColor" />
            <span className="text-sm font-medium text-muted">Our Portfolio</span>
          </div>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
            <span className="text-foreground">Featured </span>
            <span className="luxury-gradient-text">Creative Work</span>
          </h1>

          <p className="text-lg md:text-xl text-muted max-w-3xl mx-auto leading-relaxed font-light">
            Explore our portfolio of exceptional creative projects delivered for premium brands
            across India and the GCC region.
          </p>
        </div>

        {/* Decorative elements */}
        <div className="absolute top-20 right-16 w-16 h-16 border border-brand/15 rounded-2xl rotate-12 float opacity-30 hidden lg:block" />
        <div className="absolute bottom-20 left-12 w-12 h-12 border border-accent/20 rounded-full float opacity-25 hidden lg:block" style={{ animationDelay: "1.5s" }} />
      </section>

      {/* ── PORTFOLIO GRID ── */}
      <section className="relative max-w-[1400px] mx-auto px-6 lg:px-12 pb-24 lg:pb-32">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {work.map((project, idx) => (
            <Link
              key={project.title}
              href={project.href || "#"}
              className="group relative bg-gradient-to-br from-surface/90 via-surface/70 to-surface/90 backdrop-blur-xl rounded-3xl overflow-hidden border border-foreground/10 hover:border-brand/40 transition-all duration-500 shadow-card hover:shadow-card-hover cursor-pointer"
              style={{ animationDelay: `${idx * 100}ms` }}
            >
              {/* Image/Video Placeholder */}
              <div className="relative h-80 bg-gradient-to-br from-brand/20 via-secondary/15 to-accent/10 overflow-hidden">
                {/* Shimmer effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />

                {/* Play button overlay */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="relative">
                    <div className="absolute inset-0 bg-brand/40 rounded-full blur-2xl scale-0 group-hover:scale-100 transition-transform duration-500" />
                    <div className="relative w-20 h-20 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center group-hover:scale-110 group-hover:bg-white/20 transition-all duration-500">
                      <Play className="h-8 w-8 text-white ml-1" fill="currentColor" />
                    </div>
                  </div>
                </div>

                {/* Category badge */}
                <div className="absolute top-6 left-6">
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/30 backdrop-blur-md px-4 py-2 text-xs font-semibold text-white">
                    <Sparkle className="h-3 w-3" fill="currentColor" />
                    {project.category}
                  </span>
                </div>

                {/* Arrow icon */}
                <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center">
                    <ArrowUpRight className="h-5 w-5 text-white" />
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="relative p-8">
                <div className="absolute inset-0 bg-gradient-to-br from-brand/5 via-transparent to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div className="relative z-10 space-y-3">
                  <h3 className="text-2xl font-bold text-foreground group-hover:text-brand transition-colors duration-300">
                    {project.title}
                  </h3>
                  <p className="text-muted leading-relaxed">
                    {project.desc}
                  </p>

                  {/* Tags */}
                  {project.tags && (
                    <div className="flex flex-wrap gap-2 pt-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-xs font-medium text-muted bg-surface/50 border border-foreground/10 rounded-full px-3 py-1"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Decorative glow */}
                <div className="absolute -bottom-12 -right-12 w-40 h-40 bg-gradient-to-br from-brand/10 to-transparent rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
            </Link>
          ))}
        </div>

        {/* View All Projects CTA */}
        <div className="text-center mt-16">
          <Link
            href="/contact"
            className="group inline-flex items-center gap-2 text-brand font-semibold hover:gap-3 transition-all duration-300"
          >
            <span>Want to see more? Get in touch</span>
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="relative bg-gradient-to-b from-surface/50 to-transparent py-24 lg:py-32">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 rounded-full border border-brand/20 bg-surface/50 backdrop-blur-sm px-4 py-2 mb-6">
              <Quote className="h-4 w-4 text-brand" />
              <span className="text-sm font-medium text-muted">Client Success Stories</span>
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              <span className="text-foreground">What Our </span>
              <span className="luxury-gradient-text">Clients Say</span>
            </h2>
            <p className="text-lg text-muted max-w-2xl mx-auto">
              Don't just take our word for it — hear from the brands we've helped transform.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, idx) => (
              <article
                key={testimonial.name}
                className="group relative bg-gradient-to-br from-surface/90 via-surface/70 to-surface/90 backdrop-blur-xl rounded-3xl p-8 border border-foreground/10 hover:border-brand/30 transition-all duration-500 shadow-card hover:shadow-card-hover overflow-hidden cursor-default"
                style={{ animationDelay: `${idx * 100}ms` }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-brand/5 via-transparent to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div className="relative z-10 space-y-6">
                  {/* Star Rating */}
                  <div className="flex gap-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className="h-5 w-5 fill-brand text-brand"
                      />
                    ))}
                  </div>

                  {/* Quote */}
                  <Quote className="h-10 w-10 text-brand/20" />
                  <p className="text-muted leading-relaxed italic">
                    "{testimonial.quote}"
                  </p>

                  {/* Author */}
                  <div className="flex items-center gap-4 pt-4 border-t border-foreground/10">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-brand to-accent flex items-center justify-center text-white font-bold text-lg">
                      {testimonial.name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-bold text-foreground">{testimonial.name}</p>
                      <p className="text-sm text-brand">{testimonial.role}</p>
                      {testimonial.company && (
                        <p className="text-xs text-muted mt-0.5">{testimonial.company}</p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Decorative glow */}
                <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-gradient-to-br from-brand/10 to-transparent rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA SECTION ── */}
      <section className="relative max-w-[1400px] mx-auto px-6 lg:px-12 pb-24 lg:pb-32">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            <span className="text-foreground">Ready to Create </span>
            <span className="luxury-gradient-text">Your Success Story?</span>
          </h2>
          <p className="text-lg text-muted mb-10">
            Let's discuss how we can bring your creative vision to life with exceptional results.
          </p>

          <Link
            href="/contact"
            className="group relative inline-flex items-center justify-center gap-3 rounded-full bg-gradient-to-r from-brand via-brand-strong to-brand px-10 py-4 text-base font-semibold text-white overflow-hidden shadow-luxury hover:shadow-luxury-lg transition-all duration-500"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-brand-strong to-accent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <span className="relative">Start Your Project</span>
            <ArrowRight className="relative h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
            <div className="absolute inset-0 rounded-full bg-white/20 scale-0 group-hover:scale-100 opacity-0 group-hover:opacity-100 blur-xl transition-all duration-500" />
          </Link>
        </div>
      </section>
    </main>
  );
}

// ── DATA ──
const work = [
  {
    title: "Brand Campaign for Emirates Luxury",
    category: "Video Production",
    desc: "A comprehensive video campaign showcasing luxury properties across Dubai, featuring 4K cinematography and advanced motion graphics.",
    tags: ["4K Video", "Color Grading", "Motion Graphics"],
    href: "#"
  },
  {
    title: "Product Launch Animation",
    category: "Motion Graphics",
    desc: "Dynamic 3D animation and explainer video for a tech startup's product launch, resulting in 300% increase in engagement.",
    tags: ["3D Animation", "Explainer Video", "Brand Storytelling"],
    href: "#"
  },
  {
    title: "Social Media Strategy",
    category: "Digital Marketing",
    desc: "Complete social media overhaul and content strategy for a leading F&B brand, growing followers by 150% in 3 months.",
    tags: ["Content Strategy", "Social Media", "Analytics"],
    href: "#"
  },
  {
    title: "Corporate Brand Identity",
    category: "Branding",
    desc: "Full brand identity redesign including logo, visual guidelines, and marketing collateral for a Fortune 500 company.",
    tags: ["Brand Identity", "Logo Design", "Guidelines"],
    href: "#"
  },
  {
    title: "Event Highlight Reel",
    category: "Video Editing",
    desc: "Fast-paced highlight reel for a major tech conference in Abu Dhabi, delivered within 24 hours of event conclusion.",
    tags: ["Event Coverage", "Fast Turnaround", "Highlights"],
    href: "#"
  },
  {
    title: "E-commerce Campaign",
    category: "Content Production",
    desc: "Multi-platform content production including product photography, videos, and social ads for major e-commerce brand.",
    tags: ["Photography", "Video Ads", "Product Content"],
    href: "#"
  }
];

const testimonials = [
  {
    name: "Ahmed Al-Mansouri",
    role: "Marketing Director",
    company: "Emirates Retail Group",
    quote: "Editron transformed our social media presence completely. The quality of video content and strategic approach resulted in a 300% increase in engagement within just 3 months."
  },
  {
    name: "Priya Sharma",
    role: "Chief Brand Officer",
    company: "TechVista Solutions",
    quote: "Working with Editron feels like having an in-house creative team with world-class expertise. Their motion graphics work for our product launches has been exceptional."
  },
  {
    name: "Mohammed bin Rashid",
    role: "CEO",
    company: "Al-Noor Investments",
    quote: "The level of professionalism and creativity is unmatched. Editron delivered our corporate video campaign ahead of schedule, exceeding our ROI expectations by 250%."
  }
];