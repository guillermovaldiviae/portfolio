import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The résumé used to be a page; old links go to the PDF instead.
  async redirects() {
    return [
      { source: "/cv", destination: "/Guillermo-Valdivia-Resume.pdf", permanent: false },
      { source: "/work/print-signage-graphic-design", destination: "/", permanent: false },
    ];
  },
};

export default nextConfig;
