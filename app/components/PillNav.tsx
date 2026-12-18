"use client";

import { useEffect, useState } from "react";

const LINKS = [["projects", "Work"], ["about", "About"], ["connect", "Connect"]];

// The nav in the header. Links jump down the page, and the section you're in stays highlighted.
export default function PillNav() {
  const [cur, setCur] = useState("projects");
  useEffect(() => {
    let queued = false;
    const measure = () => {
      queued = false;
      const end = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;
      let c = LINKS[0][0];
      for (const [id] of LINKS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.45) c = id;
      }
      setCur(end ? "connect" : c);
    };
    const onScroll = () => { if (!queued) { queued = true; requestAnimationFrame(measure); } };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); };
  }, []);
  return (
    <nav className="pill-nav" aria-label="Sections">
      {LINKS.map(([id, label]) => <a key={id} href={`#${id}`} aria-current={cur === id ? "true" : undefined}>{label}</a>)}
    </nav>
  );
}
