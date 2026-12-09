"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { listening, reading, type Book, type Song } from "../now";
import ArrowUpRight from "./ArrowUpRight";

const card =
  "group h-full flex flex-col min-[480px]:flex-row min-[480px]:items-center gap-6 p-5 sm:p-6 rounded-xl bg-white/[0.02] border border-white/10 hover:bg-white/[0.04] hl-group-frame";

/* ---------- Listening: spinning vinyl + sleeve ---------- */

function Sleeve({ size, song }: { size: number; song: Song }) {
  const [failed, setFailed] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);
  useEffect(() => {
    setFailed(false);
    const el = imgRef.current;
    if (el && el.complete && el.naturalWidth === 0) setFailed(true);
  }, [song.cover]);
  const style = { width: size, height: size };
  if (song.cover && !failed) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        ref={imgRef}
        src={song.cover}
        alt={`${song.title} by ${song.artist}, cover art`}
        style={style}
        onError={() => setFailed(true)}
        className="relative z-10 rounded-[3px] object-cover shadow-[0_8px_24px_rgba(0,0,0,0.5)]"
      />
    );
  }
  // Typographic stand-in until a cover image is added in now.ts
  return (
    <div
      style={style}
      className="relative z-10 rounded-[3px] overflow-hidden shadow-[0_8px_24px_rgba(0,0,0,0.5)] bg-[radial-gradient(circle_at_30%_25%,#E8A15B_0%,#B4533A_45%,#3A1E2A_100%)] p-3 flex flex-col justify-between"
      aria-label={`${song.title} by ${song.artist}`}
    >
      <span className="text-[9px] uppercase tracking-[0.2em] text-white/80">{song.artist}</span>
      <span className="text-white text-sm leading-tight font-medium">{song.title}</span>
    </div>
  );
}

function Vinyl({ size, cover }: { size: number; cover: string | null }) {
  return (
    <div
      className="vinyl absolute top-1/2 -translate-y-1/2 rounded-full shadow-[0_6px_20px_rgba(0,0,0,0.6)]"
      style={{ width: size, height: size, left: 0 }}
      aria-hidden="true"
    >
      <div className="vinyl-spin absolute inset-0 rounded-full bg-[#0d0d0f] bg-[repeating-radial-gradient(circle_at_center,#141416_0px,#141416_1.5px,#0b0b0c_2px,#0b0b0c_3px)]">
        {/* sheen */}
        <div className="absolute inset-0 rounded-full bg-[conic-gradient(from_20deg,transparent_0deg,rgba(255,255,255,0.10)_40deg,transparent_80deg,transparent_180deg,rgba(255,255,255,0.07)_220deg,transparent_260deg)]" />
        {/* label */}
        <div className="absolute inset-[34%] rounded-full bg-[radial-gradient(circle_at_30%_25%,#E8A15B_0%,#B4533A_55%,#3A1E2A_100%)] overflow-hidden">
          {cover && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={cover} alt="" className="w-full h-full object-cover" />
          )}
          <div className="absolute left-1/2 top-1/2 w-[10%] h-[10%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#0B0B0C]" />
        </div>
      </div>
    </div>
  );
}

/* ---------- Reading: tilted book cover ---------- */

function BookCover({ book }: { book: Book }) {
  const [failed, setFailed] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);
  // Catch images that failed before the page became interactive
  useEffect(() => {
    const el = imgRef.current;
    if (el && el.complete && el.naturalWidth === 0) setFailed(true);
  }, []);
  const cls =
    "absolute inset-0 w-full h-full rounded-[2px_4px_4px_2px] object-cover";
  return (
    <div className="[perspective:600px] shrink-0">
      <div className="relative w-[84px] h-[126px] transition-transform duration-500 [transform:rotateY(-22deg)] group-hover:[transform:rotateY(-6deg)] shadow-[8px_10px_22px_rgba(0,0,0,0.55)] rounded-[2px_4px_4px_2px]">
        {book.cover && !failed ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img ref={imgRef} src={book.cover} alt={`${book.title} by ${book.author}, cover`} onError={() => setFailed(true)} className={cls} />
        ) : (
          <div className={cls + " bg-[#E9E1D0] p-2.5 flex flex-col justify-between"}>
            <span className="text-[#8C2F24] text-[11px] leading-tight font-semibold">{book.title}</span>
            <span className="text-[#3A3A36] text-[9px] uppercase tracking-wider">{book.author}</span>
          </div>
        )}
        {/* spine shading */}
        <div className="absolute inset-y-0 left-0 w-2.5 rounded-l-[2px] bg-gradient-to-r from-black/40 via-white/10 to-transparent" />
      </div>
    </div>
  );
}

/* ---------- Listening: the record up top, the rest of the rotation underneath ---------- */

function Listening() {
  const S = 104; // sleeve size
  const [i, setI] = useState(0);
  const song = listening[i];
  return (
    <div className={"accent-cyan h-full flex flex-col gap-5 p-5 sm:p-6 rounded-xl bg-white/[0.02] border border-white/10 hl-group-frame group"}>
      <div className="flex flex-col min-[480px]:flex-row min-[480px]:items-center gap-6">
        {/* record peeking out of its sleeve */}
        <div className="relative shrink-0" style={{ width: S * 1.55, height: S }}>
          <div className="absolute inset-y-0 transition-transform duration-500 group-hover:translate-x-3" style={{ left: S * 0.5, width: S }}>
            <Vinyl size={S * 0.96} cover={song.cover} />
          </div>
          <Sleeve size={S} song={song} />
        </div>
        <div className="flex-1 min-w-0 space-y-1" aria-live="polite">
          <div className="flex items-center gap-2 text-xs text-[#888890]">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            On rotation
          </div>
          <div className="font-medium text-white text-[17px]">{song.title}</div>
          <p className="text-sm text-[#888890]">{song.artist}</p>
        </div>
        <a href={song.href} target="_blank" rel="noreferrer" className="text-xs text-[#888890] hl-group-text self-start">
          Listen<span className="sr-only"> to {song.title} by {song.artist}</span><ArrowUpRight />
        </a>
      </div>
      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 border-t border-white/10 pt-4" aria-label="On rotation">
        {listening.map((x, k) => (
          <li key={x.title}>
            <button
              type="button"
              onClick={() => setI(k)}
              aria-pressed={k === i}
              className={"w-full flex items-center gap-3 rounded-lg p-1.5 text-left transition-colors " + (k === i ? "bg-white/[0.07]" : "hover:bg-white/[0.04]")}
            >
              {x.cover ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={x.cover} alt="" className="w-9 h-9 rounded-[3px] object-cover shrink-0" />
              ) : (
                <span className="w-9 h-9 rounded-[3px] bg-white/10 shrink-0" />
              )}
              <span className="min-w-0">
                <span className={"block text-sm truncate " + (k === i ? "text-white" : "text-[#d1d1d6]")}>{x.title}</span>
                <span className="block text-xs text-[#888890] truncate">{x.artist}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Reading({ book }: { book: Book }) {
  return (
    <a href={book.href} target="_blank" rel="noreferrer" className={"accent-magenta " + card}>
      <div className="pl-3 pr-5">
        <BookCover book={book} />
      </div>
      <div className="flex-1 min-w-0 space-y-1">
        <div className="text-xs text-[#888890]">Currently reading</div>
        <div className="font-medium text-white text-[17px] leading-snug">{book.title}</div>
        <p className="text-sm text-[#888890]">{book.author}</p>
        {book.meta && <p className="text-xs text-[#888890] pt-1">{book.meta}</p>}
      </div>
      <span className="text-xs text-[#888890] hl-group-text self-start">
        Details<ArrowUpRight />
      </span>
    </a>
  );
}

export default function NowCards() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      <div className="reveal"><Listening /></div>
      <div className="grid gap-4">
        {reading.map((b, k) => (
          <div key={b.title} className="reveal" style={{ "--reveal-delay": `${120 + k * 120}ms` } as CSSProperties}><Reading book={b} /></div>
        ))}
      </div>
    </div>
  );
}
