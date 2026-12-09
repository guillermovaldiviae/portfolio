"use client";

import { useState } from "react";
import { Seg, Zoom } from "../exhibits/kit";

const G = "/work/kevin-carey-legacy-golf-outing/2027";

/** DSP section: the first direction (an honoree list) as a wireframe, next to the shipped celebration. */
export function GolfDsp() {
  const [v, setV] = useState<"draft" | "ship">("draft");
  const draft = v === "draft";
  return (
    <div className="dspw">
      <div className="paths-top">
        <Seg label="Version" items={[{ id: "draft", label: "First direction · Honorees" }, { id: "ship", label: "Shipped · A celebration" }]} value={v} onChange={setV} />
        <span className="paths-hint">{draft ? "Wireframe of the first direction" : "The live DSP section"}</span>
      </div>

      {draft ? (
        <div className="browser"><div className="chrome"><i /><i /><i /><span /></div>
          <div className="dspw-wf">
            <div className="bar d" style={{ width: "46%", height: 14 }} />
            <div className="bar m" style={{ width: "30%" }} />
            <div className="dspw-grid">
              {Array.from({ length: 6 }).map((_, k) => (
                <div key={k} className="dspw-card">
                  <div className="x c" />
                  <div className="bar d" style={{ width: "70%" }} />
                  <div className="bar" style={{ width: "50%" }} />
                  <span className="dspw-badge">Honoree</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="dspw-ship"><Zoom src={`${G}/dsp-section.jpg`} alt="Celebrating Direct Support Professionals: a group photo of DSPs at last year's dinner beside copy honoring the profession, with a Learn More button" /></div>
      )}

      <div className="hub-notes">
        {draft ? (
          <>
            <div><div className="lbl">What it said</div><p>A grid of headshots, names and titles under an honorees heading.</p></div>
            <div><div className="lbl">How it read</div><p>“Are these the people who won?” It honored a few people and left out the rest of the profession.</p></div>
          </>
        ) : (
          <>
            <div><div className="lbl">What changed</div><p>Photos of DSPs with the people they support, and copy that honors the profession as a whole.</p></div>
            <div><div className="lbl">Who asked</div><p>Comms asked for a celebration of DSPs at large. A person we support asked to see “snapshots of their life.”</p></div>
          </>
        )}
      </div>
    </div>
  );
}

/* ---------------------------- Page browser ---------------------------- */

export type SitePage = { id: string; label: string; desktop: string; mobile: string; alt: string };

/** Every page of a 2027 site, desktop or phone, scrollable inside a frame. */
export function PageBrowser({ pages, url }: { pages: SitePage[]; url: string }) {
  const [p, setP] = useState(pages[0].id);
  const [dev, setDev] = useState<"desktop" | "mobile">("desktop");
  const page = pages.find((x) => x.id === p)!;
  const src = dev === "desktop" ? page.desktop : page.mobile;
  return (
    <div className="pb">
      <div className="paths-top">
        <Seg label="Page" items={pages.map((x) => ({ id: x.id, label: x.label }))} value={p} onChange={setP} />
        <Seg label="Device" items={[{ id: "desktop", label: "Desktop" }, { id: "mobile", label: "Phone" }]} value={dev} onChange={setDev} />
      </div>
      <div className={"pb-frame " + dev}>
        {dev === "desktop" && <div className="pb-chrome"><i /><i /><i /><span>{url}</span></div>}
        {dev === "mobile" && <div className="pb-notch" aria-hidden="true" />}
        <div className="pb-scroll" tabIndex={0} aria-label={`${page.label} page, ${dev === "desktop" ? "desktop" : "phone"}. Scroll to see the whole page.`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img key={src} src={src} alt={`${page.alt} (${dev === "desktop" ? "desktop" : "phone"})`} loading="lazy" />
        </div>
      </div>
      <p className="paths-hint" style={{ textAlign: "center" }}>Scroll inside the frame to see the whole page.</p>
    </div>
  );
}
