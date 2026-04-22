"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";

const services = [
  "YouTube Video Editing",
  "Instagram Reels & TikTok Editing",
  "Podcast Production & Audiobook Narration",
  "Content Writing & Blog Writing",
  "Script Writing",
  "Logo Design & Brand Identity",
  "Digital Marketing & Social Media Ads",
  "Promotional & Ad Videos",
];

const experienceLevels = ["0-1 years", "2-4 years", "5-7 years", "8+ years"];
const creatorAvailability = ["Full-time", "Part-time", "Weekends", "Project-based"];

export default function JoinCreatorPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    event.currentTarget.reset();
    setSubmitted(true);
    window.setTimeout(() => setSubmitted(false), 3500);
  };

  return (
    <div className="min-h-screen text-foreground">
      <main className="mx-auto w-full max-w-3xl px-6 py-10 lg:py-14">
        <div className="fade-up rounded-3xl border border-white/20 bg-linear-to-b from-brand to-brand-strong p-6 text-white shadow-[0_16px_36px_rgba(8,17,82,0.3)] md:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link href="/" className="inline-flex items-center gap-2">
              <Image
                src="/logo2.png"
                alt="editron logo"
                width={32}
                height={32}
                className="h-8 w-8 rounded-md border border-white/25 object-cover"
              />
              <span className="font-display text-xl font-semibold text-white">editron</span>
            </Link>
            <Link
              href="/hire-talent"
              className="btn-tone rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-white hover:bg-white hover:text-brand"
            >
              Hire Talent
            </Link>
          </div>

          <p className="mt-7 text-xs font-semibold uppercase tracking-[0.15em] text-white/80">For Freelancers</p>
          <h1 className="mt-2 font-display text-3xl font-semibold md:text-4xl">Join as Creator</h1>
          <p className="mt-2 text-sm leading-6 text-white/85">
            Share your skills and portfolio, and we will match you with high-fit client briefs.
          </p>

          <form className="mt-6 space-y-3" onSubmit={handleSubmit}>
            <div className="grid gap-3 sm:grid-cols-2">
              <label className="space-y-1.5">
                <span className="text-xs font-semibold uppercase tracking-[0.1em] text-white/80">Full Name</span>
                <input
                  name="creatorName"
                  required
                  autoComplete="name"
                  className="w-full rounded-xl border border-white/25 bg-white/10 px-3 py-2.5 text-sm text-white outline-none transition placeholder:text-white/65 focus:border-white/60 focus:ring-2 focus:ring-white/25"
                  placeholder="Your name"
                />
              </label>
              <label className="space-y-1.5">
                <span className="text-xs font-semibold uppercase tracking-[0.1em] text-white/80">Email</span>
                <input
                  type="email"
                  name="creatorEmail"
                  required
                  autoComplete="email"
                  className="w-full rounded-xl border border-white/25 bg-white/10 px-3 py-2.5 text-sm text-white outline-none transition placeholder:text-white/65 focus:border-white/60 focus:ring-2 focus:ring-white/25"
                  placeholder="name@email.com"
                />
              </label>
              <label className="space-y-1.5">
                <span className="text-xs font-semibold uppercase tracking-[0.1em] text-white/80">Primary Skill</span>
                <select
                  name="specialization"
                  required
                  className="w-full rounded-xl border border-white/25 bg-white/10 px-3 py-2.5 text-sm text-white outline-none transition focus:border-white/60 focus:ring-2 focus:ring-white/25"
                  defaultValue=""
                >
                  <option value="" disabled className="text-foreground">
                    Choose skill
                  </option>
                  {services.map((service) => (
                    <option key={service} value={service} className="text-foreground">
                      {service}
                    </option>
                  ))}
                </select>
              </label>
              <label className="space-y-1.5">
                <span className="text-xs font-semibold uppercase tracking-[0.1em] text-white/80">Experience</span>
                <select
                  name="experience"
                  required
                  className="w-full rounded-xl border border-white/25 bg-white/10 px-3 py-2.5 text-sm text-white outline-none transition focus:border-white/60 focus:ring-2 focus:ring-white/25"
                  defaultValue=""
                >
                  <option value="" disabled className="text-foreground">
                    Select level
                  </option>
                  {experienceLevels.map((level) => (
                    <option key={level} value={level} className="text-foreground">
                      {level}
                    </option>
                  ))}
                </select>
              </label>
              <label className="space-y-1.5">
                <span className="text-xs font-semibold uppercase tracking-[0.1em] text-white/80">
                  Portfolio Link
                </span>
                <input
                  type="url"
                  name="portfolio"
                  required
                  className="w-full rounded-xl border border-white/25 bg-white/10 px-3 py-2.5 text-sm text-white outline-none transition placeholder:text-white/65 focus:border-white/60 focus:ring-2 focus:ring-white/25"
                  placeholder="https://portfolio.site"
                />
              </label>
              <label className="space-y-1.5">
                <span className="text-xs font-semibold uppercase tracking-[0.1em] text-white/80">Availability</span>
                <select
                  name="availability"
                  required
                  className="w-full rounded-xl border border-white/25 bg-white/10 px-3 py-2.5 text-sm text-white outline-none transition focus:border-white/60 focus:ring-2 focus:ring-white/25"
                  defaultValue=""
                >
                  <option value="" disabled className="text-foreground">
                    Select availability
                  </option>
                  {creatorAvailability.map((slot) => (
                    <option key={slot} value={slot} className="text-foreground">
                      {slot}
                    </option>
                  ))}
                </select>
              </label>
            </div>
            <label className="space-y-1.5">
              <span className="text-xs font-semibold uppercase tracking-[0.1em] text-white/80">Intro / Niche</span>
              <textarea
                name="intro"
                rows={5}
                required
                className="w-full rounded-xl border border-white/25 bg-white/10 px-3 py-2.5 text-sm text-white outline-none transition placeholder:text-white/65 focus:border-white/60 focus:ring-2 focus:ring-white/25"
                placeholder="Describe your strengths, niche, and preferred projects."
              />
            </label>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="submit"
                className="btn-tone inline-flex rounded-full border border-white/25 bg-white px-5 py-2.5 text-sm font-semibold text-brand transition hover:bg-white/90"
              >
                Submit Creator Profile
              </button>
              {submitted ? (
                <p className="text-xs font-semibold uppercase tracking-[0.09em] text-white/90">
                  Profile received, we will review and contact you.
                </p>
              ) : null}
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}
