// The photo grid beside the About text, in order. Files live in /public/about/collage/.
// The grid is 4 × 4: the 1st photo is the large wide one (3 × 2, shown whole), the 4th is the large
// square (2 × 2), the 5th is wide, and the rest are small squares. Click any photo to see it whole.
// `width` and `height` are the photo's real size in pixels.

export type CollagePhoto = { src: string; width: number; height: number; caption: string; alt: string };

export const collage: CollagePhoto[] = [
  { src: "/about/collage/guillermo.jpg", width: 1920, height: 1280, caption: "Machu Picchu", alt: "Guillermo smiling in front of Huayna Picchu at Machu Picchu" },
  { src: "/about/collage/page-arizona.jpg", width: 1000, height: 1250, caption: "Page, Arizona", alt: "Red desert and sagebrush under a deep blue sky with a daytime moon near Page, Arizona" },
  { src: "/about/collage/primrose-hill.jpg", width: 1000, height: 1250, caption: "Primrose Hill, London", alt: "View of the London skyline at dusk from the top of Primrose Hill" },
  { src: "/about/collage/san-blas.jpg", width: 1600, height: 1067, caption: "San Blas market, Cusco", alt: "Guillermo laughing with a friend at the San Blas market in Cusco, Peru" },
  { src: "/about/collage/mexico-city.jpg", width: 1600, height: 1067, caption: "Mexico City", alt: "Guillermo mid-conversation with friends on a busy street in Mexico City, shot on film" },
  { src: "/about/collage/paracas.jpg", width: 1600, height: 1067, caption: "Paracas", alt: "Guillermo from behind, walking toward the ocean along the Paracas coastline" },
  { src: "/about/collage/miraflores.jpg", width: 1600, height: 1067, caption: "Miraflores, Lima", alt: "Guillermo and a friend in front of the mosaic walls of Parque del Amor in Lima" },
];
