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

const budgetRanges = ["Under $1,000", "$1,000 - $3,000", "$3,000 - $7,500", "$7,500+"];
const hiringTimelines = ["Immediately", "Within 2 weeks", "Within 1 month", "Flexible"];

export default function HireTalentPage() {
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
              href="/join-creator"
              className="btn-tone rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-white hover:bg-white hover:text-brand"
            >
              Join as Creator
            </Link>
          </div>

          <p className="mt-7 text-xs font-semibold uppercase tracking-[0.15em] text-white/80">For Businesses</p>
          <h1 className="mt-2 font-display text-3xl font-semibold md:text-4xl">Hire Talent</h1>
          <p className="mt-2 text-sm leading-6 text-white/85">
            Share your requirements and we will connect you with the right creators for your goals.
          </p>

          <form className="mt-6 space-y-3" onSubmit={handleSubmit}>
            <div className="grid gap-3 sm:grid-cols-2">
              <label className="space-y-1.5">
                <span className="text-xs font-semibold uppercase tracking-[0.1em] text-white/80">Full Name</span>
                <input
                  name="fullName"
                  required
                  autoComplete="name"
                  className="w-full rounded-xl border border-white/25 bg-white/10 px-3 py-2.5 text-sm text-white outline-none transition placeholder:text-white/65 focus:border-white/60 focus:ring-2 focus:ring-white/25"
                  placeholder="Your name"
                />
              </label>
              <label className="space-y-1.5">
                <span className="text-xs font-semibold uppercase tracking-[0.1em] text-white/80">Work Email</span>
                <input
                  type="email"
                  name="workEmail"
                  required
                  autoComplete="email"
                  className="w-full rounded-xl border border-white/25 bg-white/10 px-3 py-2.5 text-sm text-white outline-none transition placeholder:text-white/65 focus:border-white/60 focus:ring-2 focus:ring-white/25"
                  placeholder="name@company.com"
                />
              </label>
              <label className="space-y-1.5">
                <span className="text-xs font-semibold uppercase tracking-[0.1em] text-white/80">Company</span>
                <input
                  name="company"
                  required
                  className="w-full rounded-xl border border-white/25 bg-white/10 px-3 py-2.5 text-sm text-white outline-none transition placeholder:text-white/65 focus:border-white/60 focus:ring-2 focus:ring-white/25"
                  placeholder="Company name"
                />
              </label>
              <label className="space-y-1.5">
                <span className="text-xs font-semibold uppercase tracking-[0.1em] text-white/80">Service Needed</span>
                <select
                  name="service"
                  required
                  className="w-full rounded-xl border border-white/25 bg-white/10 px-3 py-2.5 text-sm text-white outline-none transition focus:border-white/60 focus:ring-2 focus:ring-white/25"
                  defaultValue=""
                >
                  <option value="" disabled className="text-foreground">
                    Select service
                  </option>
                  {services.map((service) => (
                    <option key={service} value={service} className="text-foreground">
                      {service}
                    </option>
                  ))}
                </select>
              </label>
              <label className="space-y-1.5">
                <span className="text-xs font-semibold uppercase tracking-[0.1em] text-white/80">Budget</span>
                <select
                  name="budget"
                  required
                  className="w-full rounded-xl border border-white/25 bg-white/10 px-3 py-2.5 text-sm text-white outline-none transition focus:border-white/60 focus:ring-2 focus:ring-white/25"
                  defaultValue=""
                >
                  <option value="" disabled className="text-foreground">
                    Select range
                  </option>
                  {budgetRanges.map((range) => (
                    <option key={range} value={range} className="text-foreground">
                      {range}
                    </option>
                  ))}
                </select>
              </label>
              <label className="space-y-1.5">
                <span className="text-xs font-semibold uppercase tracking-[0.1em] text-white/80">Timeline</span>
                <select
                  name="timeline"
                  required
                  className="w-full rounded-xl border border-white/25 bg-white/10 px-3 py-2.5 text-sm text-white outline-none transition focus:border-white/60 focus:ring-2 focus:ring-white/25"
                  defaultValue=""
                >
                  <option value="" disabled className="text-foreground">
                    Choose timeline
                  </option>
                  {hiringTimelines.map((timeline) => (
                    <option key={timeline} value={timeline} className="text-foreground">
                      {timeline}
                    </option>
                  ))}
                </select>
              </label>
            </div>
            <label className="space-y-1.5">
              <span className="text-xs font-semibold uppercase tracking-[0.1em] text-white/80">Project Brief</span>
              <textarea
                name="brief"
                rows={5}
                required
                className="w-full rounded-xl border border-white/25 bg-white/10 px-3 py-2.5 text-sm text-white outline-none transition placeholder:text-white/65 focus:border-white/60 focus:ring-2 focus:ring-white/25"
                placeholder="Share goals, platforms, expected output, and any references."
              />
            </label>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="submit"
                className="btn-tone inline-flex rounded-full border border-white/25 bg-white px-5 py-2.5 text-sm font-semibold text-brand transition hover:bg-white/90"
              >
                Submit Hiring Request
              </button>
              {submitted ? (
                <p className="text-xs font-semibold uppercase tracking-[0.09em] text-white/90">
                  Thanks, we will reach out shortly.
                </p>
              ) : null}
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}
