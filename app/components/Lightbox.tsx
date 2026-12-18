"use client";
/* eslint-disable @next/next/no-img-element */

import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import type { ExhibitItem } from "../screens";

// Full-screen image viewer, used by the About photos and the signage card. An item is a photo or a component.
// Arrow keys move between images, Escape closes it.
export default function Lightbox({ photos, index, onIndex, onClose }: { photos: ExhibitItem[]; index: number; onIndex: (i: number) => void; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const n = photos.length;
  const photo = photos[index];

  useEffect(() => {
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => { document.body.style.overflow = ""; };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onIndex((index + 1) % n);
      if (e.key === "ArrowLeft") onIndex((index - 1 + n) % n);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, n, onClose, onIndex]);

  return createPortal(
    <div className="collage-lb cs-fade" role="dialog" aria-modal="true" aria-label={photo.caption}>
      <div className="collage-lb-bar">
        <span>{index + 1} / {n}</span>
        <button ref={closeRef} type="button" onClick={onClose}>Close ✕</button>
      </div>
      <div className="collage-lb-body" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
        {"Body" in photo ? <photo.Body /> : <img src={photo.src} alt={photo.alt} />}
      </div>
      <div className="collage-lb-bar">
        <button type="button" onClick={() => onIndex((index - 1 + n) % n)}>← Prev</button>
        <span>{photo.caption}</span>
        <button type="button" onClick={() => onIndex((index + 1) % n)}>Next →</button>
      </div>
    </div>,
    document.body
  );
}
