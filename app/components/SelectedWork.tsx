"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { projects } from "../projects";
import { SIGNAGE_CARD, exhibit, screens } from "../screens";
import Lightbox from "./Lightbox";
import WorkPreview from "./WorkPreview";

// The projects in a grid, newest first: a moving preview with its name and year underneath. Titles, years and order come from app/projects.ts;
// what each preview plays is set in WorkPreview.tsx.
export default function SelectedWork() {
  const [paused, setPaused] = useState(false);
  const [open, setOpen] = useState<number | null>(null);
  const card = useRef<HTMLButtonElement>(null);
  const close = useCallback(() => { setOpen(null); card.current?.focus({ preventScroll: true }); }, []);

  // Old links like /#give-2025 (from when case studies opened as popups) go to the page instead.
  useEffect(() => {
    const slug = window.location.hash.slice(1);
    if (projects.some((p) => p.slug === slug)) window.location.replace(`/work/${slug}`);
  }, []);

  return (
    <section id="projects" className="home-wrap lp-stack" aria-label="Work">
      <div className="lp-stack-tools">
        <button type="button" onClick={() => setPaused((v) => !v)}>{paused ? "Play previews" : "Pause previews"}</button>
      </div>
      {projects.map((p) => (
        <article key={p.slug} className={"pv" + (paused ? " is-paused" : "")}>
          {/* Same destination as the title, so keyboards and screen readers only meet it once */}
          <Link href={`/work/${p.slug}`} tabIndex={-1} aria-hidden="true" className="pv-link">
            <WorkPreview slug={p.slug} poster={p.image?.src} paused={paused} />
          </Link>
          <div className="pv-cap">
            <h2><Link href={`/work/${p.slug}`}>{p.title}</Link></h2>
            <p>{p.year}</p>
          </div>
        </article>
      ))}
      {/* Print & digital signage (app/screens.ts): opens the images instead of a case study */}
      <article className={"pv" + (paused ? " is-paused" : "")}>
        <button type="button" tabIndex={-1} aria-hidden="true" className="pv-link" onClick={() => setOpen(0)}>
          <WorkPreview slug="cpc-40-screens" poster={screens[0].src} paused={paused} />
        </button>
        <div className="pv-cap">
          <h2><button ref={card} type="button" onClick={() => setOpen(0)}>{SIGNAGE_CARD.title}</button></h2>
          <p>{SIGNAGE_CARD.year}</p>
        </div>
      </article>
      {open !== null && <Lightbox photos={exhibit} index={open} onIndex={setOpen} onClose={close} />}
    </section>
  );
}
