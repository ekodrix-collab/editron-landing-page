import { Mail, Phone, Zap } from "lucide-react";

export default function ContactPage() {
  return (
    <main className="mx-auto w-full max-w-7xl px-6 py-16 lg:px-8 lg:py-24 flex-1">
      {/* ── CTA / Contact ── */}
      <section
        id="contact"
        className="relative overflow-hidden rounded-3xl border border-brand/20 bg-gradient-to-br from-surface/60 to-background p-10 md:p-16 text-center space-y-6"
      >
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute top-0 left-1/4 w-80 h-80 bg-brand/20 rounded-full blur-3xl opacity-50" />
          <div className="absolute top-1/3 right-1/4 w-64 h-64 bg-secondary/15 rounded-full blur-3xl opacity-40" />
          <div className="absolute bottom-0 right-1/3 w-72 h-72 bg-highlight/12 rounded-full blur-3xl opacity-35" />
        </div>

        <div className="inline-flex items-center gap-2 rounded-full border border-secondary/30 bg-surface/50 px-4 py-2">
          <Zap className="h-4 w-4 text-secondary" />
          <span className="text-sm font-medium text-muted">Ready to get started?</span>
        </div>

        <h1 className="text-4xl md:text-6xl font-bold leading-tight">
          Let&apos;s Build Something <span className="gradient-text">Amazing Together</span>
        </h1>
        <p className="text-xl text-muted max-w-2xl mx-auto">
          Get a free consultation and custom quote for your project — no strings attached.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-2">
          <a
            href="mailto:hello@editron.io"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand via-secondary to-highlight px-8 py-3.5 text-sm font-semibold text-white hover:shadow-2xl hover:shadow-brand/40 transition duration-300 glow-pulse btn-tone"
          >
            <Mail className="h-4 w-4" />
            hello@editron.io
          </a>
          <a
            href="tel:+971000000000"
            className="inline-flex items-center gap-2 rounded-full border-2 border-secondary/40 px-8 py-3.5 text-sm font-semibold text-foreground hover:bg-brand/10 hover:border-secondary/60 transition duration-300 btn-tone"
          >
            <Phone className="h-4 w-4" />
            Book a Call
          </a>
        </div>
      </section>
    </main>
  );
}
