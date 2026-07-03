"use client";

const ITEMS = [
  "Gut Health",
  "Skin Health",
  "Kids Nutrition",
  "Men's Health",
  "Sleep & Stress",
  "Energy & Vitality",
  "Science Backed",
  "Indian Formulations",
  "Expert Reviewed",
  "No Hype, Just Facts",
];

export default function Marquee() {
  // Duplicate items for seamless infinite scroll
  const all = [...ITEMS, ...ITEMS];

  return (
    <div className="relative overflow-hidden border-y border-black/20 bg-black py-3.5 sm:py-4">
      <div className="marquee-track flex min-w-max items-center gap-8 sm:gap-12">
        {all.map((item, i) => (
          <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold tracking-[0.12em] uppercase text-white/70" key={i}>
            <span className="h-1 w-1 rounded-full bg-white/40" />
            {item}
          </div>
        ))}
      </div>

      <style jsx>{`
        .marquee-track {
          animation: nirogynMarquee 34s linear infinite;
          will-change: transform;
        }

        @keyframes nirogynMarquee {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .marquee-track {
            animation: none;
          }
        }
      `}</style>
    </div>
  );
}
