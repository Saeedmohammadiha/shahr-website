import {
  type MetadataRoute,
} from "next";
import {
  site,
} from "./site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      allow: "/",
      userAgent: "*",
    },
    sitemap: site.origin ? `${site.origin}/sitemap.xml` : undefined,
  };
}
