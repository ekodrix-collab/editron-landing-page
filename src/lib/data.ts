import {
  Film,
  Clapperboard,
  Palette,
  Megaphone,
  Search,
  Handshake,
  FileCheck,
  TrendingUp,
  Clock,
  Users,
  Shield,
  Zap,
  MapPin,
  Award,
} from "lucide-react";

export const services = [
  {
    icon: Clapperboard,
    title: "Video Editing",
    description:
      "Cinematic edits for YouTube, brand films, reels, and social content. Retention-focused cuts that keep viewers hooked.",
    tags: ["YouTube", "Reels", "Brand Films", "Podcasts"],
  },
  {
    icon: Film,
    title: "Motion Graphics",
    description:
      "Stunning 2D/3D animations, title sequences, lower thirds, and visual effects that elevate your brand identity.",
    tags: ["2D Animation", "VFX", "Intros", "Explainers"],
  },
  {
    icon: Palette,
    title: "Branding & Design",
    description:
      "Complete brand identities — logos, colour palettes, typography, and brand guidelines built to make you unforgettable.",
    tags: ["Logo Design", "Brand Kit", "Typography", "Guidelines"],
  },
  {
    icon: Megaphone,
    title: "Digital Marketing",
    description:
      "Data-driven campaigns across social media, paid ads, and content strategy that convert audiences into loyal customers.",
    tags: ["Social Media", "Paid Ads", "SEO", "Strategy"],
  },
];

export const howItWorksSteps = [
  {
    icon: Search,
    step: "01",
    title: "Tell Us What You Need",
    description: "Share your project brief — video editing, branding, marketing, or all of the above. We listen first.",
  },
  {
    icon: Handshake,
    step: "02",
    title: "Get Matched with Experts",
    description: "We assign the right creative team from our India & GCC talent pool, tailored to your industry.",
  },
  {
    icon: FileCheck,
    step: "03",
    title: "Review & Approve",
    description: "Preview drafts, request unlimited revisions, and approve final deliverables — all in one dashboard.",
  },
  {
    icon: TrendingUp,
    step: "04",
    title: "Launch & Grow",
    description: "Go live with polished content that converts. We stay on to help you scale with ongoing support.",
  },
];

export const stats = [
  { value: "500+", label: "Projects Delivered" },
  { value: "150+", label: "Happy Clients" },
  { value: "8+", label: "Years of Excellence" },
  { value: "2", label: "Countries (India & GCC)" },
];

export const pricingPlans = [
  {
    name: "Starter",
    price: "$499",
    period: "/project",
    description: "Perfect for small businesses and one-off projects.",
    features: ["Single video edit (up to 10 min)", "2 revision rounds", "48-hour delivery", "Source file included", "Basic colour grading"],
    highlighted: false,
  },
  {
    name: "Growth",
    price: "$1,499",
    period: "/month",
    description: "For brands scaling content across platforms.",
    features: ["Up to 8 video edits/month", "Unlimited revisions", "Motion graphics included", "Dedicated editor", "Social media sizing", "Priority support"],
    highlighted: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    description: "Full-service creative partnership for large teams.",
    features: ["Unlimited projects", "Full creative team", "Branding + marketing", "Strategy sessions", "24/7 Slack support", "Custom SLA"],
    highlighted: false,
  },
];

export const whyUs = [
  { icon: Clock, text: "Fast 48–72 hour turnaround on most projects" },
  { icon: Users, text: "Dedicated project manager for every client" },
  { icon: Shield, text: "Unlimited revisions until you're 100% satisfied" },
  { icon: Zap, text: "Transparent pricing with no hidden costs" },
  { icon: MapPin, text: "GCC & India market expertise" },
  { icon: Award, text: "Award-winning creative team" },
];

export const work = [
  {
    category: "Video Editing",
    title: "Corporate Brand Film",
    desc: "A cinematic brand story for a Dubai-based fintech startup — produced, edited, and delivered in 5 days.",
  },
  {
    category: "Motion Graphics",
    title: "Product Launch Animation",
    desc: "High-impact animated launch video with custom 2D motion graphics for a consumer electronics brand.",
  },
  {
    category: "Branding",
    title: "Full Brand Identity",
    desc: "Logo, colour system, typography, and brand guidelines for a GCC lifestyle brand entering the market.",
  },
  {
    category: "Digital Marketing",
    title: "Social Media Campaign",
    desc: "6-month content strategy and execution that grew a client's Instagram from 4k to 85k followers.",
  },
];

export const testimonials = [
  {
    quote: "Editron completely transformed our YouTube channel. The editing quality is on another level — our watch time doubled within 2 months.",
    name: "Khalid Al-Mansouri",
    role: "CEO, TechVision UAE",
  },
  {
    quote: "They designed our entire brand from scratch. The results were stunning and delivered faster than any agency I've worked with.",
    name: "Priya Nair",
    role: "Founder, Bloom Collective",
  },
  {
    quote: "Our Instagram went from 0 to 50k in 4 months thanks to Editron's content strategy. Absolute game changers.",
    name: "Mohammed Al-Rashid",
    role: "Director, Gulf Retail Group",
  },
];

export const tickerItems = [
  "Video Editing",
  "Motion Graphics",
  "Brand Identity",
  "Social Media",
  "YouTube Growth",
  "Paid Advertising",
  "Reel Editing",
  "Content Strategy",
  "Logo Design",
  "Visual Effects",
  "Hire Editors",
  "GCC & India",
];
