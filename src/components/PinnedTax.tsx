"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function PinnedTax() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.4, 1, 1, 0.4]);
  const scale = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.95, 1, 1, 0.95]);

  return (
    <section ref={ref} className="relative py-24 md:py-32 bg-slate-900 text-white overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-red-900/20 via-transparent to-transparent" />
      <motion.div style={{ opacity, scale }} className="relative mx-auto max-w-5xl px-6">
        <h2 className="text-center text-3xl font-semibold tracking-tight md:text-4xl">
          Georgia Tax Benefits
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-center text-slate-300">
          One of the most attractive tax regimes for freelancers and IT companies in Europe.
        </p>
        <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-3">
          {[
            { rate: "0%", label: "Virtual Zone", sub: "Corporate tax for IT" },
            { rate: "0%", label: "Micro Business", sub: "Status tax rate" },
            { rate: "1%", label: "Small Business", sub: "Status tax rate" },
          ].map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              className="text-center"
            >
              <div className="text-5xl font-bold tracking-tight text-white md:text-6xl">
                {item.rate}
              </div>
              <div className="mt-3 text-lg font-medium">{item.label}</div>
              <div className="mt-1 text-sm text-slate-400">{item.sub}</div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
