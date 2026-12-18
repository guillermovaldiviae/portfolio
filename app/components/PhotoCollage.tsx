"use client";

import Image from "next/image";
import { useCallback, useRef, useState } from "react";
import { collage } from "../collage";
import Lightbox from "./Lightbox";

// The photo grid beside the About text. Photos and their order are in app/collage.ts.
export default function PhotoCollage() {
  const [open, setOpen] = useState<number | null>(null);
  const lastTile = useRef<HTMLElement | null>(null);
  const close = useCallback(() => { setOpen(null); lastTile.current?.focus({ preventScroll: true }); }, []);

  return (
    <>
      <div className="lp-thumbs" aria-label="Photos">
        {collage.map((p, i) => (
          <button key={p.src} type="button" className="lp-thumb" aria-label={`Enlarge photo: ${p.caption}`} onClick={(e) => { lastTile.current = e.currentTarget; setOpen(i); }}>
            <Image src={p.src} alt={p.alt} fill sizes={[0, 3, 4].includes(i) ? "(max-width: 900px) 75vw, 25vw" : "(max-width: 900px) 25vw, 15vw"} />
          </button>
        ))}
      </div>
      {open !== null && <Lightbox photos={collage} index={open} onIndex={setOpen} onClose={close} />}
    </>
  );
}
