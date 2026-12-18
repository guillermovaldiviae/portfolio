"use client";
/* eslint-disable @next/next/no-img-element */

import { useEffect, useRef, useState } from "react";
import { listening, reading } from "../now";

// Listening & reading, as two small covers in the header. Click them for the full list (edit app/now.ts).
export default function NowCorner() {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const btn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => { if (!box.current?.contains(e.target as Node)) setOpen(false); };
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(false); btn.current?.focus(); } };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("pointerdown", onDown); document.removeEventListener("keydown", onKey); };
  }, [open]);

  return (
    <div className="lp-now" ref={box}>
      <button ref={btn} type="button" className="lp-now-btn" aria-expanded={open} aria-label="What I’m listening to and reading" title="Listening & reading" onClick={() => setOpen((v) => !v)}>
        {listening[0]?.cover && <img src={listening[0].cover} alt="" />}
        {reading[0]?.cover && <img src={reading[0].cover} alt="" />}
      </button>
      {open && (
        <div className="lp-now-pop">
          <h2>Listening to</h2>
          <ul>
            {listening.map((s) => (
              <li key={s.title}><a href={s.href} target="_blank" rel="noreferrer">{s.cover ? <img src={s.cover} alt="" /> : <i />}<span><b>{s.title}</b><small>{s.artist}</small></span></a></li>
            ))}
          </ul>
          <h2>Reading</h2>
          <ul>
            {reading.map((b) => (
              <li key={b.title} className="book"><a href={b.href} target="_blank" rel="noreferrer">{b.cover ? <img src={b.cover} alt="" /> : <i />}<span><b>{b.title}</b><small>{b.author}</small></span></a></li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
