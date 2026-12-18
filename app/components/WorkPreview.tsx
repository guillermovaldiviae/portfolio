"use client";
/* eslint-disable @next/next/no-img-element */

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { reduced } from "./exhibits/kit";
import { SCENES as CPC27 } from "./demos/CpcReel";
import { SCENES as CPC26 } from "./demos/Cpc26Reel";
import { SCENES as GOLF } from "./demos/GolfReel";
import type { ReelScene } from "./demos/CpcReel";
import { Cpc40Banner } from "./demos/Cpc26Parts";
import { GiveHero, PainPalHero } from "./demos/Heroes2027";

// The moving previews on the landing page: the best few scenes of each case study's walk-through,
// playing on their own. To change what a project shows, edit its `scenes` below.

type Scene = { Body: () => ReactNode; ms: number };
type Preview = { theme?: string; scenes: Scene[] };

const pick = (all: ReelScene[], ids: string[], ms: number): Scene[] =>
  ids.map((id) => ({ Body: all.find((s) => s.id === id)!.Body, ms }));

const GT = "/work/giving-tuesday";
const GD = "/work/graphic-design";
const inCover = (node: ReactNode) => <div className="ex full"><div className="cover">{node}</div></div>;

const GivePage = () => (
  <div className="pv-page"><div>
    {["final-donation-form", "final-story-connor", "final-closing-ask"].map((f) => <img key={f} src={`${GT}/${f}.jpg`} alt="" />)}
  </div></div>
);
const Mailer = () => (
  <div className="pv-mailer">
    <img src={`${GT}/print/suzy.jpg`} alt="" style={{ "--d": 1, "--r": "80deg" } as CSSProperties} />
    <img src={`${GT}/print/connor.jpg`} alt="" style={{ "--d": 0 } as CSSProperties} />
    <img src={`${GT}/print/leon.jpg`} alt="" style={{ "--d": 2, "--r": "-80deg" } as CSSProperties} />
  </div>
);
const Sun = () => <div className="pv-sun"><img src={`${GD}/sun/drawing-hd.png`} alt="" /><img src={`${GD}/sun/colored.png`} alt="" /></div>;
const Full = (src: string) => function FullImage() { return <div className="pv-full"><img src={src} alt="" /></div>; };
const Prints = () => (
  <div className="pv-prints">
    {["poster-2026", "booth-map"].map((f, i) => <img key={f} className="cr-up" style={{ "--d": i * 3 } as CSSProperties} src={`${GD}/${f}.jpg`} alt="" />)}
  </div>
);

const PREVIEWS: Record<string, Preview> = {
  "central-park-challenge": { scenes: pick(CPC27, ["hero", "nav", "event"], 5600) },
  "central-park-challenge-40th": { theme: "c26", scenes: [{ Body: Cpc40Banner, ms: 4200 }, ...pick(CPC26, ["intro", "forty"], 4200)] },
  "kevin-carey-legacy-golf-outing": { theme: "gr", scenes: pick(GOLF, ["hero", "nav", "sponsors"], 5600) },
  "give-2025": { scenes: [{ Body: () => inCover(<GiveHero />), ms: 5200 }, { Body: GivePage, ms: 6600 }, { Body: Mailer, ms: 4200 }] },
  painpal: { scenes: [{ Body: () => inCover(<PainPalHero />), ms: 60000 }] },
  "print-signage-graphic-design": { scenes: [{ Body: Sun, ms: 4400 }, { Body: Full(`${GD}/sun/worn-3.jpg`), ms: 3000 }, { Body: Prints, ms: 3600 }, { Body: Full(`${GD}/signage/day-crowd.jpg`), ms: 3200 }] },
};

export default function WorkPreview({ slug, poster, paused }: { slug: string; poster?: string; paused: boolean }) {
  const { theme, scenes } = PREVIEWS[slug];
  const ref = useRef<HTMLDivElement>(null);
  const [i, setI] = useState(0);
  const [seen, setSeen] = useState(false); // scenes mount the first time the card is on screen
  const [on, setOn] = useState(false);
  const playing = on && !paused;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { setOn(e.isIntersecting); if (e.isIntersecting) setSeen(true); }, { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!playing || reduced() || scenes.length < 2) return;
    const t = setTimeout(() => setI((n) => (n + 1) % scenes.length), scenes[i].ms);
    return () => clearTimeout(t);
  }, [playing, i, scenes]);

  const { Body } = scenes[i];
  return (
    <div ref={ref} className="pv-media" aria-hidden="true" inert>
      <div className={"cr" + (theme ? " " + theme : "")}>
        <div className="cr-stage">
          {seen ? <div key={i} className="cr-scene"><Body /></div> : poster && <img className="pv-poster" src={poster} alt="" loading="lazy" />}
        </div>
      </div>
    </div>
  );
}
