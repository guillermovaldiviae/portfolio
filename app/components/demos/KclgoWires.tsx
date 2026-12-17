"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { Seg, reduced } from "../exhibits/kit";
import "./kclgo.css";

/* Wireframes for the golf outing redesign, in the order of the design diary:
   the inherited patchwork, one section pattern built bottom up, four microsites from the same patterns,
   desktop to phone, and color within the palette. */

const st = (l: number, t: number, w: number, h: number, extra?: CSSProperties): CSSProperties => ({ left: `${l}%`, top: `${t}%`, width: `${w}%`, height: `${h}%`, ...extra });
/** A box in % of the stage. */
const B = ({ p, c = "", a = "", d = 0, r, x }: { p: [number, number, number, number]; c?: string; a?: string; d?: number; r?: number; x?: CSSProperties }) => (
  <i className={`b ${c} ${a}`} style={{ ...st(...p), "--d": d, ...(r !== undefined ? { "--r": `${r}deg` } : {}), ...x } as CSSProperties} />
);
/** Lines of text. */
const Ln = ({ l, t, w, n, d = 0, c = "", a = "in-fade", last = 0.6 }: { l: number; t: number; w: number; n: number; d?: number; c?: string; a?: string; last?: number }) => (
  <span className={`kln ${c} ${a}`} style={{ left: `${l}%`, top: `${t}%`, width: `${w}%`, "--d": d } as CSSProperties}>
    {Array.from({ length: n }).map((_, k) => <i key={k} style={k === n - 1 ? { width: `${last * 100}%` } : undefined} />)}
  </span>
);
const Tag = ({ l, t, children, c = "", d = 0 }: { l: number; t: number; children: ReactNode; c?: string; d?: number }) => (
  <span className={`tag in-pop ${c}`} style={{ left: `${l}%`, top: `${t}%`, "--d": d } as CSSProperties}>{children}</span>
);
const T = ({ l, t, children, d = 0, s }: { l: number; t: number; children: ReactNode; d?: number; s?: CSSProperties }) => (
  <span className="t in-fade" style={{ left: `${l}%`, top: `${t}%`, "--d": d, ...s } as CSSProperties}>{children}</span>
);

/* ---------------- 1 · the patchwork ---------------- */
function Patchwork() {
  return (
    <>
      {/* page: golf, from an earlier edition */}
      <B p={[3, 10, 22, 84]} c="pg" a="in-drop wob" d={0} r={-1.2} />
      <B p={[3, 10, 22, 5]} c="md" a="in-fade" d={1} />
      <B p={[5, 18, 18, 18]} c="kph dk" a="in-fade" d={2} />
      <Ln l={5} t={40} w={18} n={9} d={3} />
      <B p={[5, 67, 18, 3.4]} c="lt" a="in-up" d={5} /><B p={[5, 71.5, 18, 3.4]} c="lt" a="in-up" d={6} /><B p={[5, 76, 18, 3.4]} c="lt" a="in-up" d={7} />
      <Ln l={5} t={83} w={18} n={2} d={8} />
      {/* page: dinner */}
      <B p={[28, 10, 22, 84]} c="pg" a="in-drop wob" d={2} r={1.4} />
      <B p={[28, 10, 22, 7]} c="dk" a="in-fade" d={3} />
      <B p={[31, 21, 16, 5]} c="md" a="in-up" d={4} />
      <Ln l={30} t={30} w={18} n={12} d={5} />
      <B p={[36, 62, 20, 16]} c="kph" a="in-drop wob" d={6} r={3} />
      <Ln l={30} t={82} w={18} n={2} d={7} />
      {/* page: sponsors */}
      <B p={[53, 10, 22, 84]} c="pg" a="in-drop wob" d={4} r={-0.8} />
      <B p={[53, 10, 22, 5]} c="lt" a="in-fade" d={5} />
      <B p={[55, 18, 12, 6]} c="dk" a="in-up" d={6} />
      <Ln l={55} t={28} w={18} n={4} d={7} />
      {[0, 1, 2, 3, 4, 5].map((k) => <B key={k} p={[55 + (k % 3) * 6.2, 45 + Math.floor(k / 3) * 7, 5.2, 5.4]} c="wh" a="in-pop" d={8 + k} />)}
      <Ln l={55} t={64} w={16} n={1} d={10} last={1} />
      {/* phone */}
      <B p={[79, 8, 18, 88]} c="pg" a="in-up" d={6} x={{ borderRadius: "2.2cqw", border: "0.5cqw solid #55534d" }} />
      <B p={[81, 13, 14, 12]} c="kph dk" a="in-fade" d={7} />
      <Ln l={81} t={28} w={14} n={6} d={8} />
      <B p={[81, 47, 14, 13]} c="lost cut" a="in-pop" d={9} />
      <B p={[81, 63, 14, 13]} c="lost" a="in-pop" d={10} />
      <Ln l={81} t={80} w={14} n={3} d={11} />
      <Tag l={6} t={4} d={9}>Every section looked like a different page</Tag>
      <Tag l={30} t={52} d={11}>Walls of text</Tag>
      <Tag l={47} t={73} d={12}>Fragile layouts</Tag>
      <Tag l={73.5} t={44} c="kx" d={13}>Content lost on phones</Tag>
    </>
  );
}

/* ---------------- 2 · one pattern, bottom up ---------------- */
const ATOMS: { id: string; label: string; post: string; pre: [number, number, number, number]; to: [number, number, number, number]; c: string; pl: [number, number] }[] = [
  { id: "rule", label: "One accent", post: "Accent rule", pre: [5, 12, 1, 10], to: [43, 17, 0.9, 41], c: "acc", pl: [36.2, 12] },
  { id: "h", label: "Bold headline", post: "Bold headline", pre: [5, 27, 14, 5], to: [45.5, 17, 22, 5.5], c: "dk", pl: [45.5, 11.5] },
  { id: "h2", label: "", post: "", pre: [5, 33, 10, 5], to: [45.5, 23.5, 15, 5.5], c: "dk", pl: [0, 0] },
  { id: "k", label: "Key details", post: "Key details", pre: [5, 43, 16, 7], to: [45.5, 32, 22, 13], c: "lt", pl: [30.5, 37] },
  { id: "btn", label: "One action", post: "One action", pre: [5, 55, 10, 5], to: [45.5, 49.5, 11, 6], c: "btn", pl: [57.5, 50.5] },
  { id: "kph", label: "Photo", post: "Photo", pre: [5, 66, 14, 15], to: [72, 15, 22, 46], c: "kph", pl: [86, 63] },
];
function Pattern({ snap }: { snap: boolean }) {
  return (
    <div className={"stage-2" + (snap ? " snap" : "")} style={{ position: "absolute", inset: 0 }}>
      <B p={[39, 9, 58, 59]} c="wh" a="in-fade" x={{ borderRadius: "1cqw" }} />
      <T l={39.5} t={3.5} d={1}>One section</T>
      {ATOMS.map((a, k) => (
        <span key={a.id}>
          <i className={`b ${a.c} atom`} style={{ ...st(...(snap ? a.to : a.pre)), rotate: snap ? "0deg" : `${(k % 2 ? 1 : -1) * (3 + k)}deg`, "--d": k } as CSSProperties} />
          {a.label && <span className="t atom-lbl pre" style={{ left: `${a.pre[0] + a.pre[2] + 2}%`, top: `${a.pre[1] + a.pre[3] / 2 - 1.2}%`, "--d": k } as CSSProperties}>{a.label}</span>}
          {a.post && <span className="t atom-lbl post" style={{ left: `${a.pl[0]}%`, top: `${a.pl[1]}%`, color: a.id === "rule" ? "#1f7a35" : undefined, fontSize: "1.1cqw", "--d": k } as CSSProperties}>{a.post}</span>}
        </span>
      ))}
      {/* the same pattern, reused: three variants */}
      <span className="atom-lbl post" style={{ "--d": 6 } as CSSProperties}>
        <T l={4} t={73}>Reused everywhere</T>
        <B p={[4, 79, 29, 17]} c="wh" />
        <B p={[5.5, 82, 0.6, 10]} c="acc" /><B p={[7, 82, 12, 2.4]} c="dk" /><Ln l={7} t={86} w={12} n={2} /><B p={[22, 81.5, 9.5, 12.5]} c="kph" />
        <B p={[35.5, 79, 29, 17]} c="dg" />
        <B p={[37, 81.5, 9.5, 12.5]} c="kph dg" /><B p={[48.5, 82, 0.6, 10]} c="acc" /><B p={[50, 82, 12, 2.4]} c="wh" x={{ border: 0 }} /><Ln l={50} t={86} w={12} n={2} c="on-dk" />
        <B p={[67, 79, 29, 17]} c="lt" />
        {[0, 1, 2].map((k) => <B key={k} p={[68.5 + k * 9, 81, 8, 13]} c="dg" x={{ borderTop: "0.4cqw solid #51A83F" }} />)}
      </span>
    </div>
  );
}

/* ---------------- 3 · four microsites ---------------- */
type Band = { k: "hero" | "split" | "rsplit" | "cards" | "list" | "wall" | "loc" | "card1" | "hl" | "marq"; bg: "w" | "g" | "l"; h: number };
const SITES: { name: string; bands: Band[] }[] = [
  { name: "Landing", bands: [{ k: "hero", bg: "w", h: 760 }, { k: "cards", bg: "w", h: 760 }, { k: "list", bg: "g", h: 620 }, { k: "split", bg: "w", h: 540 }, { k: "rsplit", bg: "g", h: 540 }, { k: "split", bg: "w", h: 540 }, { k: "wall", bg: "w", h: 720 }, { k: "loc", bg: "w", h: 300 }, { k: "rsplit", bg: "g", h: 580 }] },
  { name: "Golf Outing", bands: [{ k: "rsplit", bg: "w", h: 600 }, { k: "list", bg: "g", h: 620 }, { k: "cards", bg: "l", h: 800 }, { k: "hl", bg: "w", h: 1100 }, { k: "loc", bg: "w", h: 300 }] },
  { name: "DSP Awards Dinner", bands: [{ k: "hero", bg: "w", h: 760 }, { k: "card1", bg: "l", h: 600 }, { k: "loc", bg: "w", h: 300 }] },
  { name: "Sponsorships", bands: [{ k: "rsplit", bg: "w", h: 620 }, { k: "split", bg: "g", h: 560 }, { k: "rsplit", bg: "w", h: 580 }, { k: "marq", bg: "w", h: 420 }] },
];
const SCALE = 78 / 5560; // % of stage height per page pixel, so the longest page fits

function BandWire({ b, l, t, w, h, d }: { b: Band; l: number; t: number; w: number; h: number; d: number }) {
  const dark = b.bg === "g";
  const fg = dark ? "wh" : "dk";
  const m = w * 0.08;
  const iw = w - m * 2;
  const y = (f: number) => t + h * f;
  const parts: ReactNode[] = [];
  const copy = (x: number) => { parts.push(<B key="r" p={[x, y(0.25), 0.35, h * 0.5]} c="acc" />, <B key="h" p={[x + 1, y(0.27), iw * 0.36, h * 0.09]} c={fg} x={dark ? { border: 0 } : undefined} />, <Ln key="l" l={x + 1} t={y(0.45)} w={iw * 0.38} n={2} c={dark ? "on-dk" : ""} a="" />); };
  if (b.k === "split") { copy(l + m); parts.push(<B key="p" p={[l + m + iw * 0.55, y(0.18), iw * 0.45, h * 0.64]} c={"kph" + (dark ? " dg" : "")} />); }
  if (b.k === "rsplit") { parts.push(<B key="p" p={[l + m, y(0.18), iw * 0.45, h * 0.64]} c={"kph" + (dark ? " dg" : "")} />); copy(l + m + iw * 0.53); }
  if (b.k === "hero") parts.push(<B key="p" p={[l + m * 0.5, y(0.06), w - m, h * 0.72]} c="dg" />, <B key="h" p={[l + m, y(0.22), iw * 0.45, h * 0.08]} c="wh" x={{ border: 0 }} />, <B key="u" p={[l + m, y(0.33), iw * 0.36, h * 0.025]} c="acc" />, <B key="m" p={[l + m, y(0.7), iw * 0.5, h * 0.2]} c="dg" x={{ borderTop: "0.25cqw solid #51A83F" }} />, <B key="s1" p={[l + m + iw * 0.54, y(0.7), iw * 0.21, h * 0.18]} c="kph" />, <B key="s2" p={[l + m + iw * 0.78, y(0.7), iw * 0.21, h * 0.18]} c="kph" />);
  if (b.k === "cards") { parts.push(<B key="h" p={[l + m, y(0.12), iw * 0.5, h * 0.07]} c="dk" />); [0, 1, 2].forEach((k) => parts.push(<B key={k} p={[l + m + k * (iw / 3), y(0.28), iw / 3 - 0.6, h * 0.5]} c="dg" x={{ borderTop: "0.2cqw solid #51A83F" }} />)); parts.push(<B key="b" p={[l + m, y(0.84), iw * 0.2, h * 0.06]} c="btn" />); }
  if (b.k === "card1") parts.push(<B key="i" p={[l + m, y(0.12), iw * 0.6, h * 0.08]} c="dk" />, <B key="c" p={[l + m, y(0.3), iw, h * 0.55]} c="dg" />, <B key="p" p={[l + m, y(0.3), iw * 0.45, h * 0.55]} c="kph dg" />);
  if (b.k === "list") { parts.push(<B key="r" p={[l + m, y(0.2), 0.35, h * 0.2]} c="acc" />, <B key="h" p={[l + m + 1, y(0.2), iw * 0.25, h * 0.08]} c="wh" x={{ border: 0 }} />); [0, 1, 2, 3, 4, 5].forEach((k) => parts.push(<B key={k} p={[l + m + iw * 0.45, y(0.16 + k * 0.11), iw * 0.55, h * 0.025]} c="wh" x={{ border: 0, opacity: 0.55 }} />)); }
  if (b.k === "wall") { parts.push(<B key="h" p={[l + m, y(0.1), iw * 0.55, h * 0.06]} c="dk" />, <B key="t" p={[l + m, y(0.3), iw * 0.22, h * 0.6]} c="wh" x={{ borderTop: "0.2cqw solid #51A83F" }} />); for (let k = 0; k < 12; k++) parts.push(<B key={`w${k}`} p={[l + m + iw * 0.25 + (k % 4) * iw * 0.19, y(0.3 + Math.floor(k / 4) * 0.2), iw * 0.17, h * 0.16]} c="wh" />); }
  if (b.k === "hl") { parts.push(<B key="p1" p={[l + m, y(0.08), iw * 0.42, h * 0.3]} c="kph" />); copy(l + m + iw * 0.5); parts.push(<B key="r2" p={[l + m + iw * 0.02, y(0.6), 0.35, h * 0.22]} c="acc" />, <B key="h2" p={[l + m + iw * 0.02 + 1, y(0.6), iw * 0.36, h * 0.05]} c="dk" />, <B key="p2" p={[l + m + iw * 0.55, y(0.55), iw * 0.45, h * 0.3]} c="kph" />); }
  if (b.k === "loc") parts.push(<B key="h" p={[l + m, y(0.25), iw * 0.4, h * 0.12]} c="dk" />, <Ln key="l" l={l + m} t={y(0.5)} w={iw * 0.5} n={2} a="" />);
  if (b.k === "marq") { parts.push(<B key="r" p={[l + m, y(0.15), 0.35, h * 0.2]} c="acc" />, <B key="h" p={[l + m + 1, y(0.15), iw * 0.7, h * 0.1]} c="dk" />); [0, 1, 2, 3, 4].forEach((k) => parts.push(<B key={k} p={[l + k * w * 0.22 - w * 0.05, y(0.55), w * 0.19, h * 0.25]} c="wh" />)); }
  return (
    <span className="in-drop" style={{ "--d": d, "--r": "0deg", position: "absolute", inset: 0 } as CSSProperties}>
      <B p={[l, t, w, h]} c={b.bg === "g" ? "dg" : b.bg === "l" ? "lt" : "wh"} x={{ borderRadius: 0, border: b.bg === "w" ? "1px solid #ecebe6" : 0 }} />
      {parts}
    </span>
  );
}

function Microsites() {
  return (
    <>
      <span className="link in-wipe" style={{ left: "3%", right: "3%", top: "15.2%", "--d": 3 } as CSSProperties} />
      {SITES.map((s, i) => {
        const l = 3 + i * 24.5, w = 21.5;
        let t = 17.5;
        return (
          <span key={s.name}>
            <T l={l} t={4.5} d={i}>{s.name}</T>
            <B p={[l, 10, w, 7.5]} c="dg" a="in-up" d={i} x={{ borderBottom: "0.35cqw solid #51A83F", borderRadius: "0.6cqw 0.6cqw 0 0" }} />
            {[0, 1, 2].map((k) => <B key={k} p={[l + w * 0.18 + k * w * 0.23, 12.8, w * 0.18, 1.6]} c="wh" a="in-fade" d={i + 1} x={{ border: 0, opacity: 0.8 }} />)}
            {s.bands.map((b, k) => { const h = b.h * SCALE; const el = <BandWire key={k} b={b} l={l} t={t} w={w} h={h} d={i * 2 + k + 3} />; t += h; return el; })}
          </span>
        );
      })}
      <i className="scan" style={{ left: "3%", width: "21.5%" }} />
      <Tag l={53} t={52} c="g" d={6}>One custom nav joins all four</Tag>
      <Tag l={53} t={60} d={12}>The same patterns on every page</Tag>
      <Tag l={53} t={68} c="g" d={14}>White, green, white: a rhythm as you scroll</Tag>
    </>
  );
}

/* ---------------- 4 · desktop to phone ---------------- */
type P4 = [number, number, number, number];
const L4: Record<string, { d: P4; p: P4; c: string; hideD?: boolean; hideP?: boolean; x?: CSSProperties }> = {
  frame: { d: [6, 8, 88, 86], p: [37, 3, 26, 94], c: "pg", x: { border: "0.5cqw solid #55534d", borderRadius: "1.6cqw" } },
  head: { d: [6.4, 8.6, 87.2, 6], p: [37.6, 3.6, 24.8, 5], c: "dg" },
  nav: { d: [6.4, 14.6, 87.2, 5.6], p: [37.6, 8.6, 24.8, 5.4], c: "dg", x: { borderBottom: "0.35cqw solid #51A83F", borderRadius: 0 } },
  l1: { d: [36, 16.2, 7, 2.4], p: [46, 10.3, 8, 2.2], c: "wh", hideP: true, x: { border: 0 } },
  l2: { d: [45, 16.2, 10, 2.4], p: [46, 10.3, 8, 2.2], c: "wh", hideP: true, x: { border: 0 } },
  l3: { d: [57, 16.2, 8, 2.4], p: [46, 10.3, 8, 2.2], c: "wh", hideP: true, x: { border: 0 } },
  gi: { d: [46, 16.2, 8, 2.4], p: [43, 10, 14, 3], c: "wh", hideD: true, x: { border: 0 } },
  photo: { d: [53, 25, 37, 33], p: [39, 17, 22, 17], c: "kph" },
  rule: { d: [10, 26, 0.6, 28], p: [39.3, 37, 0.6, 17], c: "acc" },
  h1: { d: [12, 26, 24, 4.5], p: [40.8, 37, 18, 3], c: "dk" },
  h2: { d: [12, 31.5, 17, 4.5], p: [40.8, 41, 13, 3], c: "dk" },
  t1: { d: [12, 39, 28, 1.2], p: [40.8, 46, 19, 1] , c: "md" },
  t2: { d: [12, 42, 28, 1.2], p: [40.8, 48.4, 19, 1], c: "md" },
  t3: { d: [12, 45, 18, 1.2], p: [40.8, 50.8, 12, 1], c: "md" },
  btn: { d: [12, 50, 11, 4.5], p: [40.8, 54, 19, 3.6], c: "btn" },
  c1: { d: [10, 64, 25, 26], p: [39, 62, 22, 30], c: "dg", x: { borderTop: "0.35cqw solid #51A83F" } },
  c2: { d: [37.5, 64, 25, 26], p: [39, 96, 22, 30], c: "dg", hideP: true, x: { borderTop: "0.35cqw solid #51A83F" } },
  c3: { d: [65, 64, 25, 26], p: [39, 96, 22, 30], c: "dg", hideP: true, x: { borderTop: "0.35cqw solid #51A83F" } },
};
function Responsive({ ph, menu }: { ph: boolean; menu: boolean }) {
  return (
    <>
      {Object.entries(L4).map(([k, v]) => {
        const p = ph ? v.p : v.d;
        const hidden = (ph && v.hideP) || (!ph && v.hideD);
        return <i key={k} className={`b mv ${v.c}`} style={{ ...st(...p), opacity: hidden ? 0 : 1, ...v.x }} />;
      })}
      <span className="t mv" style={{ left: ph ? "44.6%" : "46.6%", top: ph ? "10.5%" : "16.3%", fontSize: "1.05cqw", color: "#004417", opacity: ph ? 1 : 0 }}>Get Involved ▾</span>
      <span className={"b dg menu" + (ph && menu ? " open" : "")} style={{ ...st(40.5, 14.6, 19, 15), borderTop: "0.4cqw solid #51A83F", zIndex: 2 }}>
        {[0, 1, 2].map((k) => <i key={k} className="b wh" style={{ ...st(12, 18 + k * 28, k === 1 ? 70 : 50, 12), border: 0 }} />)}
      </span>
      <span className="tag mv" style={{ left: ph ? "65%" : "60%", top: ph ? "40%" : "3%", opacity: 1 }}>{ph ? "Photo first, then the copy" : "Two columns, three links"}</span>
      <span className="tag g mv" style={{ left: "65%", top: "18%", opacity: ph ? 1 : 0 }}>Three links fold into Get Involved</span>
      <span className="tag mv" style={{ left: "65%", top: "64%", opacity: ph ? 1 : 0 }}>Cards stack, nothing is lost</span>
    </>
  );
}

/* ---------------- 5 · color ---------------- */
function Color() {
  const rows: { fg: string; bg: string; name: string; ratio: string; ok: boolean; verdict: string }[] = [
    { fg: "#004417", bg: "#ffffff", name: "Dark green on white", ratio: "11.4:1", ok: true, verdict: "All text" },
    { fg: "#ffffff", bg: "#004417", name: "White on dark green", ratio: "11.4:1", ok: true, verdict: "All text" },
    { fg: "#51A83F", bg: "#004417", name: "Light green on dark green", ratio: "3.8:1", ok: false, verdict: "Large text only" },
    { fg: "#51A83F", bg: "#ffffff", name: "Light green on white", ratio: "3.0:1", ok: false, verdict: "Not for text" },
  ];
  return (
    <>
      <T l={4} t={4} d={0}>Contrast, checked against WCAG 2.1</T>
      {rows.map((r, k) => (
        <span key={r.name}>
          <span className="ksw in-left" style={{ ...st(4, 11 + k * 21, 21, 17), background: r.bg, color: r.fg, border: r.bg === "#ffffff" ? "1px solid #d9d7d0" : 0, "--d": k * 2 + 1 } as CSSProperties}><em>Aa Text</em><small>{r.name}</small></span>
          <span className="verdict in-up" style={{ left: "27%", top: `${16 + k * 21}%`, "--d": k * 2 + 2 } as CSSProperties}>{r.ratio}<i className={r.ok ? "ok" : "no"}>{r.verdict}</i></span>
        </span>
      ))}
      <span className="t in-fade" style={{ left: "4%", top: "95%", fontSize: "1.1cqw", "--d": 9 } as CSSProperties}>So light green only draws rules, borders and underlines, never words.</span>

      <T l={52} t={4} d={9}>Earlier 2027 build</T>
      <span className="hl in-up" style={{ ...st(52, 10, 44, 25), "--d": 10 } as CSSProperties}><span>A Day of Golf.</span><span className="lg">A Legacy of Inclusion.</span></span>
      <span className="pbtn in-up" style={{ ...st(52, 38, 13, 7), background: "#51A83F", color: "#fff", "--d": 11 } as CSSProperties}>Get Tickets</span>
      <span className="verdict in-pop" style={{ left: "67%", top: "39.5%", "--d": 12 } as CSSProperties}><i className="no">3.0:1</i>white on light green</span>

      <T l={52} t={52} d={13}>Shipped</T>
      <span className="hl in-up" style={{ ...st(52, 58, 44, 25), "--d": 14 } as CSSProperties}><span>A Day of Golf.</span><span className="u">A Legacy of Inclusion.</span></span>
      <span className="pbtn in-up" style={{ ...st(52, 86, 13, 7), background: "#004417", color: "#fff", borderBottom: "0.45cqw solid #51A83F", "--d": 15 } as CSSProperties}>Get Tickets</span>
      <span className="verdict in-pop" style={{ left: "67%", top: "87.5%", "--d": 16 } as CSSProperties}><i className="ok">11.4:1</i>green kept as the edge</span>
    </>
  );
}

/* ---------------- the stepper ---------------- */
const STEPS = [
  { title: "The site I inherited", sub: "Before I joined: patchwork pages", cap: <><b>Every section looked like a different page.</b> Earlier editions stacked fragile layouts and walls of text, and on phones some content disappeared because of broken styles.</> },
  { title: "One section pattern", sub: "Built bottom up", cap: <><b>Bottom up:</b> one accent rule, a bold headline, the key details, one action and a photo, styled once in CSS. Flipped, set on green or turned into cards, the same pattern builds every section.</> },
  { title: "Four microsites, one site", sub: "Same patterns, one nav", cap: <><b>Four GoFundMe Pro pages read as one site.</b> A custom nav joins them, every section comes from the same patterns, and white and dark green bands alternate to give the scroll a rhythm.</> },
  { title: "Desktop to phone", sub: "Nothing lost on mobile", cap: <><b>The direction holds on a phone.</b> Columns stack with the photo first, cards stack instead of disappearing, and the three links fold into one Get Involved menu.</> },
  { title: "Color within the palette", sub: "Dark green, white, a little light green", cap: <><b>Accessible with the colors available.</b> Dark green and white carry all the text at 11.4:1. Light green is 3.0:1 on white, so it became the accent edge rather than words or button fills.</> },
];
const DUR = 7500;

export default function KclgoWires() {
  const [i, setI] = useState(0);
  const [auto, setAuto] = useState(true);
  const [on, setOn] = useState(false);
  const [held, setHeld] = useState(false);
  const [still, setStill] = useState(false);
  const [snap, setSnap] = useState(false);
  const [ph, setPh] = useState(false);
  const [menu, setMenu] = useState(false);
  const [manual4, setManual4] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const r = reduced();
    setStill(r);
    if (r) { setAuto(false); setSnap(true); }
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setOn(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // advance through the steps while on screen
  const playing = auto && on && !held && !still;
  useEffect(() => {
    if (!playing) return;
    const t = setTimeout(() => setI((n) => (n + 1) % STEPS.length), DUR);
    return () => clearTimeout(t);
  }, [playing, i]);

  // step 2: atoms snap in shortly after the step opens
  useEffect(() => {
    if (still) { setSnap(true); return; }
    setSnap(false);
    if (i !== 1 || !on) return;
    const t = setTimeout(() => setSnap(true), 700);
    return () => clearTimeout(t);
  }, [i, on, still]);

  // step 4: desktop, then phone, then the menu opens
  useEffect(() => {
    if (i !== 3 || manual4) return;
    setPh(false); setMenu(false);
    if (still || !on) return;
    const a = setTimeout(() => setPh(true), 2200), b = setTimeout(() => setMenu(true), 3800);
    return () => { clearTimeout(a); clearTimeout(b); };
  }, [i, on, still, manual4]);

  const pick = (k: number) => { setAuto(false); setManual4(false); setI(k); };
  const view = (v: "desktop" | "phone") => { setManual4(true); setPh(v === "phone"); setMenu(v === "phone"); setAuto(false); };

  return (
    <div className={"kw" + (still ? " kstill" : "")} ref={ref} onMouseEnter={() => setHeld(true)} onMouseLeave={() => setHeld(false)}>
      <ol className="kw-tabs">
        {STEPS.map((s, k) => (
          <li key={s.title}>
            <button type="button" aria-pressed={i === k} onClick={() => pick(k)}>
              <b>{String(k + 1).padStart(2, "0")}</b><span>{s.title}</span><small>{s.sub}</small>
              {i === k && <i key={`${k}-${playing}`} className={"kw-time" + (playing ? " run" : "")} style={{ animationDuration: `${DUR}ms` }} />}
            </button>
          </li>
        ))}
      </ol>
      <div className="kw-main">
        <div className="kw-stage" role="img" aria-label={`Wireframe ${i + 1} of ${STEPS.length}: ${STEPS[i].title}. ${typeof STEPS[i].sub === "string" ? STEPS[i].sub : ""}`}>
          <div key={i} style={{ position: "absolute", inset: 0 }}>
            {i === 0 && <Patchwork />}
            {i === 1 && <Pattern snap={snap} />}
            {i === 2 && <Microsites />}
            {i === 3 && <Responsive ph={ph} menu={menu} />}
            {i === 4 && <Color />}
          </div>
        </div>
        <p className="kw-cap">{STEPS[i].cap}</p>
        {i === 3 && <div><Seg label="Show" items={[{ id: "desktop", label: "Desktop" }, { id: "phone", label: "Phone" }]} value={ph ? "phone" : "desktop"} onChange={view} /></div>}
      </div>
    </div>
  );
}
