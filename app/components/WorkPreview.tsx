"use client";
/* eslint-disable @next/next/no-img-element */

import { useEffect, useRef, useState, type ReactNode } from "react";
import { screens } from "../screens";
import { reduced } from "./exhibits/kit";
import { NavPhone as CpcPhone, SCENES as CPC27 } from "./demos/CpcReel";
import { SCENES as CPC26 } from "./demos/Cpc26Reel";
import { NavPhone as GolfPhone, SCENES as GOLF } from "./demos/GolfReel";
import type { ReelScene } from "./demos/CpcReel";
import { Cpc40Banner } from "./demos/Cpc26Parts";
import { SCENES as GIVE } from "./demos/GiveReel";
import { PainPalHero } from "./demos/Heroes2027";

// The moving previews on the landing page: the best few scenes of each case study's walk-through,
// playing on their own. To change what a project shows, edit its `scenes` below.

type Scene = { Body: () => ReactNode; ms: number };
type Preview = { theme?: string; poster?: string; // shown until the card scrolls into view; defaults to the project's cover
  scenes: Scene[] };

const pick = (all: ReelScene[], ids: string[], ms: number): Scene[] =>
  ids.map((id) => ({ Body: all.find((s) => s.id === id)!.Body, ms }));

const inCover = (node: ReactNode) => <div className="ex full"><div className="cover">{node}</div></div>;

// The poster and on-site screens: each one over a blurred copy of itself
const Print = (p: (typeof screens)[number]) => function PrintScene() {
  return (
    <div className="pv-print">
      <img className="bg" src={p.src} alt="" />
      <img className={p.height > p.width ? "poster" : "screen"} src={p.src} alt="" />
    </div>
  );
};

const PREVIEWS: Record<string, Preview> = {
  "central-park-challenge": { scenes: [...pick(CPC27, ["hero"], 5600), { Body: CpcPhone, ms: 5400 }, ...pick(CPC27, ["event"], 5600)] },
  "central-park-challenge-40th": { theme: "c26", poster: "/work/central-park-challenge/40th/crowd.jpg", scenes: [{ Body: Cpc40Banner, ms: 4200 }, ...pick(CPC26, ["intro", "forty"], 4200)] },
  "kevin-carey-legacy-golf-outing": { theme: "gr", scenes: [...pick(GOLF, ["hero"], 5600), { Body: GolfPhone, ms: 5200 }, ...pick(GOLF, ["sponsors"], 5600)] },
  "give-2025": { theme: "gv", scenes: GIVE.map((s) => ({ Body: s.Body, ms: s.dur! })) },
  "cpc-40-screens": { scenes: screens.map((p) => ({ Body: Print(p), ms: 3200 })) },
  painpal: { scenes: [{ Body: () => inCover(<PainPalHero />), ms: 60000 }] },
};

export default function WorkPreview({ slug, poster: cover, paused }: { slug: string; poster?: string; paused: boolean }) {
  const { theme, scenes, poster = cover } = PREVIEWS[slug];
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
