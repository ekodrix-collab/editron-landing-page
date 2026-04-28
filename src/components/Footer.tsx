import Image from "next/image";
import Link from "next/link";
import { Globe, PlayCircle, Briefcase } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-brand/10 bg-background/60 px-6 py-12 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
          {/* Brand */}
          <div className="md:col-span-2 space-y-3">
            <Link href="/" className="flex items-center">
              <Image
                src="/logo2.png"
                alt="Editron logo"
                width={160}
                height={70}
                className="h-20 w-auto object-contain"
              />
            </Link>
            <p className="text-sm text-muted max-w-xs leading-relaxed">
              India &amp; GCC&apos;s premier creative platform. Hire expert video editors, motion designers, and marketers to grow your brand.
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
                  <Link href="/services" className="hover:text-foreground transition">{s}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand mb-4">Company</p>
            <ul className="space-y-2 text-sm text-muted">
              {["How It Works", "Portfolio", "Pricing", "Contact"].map((c) => (
                <li key={c}>
                  <Link href={`/${c.toLowerCase().replace(/ /g, "-")}`} className="hover:text-foreground transition">{c}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-brand/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted">
          <p>© 2026 Editron. All rights reserved.</p>
          <div>
            Crafted by
            <Link href="https://www.ekodrix.com" className="font-bold text-brand hover:text-foreground transition ml-1">Ekodrix</Link>
          </div>
          <div className="flex gap-6">
            <Link href="#" className="hover:text-foreground transition">Privacy</Link>
            <Link href="#" className="hover:text-foreground transition">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
