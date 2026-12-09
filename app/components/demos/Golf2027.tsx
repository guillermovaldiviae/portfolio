"use client";

import { useState } from "react";
import { Seg } from "../exhibits/kit";
import { DspWire, Morph } from "./Motion2027";

const G = "/work/kevin-carey-legacy-golf-outing/2027";

/** DSP section: the first direction (an honoree list) as a wireframe, turning into the shipped celebration. */
export function GolfDsp() {
  return (
    <div className="dspw">
      <Morph wire={<DspWire />} ratio="1600 / 633" from="First direction · Honorees" to="Shipped · A celebration" src={`${G}/dsp-section.jpg`} alt="Celebrating Direct Support Professionals: a group photo of DSPs at last year's dinner beside copy honoring the profession, with a Learn More button" />
      <div className="hub-notes">
        <div><div className="lbl">First direction</div><p>A grid of headshots, names and titles under an honorees heading. It read as “are these the people who won?”</p></div>
        <div><div className="lbl">Shipped</div><p>Photos of DSPs with the people they support, and copy that honors the profession as a whole.</p></div>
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
