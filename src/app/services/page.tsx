import { services, whyUs } from "@/lib/data";
import { CheckCircle } from "lucide-react";
import Link from "next/link";

export default function ServicesPage() {
  return (
    <main className="mx-auto w-full max-w-7xl space-y-24 px-6 py-16 lg:px-8 lg:py-24 flex-1">
      {/* ── Services ── */}
      <section id="services" className="space-y-12">
        <div className="text-center space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">What We Do</p>
          <h1 className="text-4xl md:text-5xl font-bold">
            Services That <span className="gradient-text">Drive Results</span>
          </h1>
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
                <div className="absolute inset-0 bg-gradient-to-br from-brand/8 via-secondary/5 to-highlight/5 opacity-0 group-hover:opacity-100 transition duration-300" />
                <div className="relative space-y-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-brand via-secondary to-highlight flex items-center justify-center">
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
      <section className="mt-24 max-w-3xl mx-auto text-center space-y-8">
        <h2 className="text-3xl font-bold">Why Brands Trust Us</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
          {whyUs.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.text} className="flex items-start gap-3 text-sm text-muted rounded-xl border border-brand/10 bg-surface/30 p-4 hover:border-secondary/30 transition duration-300">
                <Icon className="h-5 w-5 text-secondary flex-shrink-0 mt-0.5" />
                <span>{item.text}</span>
              </div>
            );
          })}
        </div>
        <div className="pt-8">
           <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand via-secondary to-highlight px-8 py-3 text-sm font-semibold text-white hover:shadow-lg hover:shadow-brand/40 transition duration-300 btn-tone"
            >
              Start Your Project
            </Link>
        </div>
      </section>
    </main>
  );
}
