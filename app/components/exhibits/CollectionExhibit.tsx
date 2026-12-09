"use client";

import { Entrance, Zoom } from "./kit";

const GD = "/work/graphic-design";

/* Other work: print, signage and merchandise, as a compact grid. Each tile's
   description shows on hover or keyboard focus; click a tile to enlarge it. */
const ITEMS = [
  { src: `${GD}/sun/colored.png`, shape: "big", fit: true, title: "The sun hat", tag: "Merchandise · 2023", alt: "The sun drawing, colored from the event palette for embroidery", desc: "A sun drawn by an artist with I/DD from YAI Arts, colored from the event palette and embroidered on hats made by Spectrum Designs, which employs people with autism." },
  { src: `${GD}/sun/worn-2.jpg`, shape: "wide", title: "Worn across Central Park", tag: "Merchandise · 2023", alt: "Participants wearing the sun hat at the Central Park Challenge", desc: "The artist’s work, on the heads of the people who came to celebrate his community." },
  { src: `${GD}/poster-2026.jpg`, shape: "tall", title: "40th anniversary poster", tag: "Print · 2026", alt: "2026 Central Park Challenge 40th anniversary poster: Walk. Play. Dance.", desc: "The date, the place and one call to action, free registration, on a single page." },
  { src: `${GD}/booth-map.jpg`, shape: "tall", title: "Booth map & directory", tag: "Wayfinding · 2026", alt: "Booth map and directory with 49 numbered locations grouped by theme", desc: "49 numbered locations in color-coded themes, with a QR code to download a copy." },
  { src: `${GD}/signage/tower-1.jpg`, shape: "tall", title: "Photo towers", tag: "Large format · 2026", alt: "A 3 by 6 foot photo tower with 40th anniversary branding", desc: "3 × 6 ft towers carrying the 40th anniversary branding, art-directed with a graphic designer." },
  { src: `${GD}/signage/banner-final.jpg`, shape: "xwide", title: "Bandshell banner", tag: "Large format · 2026", alt: "The 15 foot bandshell banner thanking event sponsors", desc: "A 15 ft banner in five panels thanking the event’s sponsors." },
  { src: `${GD}/signage/day-crowd.jpg`, shape: "tall", title: "On the day", tag: "Central Park · 2026", alt: "Event signage in place in Central Park, with a crowd", desc: "The signage in place on event day, in the same visual language as the website." },
  { src: `${GD}/screen-advocacy.jpg`, shape: "wide", title: "On-site digital signage", tag: "Screens · 2026", alt: "Digital sign with the day's advocacy message", desc: "Looping on 10-foot screens around the event, with the day’s advocacy message and a donate QR code." },
];

export default function CollectionExhibit() {
  return (
    <>
      <Entrance
        eyebrow="Other work · 2023–2026"
        title="Print, Signage & Graphic Design"
        lede="The offline half of the work: merchandise, print, wayfinding and signage for YAI’s events, in the same visual language as the websites."
        meta={[["Role", "Design, creative & copy direction"], ["Collaborators", "YAI Arts artists, graphic designers, MarComms"], ["Formats", "Merchandise, print, wayfinding, on-screen"], ["Years", "2023–2026"]]}
      />
      <section className="ow col-wide" aria-label="Pieces">
        <p className="ow-hint">Hover a piece for a short description. Click to enlarge.</p>
        <ul className="ow-grid">
          {ITEMS.map((it) => (
            <li key={it.src} className={"ow-tile " + it.shape + ("fit" in it ? " fit" : "")} tabIndex={0}>
              <Zoom src={it.src} alt={it.alt} />
              <div className="ow-cap"><small>{it.tag}</small><b>{it.title}</b><p>{it.desc}</p></div>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
