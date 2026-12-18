"use client";
/* eslint-disable @next/next/no-img-element */

import { useEffect, useState } from "react";
import { reduced } from "../exhibits/kit";
import "./sunhat.css";

/* The sun hat, from sketch to the park, as one continuous motion: the drawing appears, fills with color,
   shrinks onto the hat, and opens out to people wearing it. Plays once; each step can be clicked. */

const D = "/work/graphic-design/sun";
const STEPS = [
  { t: "The drawing", s: "By an artist with I/DD from YAI Arts", ms: 2600 },
  { t: "The color", s: "His lines kept as drawn, in the event’s orange and yellow", ms: 2600 },
  { t: "The hat", s: "Embroidered with Spectrum Designs", ms: 2800 },
  { t: "In the park", s: "Worn at the 2023 Central Park Challenge", ms: 0 },
];

export default function SunHat() {
  const [step, setStep] = useState(0);
  const [auto, setAuto] = useState(true);
  const [run, setRun] = useState(0);

  useEffect(() => { if (reduced()) { setAuto(false); setStep(STEPS.length - 1); } }, []);
  useEffect(() => {
    if (!auto || !STEPS[step].ms) return;
    const t = setTimeout(() => setStep(step + 1), STEPS[step].ms);
    return () => clearTimeout(t);
  }, [auto, step]);

  const pick = (k: number) => { setAuto(false); setStep(k); if (k === 0) setRun((r) => r + 1); };
  const replay = () => { setRun((r) => r + 1); setStep(0); setAuto(true); };

  return (
    <div className="sunhat">
      <div className={`sunhat-stage s${step}`} role="img" aria-label="How the sun hat was made: a hand-drawn smiling sun fills with orange and yellow, is embroidered on a light blue cap, and is worn by people at the Central Park Challenge.">
        <img className="hat" src={`${D}/hat.png`} alt="" />
        <div className="sun" key={run}>
          <img className="color" src={`${D}/color.png`} alt="" />
          <img className="line" src={`${D}/line.png`} alt="" />
        </div>
        <div className="park">
          <img src={`${D}/worn-1.jpg`} alt="" /><img src={`${D}/worn-2.jpg`} alt="" /><img src={`${D}/worn-3.jpg`} alt="" />
        </div>
        {step === STEPS.length - 1 && <button type="button" className="sunhat-replay" onClick={replay}>↺ Replay</button>}
      </div>
      <ol className="sunhat-steps">
        {STEPS.map((x, k) => (
          <li key={x.t} className={k <= step ? "done" : ""}>
            <button type="button" aria-current={k === step ? "step" : undefined} onClick={() => pick(k)}><b>{x.t}</b><span>{x.s}</span></button>
          </li>
        ))}
      </ol>
    </div>
  );
}
