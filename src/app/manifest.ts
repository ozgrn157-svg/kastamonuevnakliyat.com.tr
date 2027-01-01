import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteConfig.name,
    short_name: siteConfig.shortName,
    description: siteConfig.description,
    start_url: "/",
    display: "standalone",
    background_color: "#F4F0E8",
    theme_color: "#382A22",
    lang: "tr",
    icons: [
      { src: "/media/logo.png", sizes: "any", type: "image/png", purpose: "any" },
    ],
  };
}