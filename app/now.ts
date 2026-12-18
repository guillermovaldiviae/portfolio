// What you're listening to and reading. Edit these and save — the landing page updates.
//
// Covers: put images in /public/now/ and point `cover` at them (e.g. "/now/teal.jpg").
// Set `cover` to null to show a simple typographic cover instead.

export type Song = { title: string; artist: string; cover: string | null; href: string };
export type Book = { title: string; author: string; cover: string | null; href: string; meta?: string };

// On rotation: the first song shows on the record; the rest are listed under it.
export const listening: Song[] = [
  { title: "Voycontodo", artist: "Ralphie Choo", cover: "/now/voycontodo.jpg", href: "https://open.spotify.com/search/Ralphie%20Choo%20Voycontodo" },
  { title: "Four Flowers", artist: "Mammal Hands", cover: "/now/four-flowers.jpg", href: "https://open.spotify.com/search/Mammal%20Hands%20Four%20Flowers" },
  { title: "Perfumito Nuevo", artist: "Bad Bunny", cover: "/now/perfumito-nuevo.jpg", href: "https://open.spotify.com/search/Bad%20Bunny%20Perfumito%20Nuevo" },
  { title: "Baby Steps", artist: "Olivia Dean", cover: "/now/baby-steps.jpg", href: "https://open.spotify.com/search/Olivia%20Dean%20Baby%20Steps" },
  { title: "Algo Bueno", artist: "Beéle", cover: "/now/algo-bueno.jpg", href: "https://open.spotify.com/search/Be%C3%A9le%20Algo%20Bueno" },
  { title: "Teal", artist: "Wunderhorse", cover: "/now/teal.jpg", href: "https://open.spotify.com/search/Wunderhorse%20Teal" },
];

// Currently reading: one card per book.
export const reading: Book[] = [
  {
    title: "7 Ensayos",
    author: "José Carlos Mariátegui",
    cover: "/now/siete-ensayos.jpg",
    href: "https://openlibrary.org/search?q=Siete+ensayos+de+interpretaci%C3%B3n+de+la+realidad+peruana",
  },
  {
    title: "Kitchen Confidential",
    author: "Anthony Bourdain",
    cover: "/now/kitchen-confidential.jpg",
    href: "https://openlibrary.org/search?q=Kitchen+Confidential+Anthony+Bourdain",
  },
  {
    title: "La ciudad y los perros",
    author: "Mario Vargas Llosa",
    cover: "/now/la-ciudad-y-los-perros.jpg",
    href: "https://openlibrary.org/search?q=La+ciudad+y+los+perros+Mario+Vargas+Llosa",
  },
  {
    title: "Hooked",
    author: "Nir Eyal",
    cover: "/now/hooked.jpg",
    href: "https://openlibrary.org/search?q=Hooked+Nir+Eyal",
  },
];

// Location shown in the top bar, used for local time and weather.
export const place = {
  label: "NYC",
  timeZone: "America/New_York",
  latitude: 40.6782, // New York City
  longitude: -73.9442,
};
