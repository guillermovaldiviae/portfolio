import type { CollagePhoto } from "./collage";

// The sixth card on the landing page: the 40th Central Park Challenge poster and the looping on-site screens.
// It has no case study; clicking it opens these images full size.
const GD = "/work/graphic-design";

export const SCREENS_CARD = { title: "CPC 40 Poster & Digital Screens", year: "2026" };

export const screens: CollagePhoto[] = [
  { src: `${GD}/screen-hero.jpg`, width: 1152, height: 512, caption: "Opening screen", alt: "YAI 40th Central Park Challenge, presented by Waymo, over the crowd" },
  { src: `${GD}/screen-donate.jpg`, width: 1152, height: 512, caption: "Donate QR code", alt: "Inclusion starts here. Donate today QR code with a smiling young runner" },
  { src: `${GD}/poster-2026.jpg`, width: 1400, height: 1811, caption: "40th anniversary poster", alt: "2026 Central Park Challenge 40th anniversary poster: Walk. Play. Dance." },
  { src: `${GD}/screen-advocacy.jpg`, width: 1152, height: 512, caption: "Advocacy screen", alt: "Disability doesn't discriminate, but people do. Be part of the solution." },
  { src: `${GD}/screen-together.jpg`, width: 1152, height: 512, caption: "Community screen", alt: "Stronger Together, with the community on stage" },
];
