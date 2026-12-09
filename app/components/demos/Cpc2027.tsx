"use client";

import { useEffect, useRef, useState } from "react";
import { Seg } from "../exhibits/kit";

/* ==================================================================
   Central Park Challenge 2027: wireframes for the registration story.
   ================================================================== */

type Who = { id: string; who: string; why: string; before: { ok: boolean; out: string }; after: { tool: string; out: string } };

const PEOPLE: Who[] = [
  {
    id: "walker",
    who: "Walker or fundraiser",
    why: "Comes to walk, raise money, or both",
    before: { ok: true, out: "Gets a fundraising page. This is the one person it was built for." },
    after: { tool: "Classy Register", out: "Fundraising page, a team, and a t-shirt at $20 raised or given" },
  },
  {
    id: "pws",
    who: "Person YAI supports",
    why: "Comes to celebrate with their program",
    before: { ok: false, out: "Gets a fundraising page they didn’t ask for, and isn’t counted as a person we support." },
    after: { tool: "FormAssembly", out: "Counted as an attendee, with no public page" },
  },
  {
    id: "vol",
    who: "Volunteer",
    why: "Comes to staff a booth or a station",
    before: { ok: false, out: "Registers as a walker to get in, then again to volunteer: two records, two t-shirts." },
    after: { tool: "FormAssembly", out: "Asked only what volunteers need: role, shift, size" },
  },
  {
    id: "jr",
    who: "Parent of a Junior Racer",
    why: "Signs up a child for the races",
    before: { ok: false, out: "Their child gets a public fundraising page with their name on it." },
    after: { tool: "Microsoft Forms", out: "A medal count for the day, and the least data about the child" },
  },
];

/** Before vs 2027, as motion: one Register door splits into four paths, and the outcomes turn from problems to fits. */
export function CpcPaths() {
  const [split, setSplit] = useState(false);
  const [on, setOn] = useState(false);
  const [held, setHeld] = useState(false);
  const [still, setStill] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setStill(true); setSplit(true); return; }
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setOn(e.isIntersecting), { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!on || held || still) return;
    const t = setTimeout(() => setSplit((x) => !x), split ? 5200 : 4200);
    return () => clearTimeout(t);
  }, [on, held, split, still]);
  return (
    <div ref={ref} className={"paths" + (split ? " split" : "")} onMouseEnter={() => setHeld(true)} onMouseLeave={() => setHeld(false)}>
      <div className="paths-top" aria-hidden="true">
        <div className="paths-phase"><span className={split ? "" : "on"}>Before · One door</span><i>→</i><span className={split ? "on" : ""}>2027 · Four paths</span></div>
      </div>
      <div className="paths-grid">
        <div className="pth">Who’s registering</div>
        <div className="pth">Their way in</div>
        <div className="pth">What they end up with</div>
        <div className="door" style={{ gridRow: "2 / span 4" }}>
          <b>Classy Register</b>
          <span>Creates a public fundraising page for every person</span>
        </div>
        {PEOPLE.map((p, i) => (
          <div key={p.id} className="prow">
            <div style={{ gridRow: i + 2 }} className="who"><b>{p.who}</b><span>{p.why}</span></div>
            <div className="tool" style={{ gridRow: i + 2, ["--o" as string]: 1.5 - i, transitionDelay: split ? `${250 + i * 90}ms` : "0ms" }}><b>{p.after.tool}</b></div>
            <div className="out" style={{ gridRow: i + 2 }}>
              <div className={"o-before " + (p.before.ok ? "ok" : "bad")} style={{ transitionDelay: split ? "0ms" : `${i * 90}ms` }}><i aria-hidden="true">{p.before.ok ? "✓" : "!"}</i><span>{p.before.out}</span></div>
              <div className="o-after ok" style={{ transitionDelay: split ? `${450 + i * 90}ms` : "0ms" }}><i aria-hidden="true">✓</i><span>{p.after.out}</span></div>
            </div>
          </div>
        ))}
      </div>
      <p className="paths-sum">
        <span className="o-before">Before: three of four people ended up with something they didn’t want, and nobody could tell who came to fundraise, celebrate or work.</span>
        <span className="o-after">2027: every person is counted the way they took part, and only people who choose to fundraise get a public page.</span>
      </p>
    </div>
  );
}

/* ---------------------------- Register hub ---------------------------- */

const Screen = ({ title, children, tag }: { title: string; children: React.ReactNode; tag?: string }) => (
  <div className="hub-scr">
    <div className="hub-cap">{title}{tag && <em>{tag}</em>}</div>
    <div className="browser"><div className="chrome"><i /><i /><i /><span /></div><div className="hub-wf">{children}</div></div>
  </div>
);

const Nav = ({ register }: { register?: boolean }) => (
  <div className="hub-nav">
    <span className="hpill gold" />
    <span className="grow" />
    <span className="bar" style={{ width: 34 }} />
    <span className="bar" style={{ width: 40 }} />
    {register && <span className="reg">Register</span>}
  </div>
);

/** The register hub I explored and scrapped, next to what shipped. Counts the clicks. */
export function CpcHub() {
  const [v, setV] = useState<"hub" | "ship">("hub");
  const hub = v === "hub";
  return (
    <div className="hub">
      <div className="paths-top">
        <Seg label="Version" items={[{ id: "hub", label: "Explored · Register hub" }, { id: "ship", label: "Shipped · Paths on the landing" }]} value={v} onChange={setV} />
        <span className="hub-count"><b className="tab">{hub ? 3 : 2}</b> screens to a registration form</span>
      </div>

      {hub ? (
        <div className="hub-row">
          <Screen title="1 · Landing">
            <Nav register />
            <div className="x" style={{ height: 54 }} />
            <div className="bar d" style={{ width: "60%" }} />
            <div className="hub-btns"><span className="hpill navy">Register</span><span className="hpill gold sm" /></div>
          </Screen>
          <div className="hub-arrow" aria-hidden="true">→</div>
          <Screen title="2 · Register hub" tag="new page">
            <Nav register />
            <div className="bar d" style={{ width: "50%" }} />
            <div className="hub-cards">{[0, 1, 2, 3].map((k) => <div key={k}><div className="x" style={{ height: 22 }} /><div className="bar" /></div>)}</div>
          </Screen>
          <div className="hub-arrow" aria-hidden="true">→</div>
          <Screen title="3 · Form">
            <div className="bar d" style={{ width: "40%" }} />
            {[0, 1, 2].map((k) => <div key={k} className="field" />)}
            <span className="hpill navy" />
          </Screen>
          <div className="hub-loop" aria-hidden="true"><span>Two Register buttons: the hub’s in the nav and Classy’s own on the page. People went back and forth between them.</span></div>
        </div>
      ) : (
        <div className="hub-row two">
          <Screen title="1 · Landing, with “Choose your path”">
            <Nav />
            <div className="x" style={{ height: 40 }} />
            <div className="hub-btns"><span className="hpill navy">Register</span><span className="hpill gold sm" /></div>
            <div className="hub-cards three">{[0, 1, 2].map((k) => <div key={k}><div className="x" style={{ height: 18 }} /><div className="bar" /><span className="hpill line" /></div>)}</div>
          </Screen>
          <div className="hub-arrow" aria-hidden="true">→</div>
          <Screen title="2 · The right form">
            <div className="bar d" style={{ width: "40%" }} />
            {[0, 1, 2].map((k) => <div key={k} className="field" />)}
            <span className="hpill navy" />
          </Screen>
        </div>
      )}

      <div className="hub-notes">
        {hub ? (
          <>
            <div><div className="lbl">For</div><p>One place that explained every way to register, and answered questions the old site left open.</p></div>
            <div><div className="lbl">Against</div><p>One more click before anyone registers, and a second Register button competing with Classy’s.</p></div>
            <div className="stamp"><div className="lbl">Verdict</div><p>Clean, but too much back and forth. Scrapped.</p></div>
          </>
        ) : (
          <>
            <div><div className="lbl">Kept from the hub</div><p>Explaining every path up front, before anyone picks.</p></div>
            <div><div className="lbl">Dropped</div><p>The extra page and the second Register button. Classy’s button stays the one way to walk or fundraise.</p></div>
            <div className="stamp ok"><div className="lbl">Result</div><p>One screen fewer, and the paths sit where people already decide.</p></div>
          </>
        )}
      </div>
    </div>
  );
}

/* ---------------------------- Contrast ---------------------------- */

const lum = (hex: string) => {
  const n = parseInt(hex.slice(1), 16);
  const ch = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((c) => { const s = c / 255; return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4); });
  return 0.2126 * ch[0] + 0.7152 * ch[1] + 0.0722 * ch[2];
};
const ratio = (a: string, b: string) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05); };

const SWATCHES = [
  { fg: "#FFFFFF", bg: "#00A1D0", name: "White on aqua", when: "Early drafts" },
  { fg: "#FFFFFF", bg: "#004575", name: "White on navy", when: "2027 cards and bands" },
  { fg: "#00365B", bg: "#F8971D", name: "Navy on gold", when: "2027 Donate button" },
];

/** The contrast fix, with real ratios. */
export function CpcContrast() {
  return (
    <div className="contrast">
      {SWATCHES.map((s) => {
        const r = ratio(s.fg, s.bg);
        const pass = r >= 4.5;
        return (
          <div key={s.name} className="cs">
            <div className="cs-sw" style={{ background: s.bg, color: s.fg }}>
              <b>Saturday, May 22</b>
              <span>Naumburg Bandshell, Central Park</span>
            </div>
            <div className="cs-meta">
              <div><b>{s.name}</b><span>{s.when}</span></div>
              <div className={"cs-r " + (pass ? "ok" : "bad")}><b className="tab">{r.toFixed(1)}:1</b><span>{pass ? "Passes AA" : "Fails AA for body text"}</span></div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
