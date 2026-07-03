"use client";

import { useEffect, useRef } from "react";

export default function ScrollProgress() {
  const barRef = useRef<HTMLDivElement>(null);
  const backRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const nav = document.getElementById("mainNav");

    const onScroll = () => {
      const s = window.scrollY;
      const h = document.body.scrollHeight - window.innerHeight;

      if (barRef.current) {
        barRef.current.style.width = ((s / h) * 100).toFixed(2) + "%";
      }
      if (nav) {
        nav.classList.toggle("scrolled", s > 80);
      }
      if (backRef.current) {
        backRef.current.classList.toggle("visible", s > 400);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Scroll progress bar */}
      <div className="fixed top-0 left-0 right-0 h-[3px] z-[9999] bg-black/10">
        <div
          ref={barRef}
          className="h-full bg-gradient-to-r from-[#4a8c51] to-[#7ec85a] w-0 transition-none"
        />
      </div>
      {/* Back to top button */}
      <button
        ref={backRef}
        aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="fixed bottom-6 left-6 z-[9998] w-10 h-10 rounded-full bg-[#1a3c1e] text-white text-sm font-bold shadow-lg opacity-0 translate-y-4 transition-all duration-300 [&.visible]:opacity-100 [&.visible]:translate-y-0 flex items-center justify-center"
      >
        ↑
      </button>
    </>
  );
}
