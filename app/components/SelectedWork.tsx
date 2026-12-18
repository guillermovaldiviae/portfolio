"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { projects } from "../projects";
import WorkPreview from "./WorkPreview";

// The projects in a grid, newest first: a moving preview with its name and year underneath. Titles, years and order come from app/projects.ts;
// what each preview plays is set in WorkPreview.tsx.
export default function SelectedWork() {
  const [paused, setPaused] = useState(false);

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
    </section>
  );
}
