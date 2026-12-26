"use client";

import { motion } from "framer-motion";

export default function RevealFooter() {
  return (
    <footer className="relative overflow-hidden bg-slate-950 text-slate-300">
      <motion.div
        initial={{ y: 80, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto max-w-6xl px-6 py-16 md:py-20"
      >
        <div className="grid gap-12 md:grid-cols-3">
          <div>
            <div className="text-xl font-semibold text-white">expats.ge</div>
            <p className="mt-3 text-sm leading-relaxed text-slate-400">
              Your gateway to life in Georgia. Practical support for relocation, business, and daily life.
            </p>
          </div>
          <div>
            <div className="text-sm font-medium text-white">Services</div>
            <ul className="mt-4 space-y-2 text-sm">
              <li>IT Services</li>
              <li>Real Estate</li>
              <li>Accounting</li>
              <li>Legal & Visas</li>
              <li>Business Brokerage</li>
            </ul>
          </div>
          <div>
            <div className="text-sm font-medium text-white">Contact</div>
            <ul className="mt-4 space-y-2 text-sm">
              <li>Tbilisi, Georgia</li>
              <li>
                <a href="mailto:hello@expats.ge" className="hover:text-white">
                  hello@expats.ge
                </a>
              </li>
              <li>Book a free consultation</li>
            </ul>
          </div>
        </div>
        <div className="mt-12 border-t border-slate-800 pt-8 text-center text-xs text-slate-500">
          © {new Date().getFullYear()} expats.ge — All rights reserved.
        </div>
      </motion.div>
    </footer>
  );
}
