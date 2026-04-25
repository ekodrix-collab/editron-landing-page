import { work, testimonials } from "@/lib/data";
import { Film, Star } from "lucide-react";
import Link from "next/link";

export default function PortfolioPage() {
  return (
    <main className="mx-auto w-full max-w-7xl space-y-24 px-6 py-16 lg:px-8 lg:py-24 flex-1">
      {/* ── Portfolio / Work ── */}
      <section id="work" className="space-y-12">
        <div className="text-center space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">Our Portfolio</p>
          <h1 className="text-4xl md:text-5xl font-bold">
            Featured <span className="gradient-text">Work</span>
          </h1>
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
              <div className="h-52 bg-gradient-to-br from-brand/20 via-secondary/15 to-highlight/10 flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition duration-700" />
                <Film className="h-14 w-14 text-brand/30 group-hover:text-secondary/60 transition duration-300" />
              </div>
              <div className="p-6 space-y-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-secondary">{project.category}</p>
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
          <h2 className="text-3xl md:text-4xl font-bold">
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
                  <Star key={i} className="h-4 w-4 fill-accent-soft text-accent-soft" />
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
      
      <section className="text-center">
         <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand via-secondary to-highlight px-8 py-3 text-sm font-semibold text-white hover:shadow-lg hover:shadow-brand/40 transition duration-300 btn-tone"
          >
            Start Your Project
          </Link>
      </section>
    </main>
  );
}
