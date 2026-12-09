"use client";
/* eslint-disable @next/next/no-img-element */

import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { reduced, useSeen } from "../exhibits/kit";
import { HubWire, LandingWire } from "./Motion2027";
import "./motion2027.css";

/* Sections from the live 2027 sites, rebuilt in code with numbered notes on the decisions in them. */

const Pin = ({ n, k, style }: { n: number; k?: "c" | "s"; style?: CSSProperties }) => (
  <span className={"rc-pin " + (k ?? "")} style={{ ...style, "--d": n } as CSSProperties} aria-hidden="true">{n}</span>
);

function Notes({ groups }: { groups: { title: string; kind: "c" | "s"; items: [number, string][] }[] }) {
  return (
    <div className="rc-notes">
      {groups.map((g) => (
        <div key={g.title} className={"rc-group " + g.kind}>
          <div className="lbl">{g.title}</div>
          <ol>{g.items.map(([n, t]) => <li key={n} style={{ "--d": n } as CSSProperties}><b className="tab">{n}</b><span>{t}</span></li>)}</ol>
        </div>
      ))}
    </div>
  );
}

function Shell({ children, notes, label, theme }: { children: ReactNode; notes: ReactNode; label: string; theme?: string }) {
  const [ref, seen] = useSeen<HTMLDivElement>(0.3);
  const [still, setStill] = useState(false);
  useEffect(() => setStill(reduced()), []);
  return (
    <figure ref={ref} className={"rc" + (theme ? " " + theme : "") + (seen || still ? " in" : "")}>
      <div className="rc-stage" role="img" aria-label={label}>{children}</div>
      {notes}
    </figure>
  );
}

/* ---------------- Golf: the ticket section ---------------- */

const GH = "/work/kevin-carey-legacy-golf-outing/hero";
const TICKETS = [
  { t: "Foursome", p: "$3,750", d: "Bring your team, clients, or colleagues for a memorable day of golf, networking, and impact.", img: `${GH}/card-foursome.jpg` },
  { t: "Single Golfer", p: "$950", d: "Join fellow supporters and get paired with other golfers for a day of connection and philanthropy.", img: `${GH}/card-single.jpg` },
  { t: "DSP Awards Dinner", p: "$100", d: "Celebrate Direct Support Professionals whose dedication empowers people with intellectual and developmental disabilities every day.", img: `${GH}/card-dsp.jpg` },
];

export function GolfTickets() {
  return (
    <Shell label="The 2027 golf outing ticket section, rebuilt: the headline Drive, Chip, Putt, and See Beyond Disability above three equal cards with photos and prices (Foursome $3,750, Single Golfer $950, DSP Awards Dinner $100), then Get Tickets and Donate buttons. Numbered notes mark which parts give corporate structure and which bring in the YAI community."
      notes={<Notes groups={[
        { title: "Corporate structure", kind: "s", items: [[1, "A price on every card, so a sponsor can decide in one look"], [2, "Three equal cards: every audience gets the same weight"], [3, "Two clear actions, nothing else to click"]] },
        { title: "YAI community", kind: "c", items: [[4, "A headline about disability, not only golf"], [5, "The DSP Awards Dinner in the same row as the golf"], [6, "Photos of DSPs and real guests, not stock"]] },
      ]} />}>
      <div className="gt-sec">
        <h4>Drive, Chip, Putt, and See<br />Beyond Disability <Pin n={4} k="c" /></h4>
        <div className="gt-cards">
          {TICKETS.map((x, i) => (
            <div key={x.t} className="gt-card">
              {i === 1 && <Pin n={2} k="s" style={{ right: -10, top: -10 }} />}
              <div className="gt-ph"><img src={x.img} alt="" />{i === 2 && <Pin n={6} k="c" style={{ left: 8, top: 8 }} />}</div>
              <div className="gt-bd">
                <b>{x.t}{i === 2 && <Pin n={5} k="c" style={{ position: "relative", marginLeft: 8 }} />}</b>
                <strong>{x.p}{i === 0 && <Pin n={1} k="s" style={{ position: "relative", marginLeft: 8 }} />}</strong>
                <p>{x.d}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="gt-btns"><span className="a">Get Tickets</span><span className="b">Donate</span><Pin n={3} k="s" style={{ position: "relative" }} /></div>
      </div>
    </Shell>
  );
}

/* ---------------- CPC: a party, and readable ---------------- */

const CH = "/work/central-park-challenge/hero";
const ROLES = ["Information Booth", "Park Greeters", "Junior Races", "Refreshment Stations", "Adapted Art & Music Booth", "Face Painting & Tattoos"];

export function CpcParty() {
  return (
    <Shell theme="cpc" label="A 2027 Central Park Challenge section rebuilt in code: a tri-color strip and the heading Volunteer Roles, a collage of rounded, overlapping event photos, a grid of volunteer roles, and a navy band with white text and an orange button. Numbered notes explain the photo treatment, color and contrast decisions."
      notes={<Notes groups={[
        { title: "Make it a party", kind: "c", items: [[1, "Rounded, overlapping photos replace the 2026 ring crop"], [2, "More photos per page, pulled from the 2026 event"], [3, "The orange, gold and blue strip ties every section to the event"]] },
        { title: "Keep it readable", kind: "s", items: [[4, "White text only on navy (10:1), never on aqua (3:1)"], [5, "Navy text on the gold and orange buttons"], [6, "Short labels instead of paragraphs"]] },
      ]} />}>
      <div className="cp-sec">
        <i className="cp-tri" /><Pin n={3} k="c" style={{ left: 74, top: 6 }} />
        <h4>Volunteer Roles</h4>
        <p className="cp-sub">Explore volunteer opportunities and discover how you can help.</p>
        <div className="cp-col">
          <div className="cp-ph a"><img src="https://assets.classy.org/38764336/21875114-e1f4-11f1-a1ef-0a58a9feac02.webp" alt="" /></div>
          <div className="cp-ph b"><img src="https://assets.classy.org/38764336/ca70b32a-e1f3-11f1-9270-0a58a9feac02.webp" alt="" /></div>
          <div className="cp-ph c"><img src="https://assets.classy.org/38764336/fe9706cc-e1f3-11f1-a22a-0a58a9feac02.webp" alt="" /></div>
          <div className="cp-ph d"><img src="https://assets.classy.org/38764336/00627e06-e1fd-11f1-902e-0efff224f0d9.webp" alt="" /></div>
          <Pin n={1} k="c" style={{ left: "34%", top: -10 }} />
          <Pin n={2} k="c" style={{ right: -10, bottom: "30%" }} />
        </div>
        <div className="cp-roles">{ROLES.map((r, i) => <span key={r}>{r}<i>+</i>{i === 1 && <Pin n={6} k="s" style={{ right: -12, top: -12 }} />}</span>)}</div>
        <div className="cp-band">
          <div><b>Donate Your Talent</b><p>Photographers, performers and other professionals: help expand the reach of the Central Park Challenge.</p></div>
          <span className="cp-btn">Email volunteer@yai.org</span>
          <Pin n={4} k="s" style={{ left: 10, top: -10 }} /><Pin n={5} k="s" style={{ right: -10, bottom: 8 }} />
        </div>
      </div>
    </Shell>
  );
}

/* ---------------- CPC: registration paths, compact ---------------- */

const PATHS = [
  { who: "Walkers & fundraisers", tool: "Classy Register" },
  { who: "People YAI supports", tool: "FormAssembly" },
  { who: "Volunteers", tool: "FormAssembly" },
  { who: "Junior Racers", tool: "Microsoft Forms" },
];

export function CpcPathMap() {
  const [ref, seen] = useSeen<HTMLDivElement>(0.4);
  return (
    <div ref={ref} className={"pm" + (seen ? " in" : "")}>
      <figure className="pm-wf dim"><HubWire /><figcaption>Considered: a register hub <span className="tag-x">Not shipped</span></figcaption></figure>
      <i className="pm-arrow" aria-hidden="true">→</i>
      <figure className="pm-wf"><LandingWire /><figcaption>Shipped: paths on the landing page</figcaption></figure>
      <i className="pm-arrow" aria-hidden="true">→</i>
      <ol className="pm-paths" aria-label="Registration paths">
        {PATHS.map((p, i) => (
          <li key={p.who} style={{ "--d": i } as CSSProperties}><span>{p.who}</span><i aria-hidden="true" /><b>{p.tool}</b></li>
        ))}
      </ol>
    </div>
  );
}
