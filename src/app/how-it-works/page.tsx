import { howItWorksSteps } from "@/lib/data";
import Link from "next/link";

export default function HowItWorksPage() {
  return (
    <main className="mx-auto w-full max-w-7xl space-y-24 px-6 py-16 lg:px-8 lg:py-24 flex-1">
      <section id="how-it-works" className="space-y-12">
        <div className="text-center space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">The Process</p>
          <h1 className="text-4xl md:text-5xl font-bold">
            From Brief to <span className="gradient-text">Brilliance</span>
          </h1>
          <p className="text-lg text-muted max-w-2xl mx-auto">
            Four simple steps to get world-class creative work delivered to your inbox.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {howItWorksSteps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div
                key={step.step}
                className="fade-up relative rounded-2xl border border-brand/15 bg-surface/40 p-6 card-lift overflow-hidden group text-center"
                style={{ animationDelay: `${idx * 100}ms` }}
              >
                <div className="absolute inset-0 bg-gradient-to-b from-brand/5 via-transparent to-secondary/5 opacity-0 group-hover:opacity-100 transition duration-300" />
                <div className="relative space-y-4">
                  <p className="text-4xl font-bold gradient-text">{step.step}</p>
                  <div className="w-12 h-12 mx-auto rounded-xl bg-gradient-to-br from-brand to-secondary flex items-center justify-center">
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-foreground">{step.title}</h3>
                  <p className="text-sm text-muted leading-relaxed">{step.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="text-center">
         <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full border-2 border-secondary/40 px-8 py-3.5 text-sm font-semibold text-foreground hover:bg-brand/10 hover:border-secondary/60 transition duration-300 btn-tone"
          >
            Ready to Start? Contact Us
          </Link>
      </section>
    </main>
  );
}
