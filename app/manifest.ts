import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Auditspherre",
    short_name: "Auditspherre",
    description: "System Audit, Cyber Security Assurance & Regulatory Compliance",
    start_url: "/",
    display: "browser",
    background_color: "#ffffff",
    theme_color: "#0d1e21",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
