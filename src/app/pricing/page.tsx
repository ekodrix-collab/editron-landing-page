import { pricingPlans } from "@/lib/data";
import { CheckCircle } from "lucide-react";
import Link from "next/link";

export default function PricingPage() {
  return (
    <main className="mx-auto w-full max-w-7xl space-y-24 px-6 py-16 lg:px-8 lg:py-24 flex-1">
      {/* ── Pricing ── */}
      <section id="pricing" className="space-y-12">
        <div className="text-center space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">Pricing</p>
          <h1 className="text-4xl md:text-5xl font-bold">
            Plans That <span className="gradient-text">Scale With You</span>
          </h1>
          <p className="text-lg text-muted max-w-2xl mx-auto">
            Transparent pricing. No hidden fees. Cancel anytime.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {pricingPlans.map((plan, idx) => (
            <div
              key={plan.name}
              className={`fade-up relative rounded-2xl border p-7 card-lift overflow-hidden group ${
                plan.highlighted
                  ? "border-secondary/40 bg-gradient-to-b from-surface/80 to-surface/40"
                  : "border-brand/15 bg-surface/40"
              }`}
              style={{ animationDelay: `${idx * 100}ms` }}
            >
              {plan.highlighted && (
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-brand via-secondary to-highlight" />
              )}
              <div className="absolute inset-0 bg-gradient-to-br from-brand/5 via-transparent to-secondary/5 opacity-0 group-hover:opacity-100 transition duration-300" />
              <div className="relative space-y-5">
                {plan.highlighted && (
                  <span className="inline-block rounded-full bg-gradient-to-r from-brand to-secondary px-3 py-1 text-xs font-bold text-white">
                    Most Popular
                  </span>
                )}
                <div>
                  <h3 className="text-xl font-bold text-foreground">{plan.name}</h3>
                  <p className="text-sm text-muted mt-1">{plan.description}</p>
                </div>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold gradient-text">{plan.price}</span>
                  <span className="text-sm text-muted">{plan.period}</span>
                </div>
                <ul className="space-y-2.5">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5 text-sm text-muted">
                      <CheckCircle className="h-4 w-4 text-secondary flex-shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/contact"
                  className={`block text-center rounded-full px-6 py-3 text-sm font-semibold transition duration-300 ${
                    plan.highlighted
                      ? "bg-gradient-to-r from-brand via-secondary to-highlight text-white hover:shadow-lg hover:shadow-brand/40 glow-pulse"
                      : "border-2 border-secondary/30 text-foreground hover:bg-brand/10 hover:border-secondary/50"
                  }`}
                >
                  {plan.price === "Custom" ? "Contact Us" : "Get Started"}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
