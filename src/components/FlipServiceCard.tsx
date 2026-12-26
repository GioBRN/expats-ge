"use client";

type Props = {
  title: string;
  desc: string;
  back: string;
  icon: string;
};

export default function FlipServiceCard({ title, desc, back, icon }: Props) {
  return (
    <div className="flip-card h-56 w-full">
      <div className="flip-card-inner h-full w-full">
        <div className="flip-card-front absolute inset-0 flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <span className="text-3xl">{icon}</span>
          <div>
            <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
            <p className="mt-1 text-sm text-slate-600 line-clamp-2">{desc}</p>
          </div>
        </div>
        <div className="flip-card-back absolute inset-0 flex flex-col justify-center rounded-2xl bg-[#b91c1c] p-6 text-white shadow-sm">
          <p className="text-sm leading-relaxed">{back}</p>
          <a href="#contact" className="mt-4 text-sm font-medium underline underline-offset-2">
            Get started →
          </a>
        </div>
      </div>
    </div>
  );
}
