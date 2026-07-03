"use client";

import { useEffect, useRef } from "react";

export default function Hero() {
  const particlesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = particlesRef.current;
    if (!container) return;

    for (let i = 0; i < 18; i++) {
      const p = document.createElement("div");
      const size = Math.random() * 8 + 4;
      p.style.position = "absolute";
      p.style.width = `${size}px`;
      p.style.height = `${size}px`;
      p.style.left = `${Math.random() * 100}%`;
      p.style.top = `${Math.random() * 100}%`;
      p.style.opacity = `${Math.random() * 0.45 + 0.15}`;
      p.style.background = Math.random() > 0.5 ? "#4a8c51" : "#e8c84a";
      p.style.borderRadius = "999px";
      p.style.filter = "blur(0.2px)";
      p.style.animation = `heroParticleFloat ${Math.random() * 15 + 10}s ease-in-out infinite`;
      p.style.animationDelay = `${Math.random() * -20}s`;
      container.appendChild(p);
    }

    return () => {
      if (container) container.innerHTML = "";
    };
  }, []);

  return (
    <>
      <style jsx>{`
        @keyframes heroParticleFloat {
          0% {
            transform: translateY(0) translateX(0) scale(1);
            opacity: 0;
          }
          10% {
            opacity: inherit;
          }
          50% {
            transform: translateY(-80px) translateX(30px) scale(0.8);
          }
          90% {
            opacity: inherit;
          }
          100% {
            transform: translateY(-120px) translateX(-30px) scale(0.5);
            opacity: 0;
          }
        }
      `}</style>

      <section
        id="home"
        className="relative w-full min-h-screen pt-20 bg-[#0f2616] overflow-hidden flex flex-col justify-end"
      >
        {/* Video Background */}
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover z-[1]"
        >
          <source src="/images/brands/hero-bg.mp4" type="video/mp4" />
        </video>

        {/* Dark Overlay 1 */}
        <div
          className="absolute inset-0 z-[2] pointer-events-none"
          style={{
            background:
              "linear-gradient(110deg, rgba(10, 28, 16, 0.82) 0%, rgba(10, 28, 16, 0.68) 38%, rgba(10, 28, 16, 0.38) 64%, rgba(10, 28, 16, 0.28) 100%)",
          }}
        />

        {/* Dark Overlay 2 */}
        <div
          className="absolute inset-0 z-[2] pointer-events-none"
          style={{
            background:
              "radial-gradient(circle at 18% 30%, rgba(126, 200, 90, 0.16) 0%, transparent 45%)",
          }}
        />

        {/* Particles Container */}
        <div
          ref={particlesRef}
          className="absolute inset-0 overflow-hidden z-[3] pointer-events-none"
        />

        {/* Content */}
        <div className="relative z-10 w-full px-8">
          <div className="max-w-3xl">
            {/* Badge */}
            <div className="inline-flex items-center gap-3 rounded-full border border-white/35 bg-white/12 px-3 py-1.5 text-xs font-bold tracking-widest text-white/90 uppercase backdrop-blur-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-lime-400" />
              SCIENCE · NUTRITION · WELLNESS
            </div>

            {/* Heading */}
            <h1 className="mt-5 sm:mt-6 text-white font-black leading-[0.92] tracking-tight">
              <span className="block text-4xl sm:text-5xl lg:text-[5.5rem]">
                Better Health
              </span>
              <span className="block text-4xl sm:text-5xl lg:text-[5.5rem] text-[#d7efc2] mt-1 sm:mt-2">
                Backed by Science.
              </span>
            </h1>

            {/* Description */}
            <p className="mt-5 sm:mt-6 text-base sm:text-lg text-white/82 max-w-xl leading-relaxed">
              Evidence-based information to help you understand your body, make
              better choices and live your healthiest life.
            </p>

            {/* Pills */}
            <div className="mt-7 sm:mt-8 pb-12 sm:pb-16 flex flex-wrap gap-2.5">
              {[
                "Evidence-backed",
                "India-first wellness",
                "No hype, just clarity",
              ].map((text) => (
                <span
                  key={text}
                  className="rounded-full border border-white/30 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white/95 backdrop-blur-sm"
                >
                  {text}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
