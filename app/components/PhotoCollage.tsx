"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { collage } from "../collage";

export default function PhotoCollage() {
  const [open, setOpen] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastTile = useRef<HTMLElement | null>(null);

  const n = collage.length;
  const show = useCallback((i: number) => setOpen(((i % n) + n) % n), [n]);
  const close = useCallback(() => {
    setOpen(null);
    lastTile.current?.focus({ preventScroll: true });
  }, []);

  useEffect(() => {
    if (open === null) return;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") setOpen((o) => (o === null ? o : (o + 1) % n));
      if (e.key === "ArrowLeft") setOpen((o) => (o === null ? o : (o - 1 + n) % n));
    };
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", onKey); };
  }, [open, close, n]);

  const photo = open === null ? null : collage[open];

  return (
    <>
      <div className="lp-thumbs" aria-label="Photos">
        {collage.map((p, i) => (
          <button key={p.src} type="button" className="lp-thumb" aria-label={`Enlarge photo: ${p.caption}`} onClick={(e) => { lastTile.current = e.currentTarget; show(i); }}>
            <Image src={p.src} alt={p.alt} fill sizes={[0, 3, 4].includes(i) ? "(max-width: 900px) 75vw, 42vw" : "(max-width: 900px) 25vw, 15vw"} />
          </button>
        ))}
      </div>

      {photo && open !== null && (
        <div className="collage-lb cs-fade" role="dialog" aria-modal="true" aria-label={photo.caption}>
          <div className="collage-lb-bar">
            <span>{open + 1} / {n}</span>
            <button ref={closeRef} type="button" onClick={close}>Close ✕</button>
          </div>
          <div className="collage-lb-body" onClick={(e) => { if (e.target === e.currentTarget) close(); }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={photo.src} alt={photo.alt} />
          </div>
          <div className="collage-lb-bar">
            <button type="button" onClick={() => show(open - 1)}>← Prev</button>
            <span>{photo.caption}</span>
            <button type="button" onClick={() => show(open + 1)}>Next →</button>
          </div>
        </div>
      )}
    </>
  );
}
