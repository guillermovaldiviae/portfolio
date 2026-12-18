"use client";

import { useEffect } from "react";

// Fades and lifts every element with the "reveal" class the first time it scrolls into view.
// Put it once on the page. Add style={{ "--reveal-delay": "120ms" }} to stagger neighbours.
export function ScrollReveal() {
  useEffect(() => {
    const w = window as Window & { __revealFallback?: number };
    window.clearTimeout(w.__revealFallback);
    if (!document.documentElement.classList.contains("motion")) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const en of entries) {
          if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.12 }
    );
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}
