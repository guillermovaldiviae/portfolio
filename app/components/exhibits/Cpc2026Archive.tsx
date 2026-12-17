"use client";

import { useState } from "react";
import { Artifact, Island, Seg } from "./kit";
import CpcTemplate from "../demos/CpcTemplate";

/* Central Park Challenge, 2026 (the 40th anniversary site).
   These artifacts came out of the 2027 case study so it can tell the 2027 story on its own.
   They are kept here, ready for a separate case study on the 2026 site. Nothing imports this file yet:
   to use them, import Cpc2026Artifacts (or any single piece) into a new exhibit. */

const FINDINGS = [
  {
    who: "People YAI supports",
    quote: "Can there be less words? The text is too hard to read.",
    changed: "Shorter sections in plain language, and seven equal links cut down to three clear choices.",
  },
  {
    who: "MarComms",
    quote: "Right now it’s just walls of text. It’s hard to tell what’s important vs. what’s just fluff.",
    changed: "Scannable sections that put what matters first, and alt text on every image.",
  },
  {
    who: "Advancement",
    quote: "Just stick to what’s important. If the rest of the page distracts from that, take it out. Make the sponsors more visible, show this is a high-visibility opportunity, otherwise we’re just throwing money out the window.",
    changed: "The presenting sponsor in the hero lockup, and Sponsorships as its own page in the nav.",
  },
];

export function Heard() {
  const [f, setF] = useState(0);
  const x = FINDINGS[f];
  return (
    <div className="heard">
      <Seg label="Reviewers" items={FINDINGS.map((r, i) => ({ id: i, label: r.who }))} value={f} onChange={setF} />
      <div className="heard-card" aria-live="polite">
        <div><div className="lbl">What they said</div><p className="said">“{x.quote}”</p></div>
        <div className="heard-arrow" aria-hidden="true">→</div>
        <div><div className="lbl" style={{ color: "var(--accent)" }}>What changed in 2026</div><p>{x.changed}</p></div>
      </div>
    </div>
  );
}

/** Every 2026 artifact, as it appeared in the 2027 case study. */
export function Cpc2026Artifacts() {
  return (
    <>
      <Artifact title="What reviewers said about the 2026 site" taught="“Too much to read” was the first lesson. It came back in 2027, this time in the fundraising copy.">
        <Heard />
      </Artifact>
      <Artifact title="The platform X-ray" taught="What Classy provides and what I built in its HTML block. The Register button is Classy’s: I could only change what sits around it.">
        <div className="island"><CpcTemplate /></div>
      </Artifact>
      <Artifact title="The shared image library" taught="Built in 2026 to work around the platform. In 2027 it’s how every page gets its photos.">
        <Island id="cpc-gallery" />
      </Artifact>
      <Artifact title="The 2025 to 2026 nav" taught="Grouping links by why people come was the 2026 move. 2027 keeps it and adds the phone menu.">
        <Island id="cpc-sitemap" />
      </Artifact>
    </>
  );
}
