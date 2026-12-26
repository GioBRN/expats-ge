"use client";

import { useRef } from "react";

type Props = {
  children: React.ReactNode;
  className?: string;
  href?: string;
};

export default function MagneticButton({ children, className = "", href }: Props) {
  const ref = useRef<HTMLAnchorElement | HTMLButtonElement>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    el.style.transform = `translate(${x * 0.25}px, ${y * 0.25}px)`;
  };

  const handleMouseLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.transform = "translate(0px, 0px)";
  };

  const shared = {
    ref: ref as any,
    onMouseMove: handleMouseMove,
    onMouseLeave: handleMouseLeave,
    className: `magnetic-btn inline-flex items-center gap-2 rounded-full bg-[#b91c1c] px-6 py-3 text-sm font-medium text-white shadow-lg shadow-red-900/20 hover:bg-red-800 ${className}`,
  };

  if (href) {
    return (
      <a href={href} {...shared}>
        {children}
      </a>
    );
  }

  return <button type="button" {...shared}>{children}</button>;
}
