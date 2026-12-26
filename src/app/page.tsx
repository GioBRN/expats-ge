"use client";

import MagneticButton from "@/components/MagneticButton";
import ScrollReveal from "@/components/ScrollReveal";
import HolographicCard from "@/components/HolographicCard";
import StackingCards from "@/components/StackingCards";
import PinnedTax from "@/components/PinnedTax";
import FlipServiceCard from "@/components/FlipServiceCard";
import RevealFooter from "@/components/RevealFooter";

const whyUs = [
  {
    title: "Bilingual Support",
    desc: "English and Russian speaking team ready to help you at every step.",
  },
  {
    title: "Transparent Pricing",
    desc: "No hidden fees. Clear packages so you always know what you pay for.",
  },
  {
    title: "Expert Team",
    desc: "Experienced professionals in IT, law, tax and real estate in Georgia.",
  },
  {
    title: "Fast Service",
    desc: "Quick turnaround times so your relocation or business move stays on track.",
  },
];

const testimonials = [
  {
    name: "John Smith",
    country: "USA",
    quote:
      "Expats.ge made my relocation to Georgia seamless. Their IT setup service was incredibly professional.",
  },
  {
    name: "Maria Petrova",
    country: "Russia",
    quote:
      "Excellent legal support for business registration. The team speaks perfect Russian and English.",
  },
  {
    name: "David Wilson",
    country: "UK",
    quote:
      "Found my perfect apartment in Tbilisi within a week. Highly recommend their real estate services.",
  },
];

export default function Home() {
  return (
    <>
      <header className="sticky top-0 z-50 border-b border-slate-200/60 bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <a href="/" className="text-lg font-semibold tracking-tight text-[#b91c1c]">
            expats.ge
          </a>
          <nav className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex">
            <a href="#services" className="hover:text-slate-900">Services</a>
            <a href="#why" className="hover:text-slate-900">Why Us</a>
            <a href="#tax" className="hover:text-slate-900">Tax Benefits</a>
            <a href="#contact" className="hover:text-slate-900">Contact</a>
          </nav>
          <MagneticButton href="#contact" className="!px-4 !py-2 text-xs">
            Book Consultation
          </MagneticButton>
        </div>
      </header>

      <section className="relative overflow-hidden pt-20 pb-28 md:pt-28 md:pb-36">
        <div className="absolute inset-0 bg-gradient-to-br from-red-50/80 via-transparent to-slate-50" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-6 lg:grid-cols-2">
          <div>
            <ScrollReveal as="h1" className="text-4xl font-semibold tracking-tight text-slate-900 md:text-5xl lg:text-6xl">
              Your Gateway to<br />Life in Georgia
            </ScrollReveal>
            <ScrollReveal as="p" delay={0.15} className="mt-6 max-w-md text-lg leading-relaxed text-slate-600">
              Comprehensive services for expatriates — from IT setup to real estate, accounting, and legal support.
            </ScrollReveal>
            <ScrollReveal delay={0.3} className="mt-10">
              <MagneticButton href="#contact">
                Book Free Consultation
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </MagneticButton>
            </ScrollReveal>
          </div>
          <ScrollReveal delay={0.2} className="relative hidden lg:block">
            <div className="aspect-square rounded-3xl bg-gradient-to-br from-slate-100 to-slate-200 shadow-2xl shadow-slate-300/50 flex items-center justify-center">
              <div className="text-center text-slate-400">
                <div className="text-6xl mb-2">🇬🇪</div>
                <div className="text-sm font-medium">Tbilisi & beyond</div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section id="why" className="py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <ScrollReveal as="h2" className="text-center text-3xl font-semibold tracking-tight md:text-4xl">
            Why Choose Us
          </ScrollReveal>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {whyUs.map((item, i) => (
              <HolographicCard key={item.title} delay={i * 0.1}>
                <h3 className="text-lg font-semibold text-slate-900">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.desc}</p>
              </HolographicCard>
            ))}
          </div>
        </div>
      </section>

      <section id="services" className="bg-slate-50/80">
        <StackingCards />
        <div className="mx-auto max-w-6xl px-6 pb-24">
          <ScrollReveal as="h3" className="mb-10 text-center text-2xl font-semibold">
            Quick look — hover to flip
          </ScrollReveal>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <FlipServiceCard icon="💻" title="IT Services" desc="Full setup & support" back="From laptop configuration to office networks and ongoing support for remote teams." />
            <FlipServiceCard icon="🏠" title="Real Estate" desc="Homes & investments" back="Local market knowledge, viewings, and negotiation support for buying or renting." />
            <FlipServiceCard icon="⚖️" title="Legal & Visas" desc="Stay compliant" back="Residence permits, contracts, company formation and ongoing legal advice." />
          </div>
        </div>
      </section>

      <div id="tax">
        <PinnedTax />
      </div>

      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <ScrollReveal as="h2" className="text-center text-3xl font-semibold tracking-tight md:text-4xl">
            What Our Clients Say
          </ScrollReveal>
          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {testimonials.map((t, i) => (
              <HolographicCard key={t.name} delay={i * 0.12} className="!p-8">
                <p className="text-slate-700 leading-relaxed">&ldquo;{t.quote}&rdquo;</p>
                <div className="mt-6 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-200 text-sm font-medium text-slate-600">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <div className="font-medium text-slate-900">{t.name}</div>
                    <div className="text-xs text-slate-500">{t.country}</div>
                  </div>
                </div>
              </HolographicCard>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="border-t border-slate-200 bg-white py-20">
        <div className="mx-auto max-w-2xl px-6 text-center">
          <ScrollReveal as="h2" className="text-3xl font-semibold tracking-tight">
            Ready to start your life in Georgia?
          </ScrollReveal>
          <ScrollReveal as="p" delay={0.1} className="mt-4 text-slate-600">
            Book a free consultation — no commitment, just clear next steps.
          </ScrollReveal>
          <ScrollReveal delay={0.2} className="mt-8">
            <MagneticButton href="mailto:hello@expats.ge">
              Book Free Consultation
            </MagneticButton>
          </ScrollReveal>
        </div>
      </section>

      <RevealFooter />
    </>
  );
}
