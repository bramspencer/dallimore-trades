import type { MetadataRoute } from "next";

/** Web app manifest: home-screen name and icons (Android / "Add to Home Screen"). */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Dallimore Trades",
    short_name: "Dallimore",
    start_url: "/",
    display: "browser",
    background_color: "#0F0C1E",
    theme_color: "#0F0C1E",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
