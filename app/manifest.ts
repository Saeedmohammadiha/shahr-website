import {
  type MetadataRoute,
} from "next";
import {
  site,
} from "./site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    description: site.description,
    dir: "rtl",
    display: "standalone",
    icons: [
      {
        sizes: "192x192",
        src: "/shahr/icon-192.png",
        type: "image/png",
      },
      {
        sizes: "512x512",
        src: site.icon,
        type: "image/png",
      },
    ],
    lang: "fa",
    name: site.name,
    short_name: site.shortName,
    start_url: "/",
  };
}
