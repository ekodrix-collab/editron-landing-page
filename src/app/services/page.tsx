import { CheckCircle2, ArrowUpRight, Sparkle, Star, Zap } from "lucide-react";
import Link from "next/link";

export default function ServicesPage() {
  return (
    <main className="mx-auto w-full flex-1">
      {/* ── HERO SECTION ── */}
      <section className="relative max-w-[1400px] mx-auto px-6 lg:px-12 py-24 lg:py-32">
        {/* Premium ambient lighting */}
        <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute -top-32 left-[20%] w-[500px] h-[500px] bg-gradient-radial from-brand/12 via-brand/4 to-transparent rounded-full blur-3xl opacity-70 animate-ambient" />
          <div className="absolute top-[30%] right-[10%] w-[400px] h-[400px] bg-gradient-radial from-accent/10 via-accent/3 to-transparent rounded-full blur-3xl opacity-60 animate-ambient" style={{ animationDelay: '2s' }} />
        </div>

        <div className="text-center space-y-6 mb-16">
          <div className="inline-flex items-center gap-2 rounded-full border border-brand/20 bg-surface/50 backdrop-blur-sm px-4 py-2 mb-4">
            <Sparkle className="h-4 w-4 text-brand" fill="currentColor" />
            <span className="text-sm font-medium text-muted">What We Do</span>
          </div>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
            <span className="text-foreground">Services That </span>
            <br />
            <span className="luxury-gradient-text">Drive Real Results</span>
          </h1>

          <p className="text-lg md:text-xl text-muted max-w-3xl mx-auto leading-relaxed font-light">
            From a single video edit to a complete brand transformation — we handle everything
            in-house with world-class expertise and zero outsourcing.
          </p>
        </div>

        {/* Decorative elements */}
        <div className="absolute top-20 right-16 w-16 h-16 border border-brand/15 rounded-2xl rotate-12 float opacity-30 hidden lg:block" />
        <div className="absolute bottom-20 left-12 w-12 h-12 border border-accent/20 rounded-full float opacity-25 hidden lg:block" style={{ animationDelay: "1.5s" }} />
      </section>

      {/* ── SERVICES GRID ── */}
      <section className="relative max-w-[1400px] mx-auto px-6 lg:px-12 pb-24 lg:pb-32">
        <div className="grid lg:grid-cols-2 gap-8">
          {services.map((service, idx) => {
            const Icon = service.icon;
            return (
              <Link
                key={service.title}
                href={service.href}
                className="group relative bg-gradient-to-br from-surface/90 via-surface/70 to-surface/90 backdrop-blur-xl rounded-3xl p-10 border border-foreground/10 hover:border-brand/40 transition-all duration-500 shadow-card hover:shadow-card-hover overflow-hidden cursor-pointer"
                style={{ animationDelay: `${idx * 100}ms` }}
              >
                {/* Gradient overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-brand/5 via-transparent to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div className="relative z-10">
                  {/* Icon & Arrow */}
                  <div className="flex items-start justify-between mb-6">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-brand/20 to-accent/20 border border-brand/30 group-hover:scale-110 transition-transform duration-500">
                      <Icon className="h-8 w-8 text-brand" />
                    </div>
                    <ArrowUpRight className="h-6 w-6 text-muted group-hover:text-brand group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300" />
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-2xl font-bold mb-4 text-foreground group-hover:text-brand transition-colors duration-300">
                    {service.title}
                  </h3>
                  <p className="text-muted leading-relaxed mb-6 text-base">
                    {service.description}
                  </p>

                  {/* Feature Tags */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {service.tags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-muted bg-surface/50 border border-foreground/10 rounded-full px-3 py-1.5 group-hover:border-brand/30 transition-colors duration-300"
                      >
                        <CheckCircle2 className="h-3 w-3 text-brand" />
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Learn More Link */}
                  <div className="flex items-center gap-2 text-brand font-semibold text-sm group-hover:gap-3 transition-all duration-300">
                    <span>Learn more about this service</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </div>
                </div>

                {/* Decorative glow */}
                <div className="absolute -bottom-12 -right-12 w-40 h-40 bg-gradient-to-br from-brand/10 to-transparent rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </Link>
            );
          })}
        </div>
      </section>

      {/* ── WHY CHOOSE EDITRON ── */}
      <section className="relative bg-gradient-to-b from-surface/50 to-transparent py-24 lg:py-32">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 rounded-full border border-brand/20 bg-surface/50 backdrop-blur-sm px-4 py-2 mb-6">
              <Star className="h-4 w-4 text-brand" fill="currentColor" />
              <span className="text-sm font-medium text-muted">Why Editron</span>
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              <span className="text-foreground">Why Leading Brands </span>
              <span className="luxury-gradient-text">Trust Us</span>
            </h2>
            <p className="text-lg text-muted max-w-2xl mx-auto">
              We combine cutting-edge technology with world-class creative talent
              to deliver exceptional results that drive business growth.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto mb-12">
            {whyUs.map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.text}
                  className="group relative bg-gradient-to-br from-surface/90 via-surface/70 to-surface/90 backdrop-blur-xl rounded-2xl p-6 border border-foreground/10 hover:border-brand/30 transition-all duration-500 shadow-card hover:shadow-card-hover overflow-hidden cursor-default"
                  style={{ animationDelay: `${index * 80}ms` }}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-brand/5 via-transparent to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  <div className="relative z-10 flex items-start gap-4">
                    <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-brand/20 to-accent/20 border border-brand/30 flex-shrink-0 group-hover:scale-110 transition-transform duration-500">
                      <Icon className="h-5 w-5 text-brand" />
                    </div>
                    <p className="text-sm text-muted leading-relaxed pt-1">
                      {item.text}
                    </p>
                  </div>

                  <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-gradient-to-br from-brand/10 to-transparent rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
              );
            })}
          </div>

          {/* CTA */}
          <div className="text-center">
            <Link
              href="/contact"
              className="group relative inline-flex items-center justify-center gap-3 rounded-full bg-gradient-to-r from-brand via-brand-strong to-brand px-10 py-4 text-base font-semibold text-white overflow-hidden shadow-luxury hover:shadow-luxury-lg transition-all duration-500"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-brand-strong to-accent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <Zap className="relative h-5 w-5 group-hover:scale-110 transition-transform duration-300" />
              <span className="relative">Start Your Project Today</span>
              <div className="absolute inset-0 rounded-full bg-white/20 scale-0 group-hover:scale-100 opacity-0 group-hover:opacity-100 blur-xl transition-all duration-500" />
            </Link>
            <p className="text-sm text-muted mt-4">
              Get a personalized consultation with our creative experts
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}

// ── DATA ──
const services = [
  {
    icon: require("lucide-react").Camera,
    title: "Video Editing & Production",
    description: "Transform raw footage into compelling visual stories that captivate your audience. From corporate videos to social media content, we handle everything from editing to color grading, sound design, and motion graphics integration.",
    tags: ["4K/8K Editing", "Color Grading", "Sound Design", "VFX Integration", "Multi-format Export"],
    href: "/services/video-editing"
  },
  {
    icon: require("lucide-react").Palette,
    title: "Motion Graphics & Animation",
    description: "Bring your ideas to life with stunning 2D/3D animations, explainer videos, and motion design that captivates and converts. Perfect for product launches, brand storytelling, and engaging social content.",
    tags: ["2D/3D Animation", "Logo Animation", "Explainer Videos", "Kinetic Typography", "Character Design"],
    href: "/services/motion-graphics"
  },
  {
    icon: require("lucide-react").BarChart3,
    title: "Digital Marketing & Strategy",
    description: "Drive measurable growth with data-driven marketing campaigns, comprehensive social media management, and content strategies meticulously tailored to achieve your specific business objectives and KPIs.",
    tags: ["Social Media Marketing", "Content Strategy", "SEO/SEM", "Analytics & Reporting", "Campaign Management"],
    href: "/services/digital-marketing"
  },
  {
    icon: require("lucide-react").Sparkle,
    title: "Brand & Creative Strategy",
    description: "Build a powerful, cohesive brand identity with our comprehensive branding services. From initial concept and logo design to complete brand guidelines and visual systems that ensure consistency.",
    tags: ["Brand Identity", "Visual Guidelines", "Creative Direction", "Brand Positioning", "Market Research"],
    href: "/services/branding"
  },
  {
    icon: require("lucide-react").Tv,
    title: "Content Production",
    description: "End-to-end content production services including concept development, scriptwriting, filming, and post-production. We create premium content optimized for multiple platforms and formats.",
    tags: ["Scriptwriting", "Video Production", "Photography", "Live Streaming", "Multi-platform Content"],
    href: "/services/content-production"
  },
  {
    icon: require("lucide-react").Users,
    title: "Creative Consultation",
    description: "Strategic creative guidance from industry experts to help you navigate complex brand challenges, develop innovative campaigns, and maximize your creative ROI with proven methodologies.",
    tags: ["Brand Audit", "Strategy Planning", "Creative Workshops", "Team Training", "Growth Consulting"],
    href: "/services/consultation"
  }
];

const whyUs = [
  {
    icon: require("lucide-react").Zap,
    text: "Lightning-fast turnaround times without compromising on quality or attention to detail"
  },
  {
    icon: require("lucide-react").Award,
    text: "Award-winning team of creatives with proven track records across global brands"
  },
  {
    icon: require("lucide-react").Shield,
    text: "Enterprise-grade security with NDA compliance and bank-level data protection"
  },
  {
    icon: require("lucide-react").Users,
    text: "Dedicated account manager ensuring personalized attention to your brand"
  },
  {
    icon: require("lucide-react").TrendingUp,
    text: "Data-driven approach with analytics and performance optimization built-in"
  },
  {
    icon: require("lucide-react").Globe2,
    text: "Deep expertise in India and GCC markets with culturally relevant content creation"
  },
  {
    icon: require("lucide-react").Clock,
    text: "24/7 project tracking and transparent communication throughout every project"
  },
  {
    icon: require("lucide-react").CheckCircle2,
    text: "Unlimited revisions policy ensuring your complete satisfaction with every deliverable"
  },
  {
    icon: require("lucide-react").Sparkle,
    text: "Cutting-edge tools and technology keeping your content ahead of industry trends"
  }
];