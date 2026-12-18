"use client";

import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { reduced } from "../exhibits/kit";
import { BodyMap, C, font, LEVELS } from "./PainPalPrototype";

/* The five PainPal screens from the original hero, rebuilt in code so each one moves:
   the body turns, diary days light up, the chart's bars rise and fall, options get picked,
   and chat messages arrive. Laid out at 1000 × 560 and scaled to fit. */

const W = 1000, H = 560;

function useTick(ms: number) {
  const [t, setT] = useState(0);
  const [on, setOn] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (reduced()) { setT(8); return; }
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setOn(e.isIntersecting), { threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!on) return;
    const id = setInterval(() => { if (!ref.current?.closest(".is-paused")) setT((x) => x + 1); }, ms);
    return () => clearInterval(id);
  }, [on, ms]);
  return [ref, t] as const;
}

function Phone({ x, y, z, children, rot = 0 }: { x: number; y: number; z: number; children: ReactNode; rot?: number }) {
  return (
    <div className="pph-phone" style={{ left: x, top: y, zIndex: z, "--rot": `${rot}deg` } as CSSProperties}>
      <i className="pph-notch" />
      <div className="pph-screen" style={font}>{children}</div>
    </div>
  );
}

const Tab = ({ items }: { items: string[] }) => (
  <div className="pph-tabs">{items.map((l) => <span key={l}><b>{l === "Report Pain" ? "+" : "▢"}</b>{l}</span>)}</div>
);

/* 1 · Describe your pain: the body turns front to back */
function BodyScreen({ t }: { t: number }) {
  const back = Math.floor(t / 4) % 2 === 1;
  return (
    <>
      <h5 className="pph-h">Describe Your Pain</h5>
      <p className="pph-q">Where does it hurt?</p>
      <div className="pph-seg"><span className={back ? "" : "on"}>Front</span><span className={back ? "on" : ""}>Back</span></div>
      <div className="pph-body" inert>
        <div key={back ? "b" : "f"} className="pph-turn">
          <BodyMap selected={back ? ["Lower Back", "Right Shoulder"] : ["Left Knee", "Right Knee", "Right Hand"]} toggle={() => {}} side={back ? "Back" : "Front"} />
        </div>
      </div>
      <p className="pph-q">Selected regions</p>
      <div className="pph-chips">{(back ? ["Lower Back", "Shoulder"] : ["Hands", "Knee"]).map((r) => <span key={r}>{r}</span>)}</div>
    </>
  );
}

/* 2 · Pain diary: the month lights up day by day */
const FEB = [1, 1, 1, 2, 2, 2, 3, 4, 3, 3, 3, 3, 3, 2, 1, 3, 4, 5, 4, 3, 3, 3, 2, 2, 1, 1, 3, 3, 4];
const DIARY = ["#6CC17A", "#A6E57A", "#F2EE7A", "#F6A057"]; // green, light green, yellow, orange
function DiaryScreen({ t }: { t: number }) {
  const lit = (t * 3) % 40;
  return (
    <>
      <h5 className="pph-h c">Pain Diary</h5>
      <p className="pph-month">‹ February ›</p>
      <div className="pph-cal">
        {["S", "M", "T", "W", "Th", "F", "S"].map((d, i) => <small key={i}>{d}</small>)}
        {Array.from({ length: 4 }).map((_, i) => <i key={`b${i}`} />)}
        {FEB.map((lv, i) => {
          const on = i < lit;
          return <span key={i} className={on ? "on" : ""} style={{ background: on ? DIARY[(lv - 1 + Math.floor(t / 10)) % 4] : "#e8eef5", transitionDelay: `${(i % 3) * 60}ms` }}>{i + 1}</span>;
        })}
      </div>
      <dl className="pph-dl">
        <dt>Pain Start</dt><dd>Thursday 8 February, 2024</dd>
        <dt>Pain Location</dt><dd>Knee</dd>
        <dt>Intensity Level</dt><dd>(4) Intense</dd>
      </dl>
      <Tab items={["Diary", "Home", "Chatbot"]} />
    </>
  );
}

/* 3 · Home: the pain map's bars rise and fall */
function HomeScreen({ t }: { t: number }) {
  const bars = [[38, 22, 46, 30], [86, 64, 92, 70], [28, 40, 24, 36]];
  const k = t % 4;
  return (
    <>
      <h5 className="pph-h">Hello Vivian 👋</h5>
      <p className="pph-q sub">8 February 2024</p>
      <p className="pph-q">Pain Map</p>
      <div className="pph-seg"><span className="on">Today</span><span>This Month</span></div>
      <div className="pph-chart">
        <div className="pph-stats"><span><small>Today</small><b>3</b> pain events</span><span className="mut"><small>Average</small><b>5</b> pain events</span></div>
        <div className="pph-bars">
          {bars.map((b, i) => <i key={i} style={{ height: `${b[k]}%`, background: ["#F4868A", "#F2EE55", "#5DC565"][i] }} />)}
        </div>
        <div className="pph-chips sm">{["Hand", "Knee", "Back"].map((r) => <span key={r}>{r}</span>)}</div>
      </div>
      <p className="pph-q">Today’s Reminders</p>
      <div className="pph-rem p"><b>Rainy weather ahead</b>Remember to keep your surroundings warm and comfortable</div>
      <div className="pph-rem r"><b>Coping with a flare up</b>Consider a 5-minute mindfulness or relaxation exercise</div>
      <div className="pph-plus">+</div>
      <Tab items={["Diary", "Report Pain", "Chatbot"]} />
    </>
  );
}

/* 4 · Describe your pain: options get picked */
const AREAS: [string, ReactNode][] = [
  // a bent leg, a neck on its shoulders, an open palm, and three dots
  ["Knee", <path key="k" d="M3.5 8.2 13 4.6a3.4 3.4 0 0 1 4.6 3.2c0 1-.4 1.9-1 3L14.2 21M5.2 13.4l5.3-1.9c.5-.2.8.2.6.7L8.6 21M14.2 8.2a1.6 1.6 0 1 1-.1 2.6" />],
  ["Neck", <path key="n" d="M7.8 3v5.6c0 2.6-1.4 3.9-5.3 5.2M16.2 3v5.6c0 2.6 1.4 3.9 5.3 5.2M3.6 18.2c3-.3 5.6-.2 7.2 1M20.4 18.2c-3-.3-5.6-.2-7.2 1M9.6 12.6l2.4 4 2.4-4" />],
  ["Hands", <path key="h" d="M18 11V6a2 2 0 0 0-4 0M14 10V4a2 2 0 0 0-4 0v2M10 10.5V6a2 2 0 0 0-4 0v8M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.9-6-2.3l-3.6-3.6a2 2 0 0 1 2.8-2.9L7 15" />],
  ["Other", <g key="o"><circle cx="5" cy="12" r="2" /><circle cx="12" cy="12" r="2" /><circle cx="19" cy="12" r="2" /></g>],
];
const TRIG = ["Weather", "Exercise", "Stress", "Jetlag", "Humidity", "Work", "I don’t know", "Other"];
function OptionsScreen({ t }: { t: number }) {
  const s = t % 12;
  return (
    <>
      <h5 className="pph-h">Describe Your Pain</h5>
      <p className="pph-q">Where does it hurt?</p>
      <div className="pph-areas">{AREAS.map(([a, icon], i) => <span key={a} className={i === Math.floor(t / 12) % 3 ? "on" : ""}><i><svg viewBox="0 0 24 24" aria-hidden="true">{icon}</svg></i>{a}</span>)}</div>
      <p className="pph-q">How bad is the pain?</p>
      <div className="pph-levels">
        {LEVELS.slice(1).map((l) => <span key={l.n} className={l.n === 2 + (Math.floor(s / 3) % 4) ? "on" : ""}><i style={{ background: l.color }}>{l.n}</i>{l.label}</span>)}
      </div>
      <p className="pph-q">What triggered the pain?</p>
      <div className="pph-trig">{TRIG.map((g, i) => <span key={g} className={[0, 4, 2].slice(0, Math.max(0, s - 3)).includes(i) || (s > 9 && i === 5) ? "on" : ""}><i />{g}</span>)}</div>
      <Tab items={["Diary", "Home", "Chatbot"]} />
    </>
  );
}

/* 5 · Chats: messages arrive */
const MSGS = [
  { me: false, text: "Hi Vivian! How are you feeling today?" },
  { me: true, text: "Any tips for rainy days?" },
  { me: false, text: "Cold, damp weather often makes joint pain worse. Dress in warm layers and keep moving gently indoors." },
  { me: true, text: "Log pain for me" },
  { me: false, text: "Sure, let’s record it. Opening the pain log…" },
];
function ChatScreen({ t }: { t: number }) {
  const n = Math.min(MSGS.length, (t % 9) + 1);
  return (
    <>
      <h5 className="pph-h c">Chats</h5>
      <div className="pph-chat">
        {MSGS.slice(0, n).map((m, i) => <p key={`${Math.floor(t / 9)}-${i}`} className={m.me ? "me" : ""}>{m.text}</p>)}
        {n < MSGS.length && <p className="typing">•••</p>}
      </div>
      <Tab items={["Diary", "Home", "Chatbot"]} />
    </>
  );
}

export function PainPalScreens() {
  const [ref, t] = useTick(900);
  const box = useRef<HTMLDivElement>(null);
  const [s, setS] = useState(1);
  useLayoutEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setS(e.contentRect.width / W));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return (
    <div ref={ref} className="pph" role="img" aria-label="Animated: five PainPal app screens. On the body map the figure turns from front to back with painful areas highlighted; the pain diary's February days light up in green, light green, yellow and orange; the home screen's pain-map bars rise and fall; pain areas, intensity levels and triggers get selected; and chat messages arrive in the chatbot.">
      <div ref={box} className="pph-box" style={{ height: H * s }}>
        <div className="pph-stage" style={{ width: W, height: H, transform: `scale(${s})` }} aria-hidden="true">
          <Phone x={8} y={70} z={1} rot={-2}><BodyScreen t={t} /></Phone>
          <Phone x={188} y={45} z={2} rot={-1}><DiaryScreen t={t} /></Phone>
          <Phone x={395} y={20} z={5}><HomeScreen t={t} /></Phone>
          <Phone x={602} y={45} z={3} rot={1}><OptionsScreen t={t} /></Phone>
          <Phone x={782} y={70} z={2} rot={2}><ChatScreen t={t} /></Phone>
        </div>
      </div>
    </div>
  );
}

export const PPH_COLORS = C;
