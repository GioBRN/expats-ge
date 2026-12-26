"use client";

import { motion } from "framer-motion";
import { useRef } from "react";

const services = [
  {
    title: "IT Services",
    desc: "Complete IT setup and support for laptops, PCs, servers, and office infrastructure.",
    icon: "💻",
  },
  {
    title: "Real Estate",
    desc: "Find your perfect home or investment property with expert local guidance.",
    icon: "🏠",
  },
  {
    title: "Accounting",
    desc: "Tax advice, VAT registration, and compliance for freelancers and businesses.",
    icon: "📊",
  },
  {
    title: "Legal Services",
    desc: "Visa assistance, contract drafting, and business registration support.",
    icon: "⚖️",
  },
  {
    title: "Business Brokerage",
    desc: "Start or acquire businesses with market analysis and incorporation services.",
    icon: "🤝",
  },
];

export default function StackingCards() {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <section ref={containerRef} className="relative py-24 md:py-32">
      <div className="mx-auto max-w-3xl px-6">
        <h2 className="mb-16 text-center text-3xl font-semibold tracking-tight md:text-4xl">
          Our Services
        </h2>
        <div className="relative space-y-6 md:space-y-0">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              style={{ top: `${80 + i * 12}px` }}
              className="sticky md:mb-6"
            >
              <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-lg shadow-slate-200/50 md:p-8">
                <div className="flex items-start gap-4">
                  <span className="text-3xl">{s.icon}</span>
                  <div>
                    <h3 className="text-xl font-semibold text-slate-900">{s.title}</h3>
                    <p className="mt-2 text-slate-600 leading-relaxed">{s.desc}</p>
                    <a
                      href="#contact"
                      className="mt-4 inline-flex text-sm font-medium text-[#b91c1c] hover:underline"
                    >
                      Learn more →
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
