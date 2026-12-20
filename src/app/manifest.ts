import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "RuangNara Studio",
    short_name: "RuangNara",
    description:
      "Portofolio arsitektur, desain interior, dan ruang komersial editorial di Jakarta, Bandung, dan Bali.",
    start_url: "/",
    display: "standalone",
    background_color: "#faf9f7",
    theme_color: "#292524",
    icons: [
      {
        src: "/icon-192x192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icon-512x512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
      {
        src: "/icon-192x192.svg",
        sizes: "192x192",
        type: "image/svg+xml",
      },
      {
        src: "/icon-512x512.svg",
        sizes: "512x512",
        type: "image/svg+xml",
      },
    ],
  };
}
