// The small photos in the landing page's About section, in order (shown as squares; click to see the whole photo).
// The large portrait beside the About text is /public/about/guillermo-san-blas.jpg.
// Files live in /public/about/collage/.
// Add, remove or reorder entries here. `width` and `height` are the photo's real size in pixels.

export type CollagePhoto = { src: string; width: number; height: number; caption: string; alt: string };

export const collage: CollagePhoto[] = [
  { src: "/about/collage/page-arizona.jpg", width: 1000, height: 1250, caption: "Page, Arizona", alt: "Red desert and sagebrush under a deep blue sky with a daytime moon near Page, Arizona" },
  { src: "/about/collage/machu-picchu.jpg", width: 1600, height: 1067, caption: "Machu Picchu", alt: "Guillermo smiling in front of Huayna Picchu at Machu Picchu" },
  { src: "/about/collage/paracas.jpg", width: 1600, height: 1067, caption: "Paracas", alt: "Guillermo from behind, walking toward the ocean along the Paracas coastline" },
  { src: "/about/collage/mexico-city.jpg", width: 1600, height: 1067, caption: "Mexico City", alt: "Guillermo mid-conversation with friends on a busy street in Mexico City, shot on film" },
  { src: "/about/collage/primrose-hill.jpg", width: 1000, height: 1250, caption: "Primrose Hill, London", alt: "View of the London skyline at dusk from the top of Primrose Hill" },
  { src: "/about/collage/miraflores.jpg", width: 1600, height: 1067, caption: "Miraflores, Lima", alt: "Guillermo and a friend in front of the mosaic walls of Parque del Amor in Lima" },
];
