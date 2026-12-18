import type { ComponentType } from "react";
import type { CollagePhoto } from "./collage";
import SunHat from "./components/demos/SunHat";

// The sixth card on the landing page. It has no case study: clicking it opens `exhibit` full size.
const GD = "/work/graphic-design";

export const SIGNAGE_CARD = { title: "Print & Digital Signage", year: "2023 – Present" };

const poster: CollagePhoto = { src: `${GD}/poster-2026.jpg`, width: 1400, height: 1811, caption: "40th anniversary poster", alt: "2026 Central Park Challenge 40th anniversary poster: Walk. Play. Dance." };

// What the card itself plays
export const screens: CollagePhoto[] = [
  poster,
  { src: `${GD}/screen-donate.jpg`, width: 1152, height: 512, caption: "Donate QR code", alt: "Inclusion starts here. Donate today QR code with a smiling young runner" },
  { src: `${GD}/screen-hero.jpg`, width: 1152, height: 512, caption: "Opening screen", alt: "YAI 40th Central Park Challenge, presented by Waymo, over the crowd" },
  { src: `${GD}/screen-advocacy.jpg`, width: 1152, height: 512, caption: "Advocacy screen", alt: "Disability doesn't discriminate, but people do. Be part of the solution." },
  { src: `${GD}/screen-together.jpg`, width: 1152, height: 512, caption: "Community screen", alt: "Stronger Together, with the community on stage" },
];

// What opens when you click it: the same pieces, plus two that only show here
export type ExhibitItem = CollagePhoto | { caption: string; Body: ComponentType };
export const exhibit: ExhibitItem[] = [
  ...screens,
  { src: `${GD}/booth-map.jpg`, width: 1400, height: 2100, caption: "Booth map & directory", alt: "Booth map and directory with 49 numbered locations grouped by theme" },
  { caption: "Sun hat, 2023", Body: SunHat },
];
