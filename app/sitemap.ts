import {
  type MetadataRoute,
} from "next";
import {
  getNewsHref, newsArticles,
} from "../features/news/content";
import {
  site,
} from "./site";

export default function sitemap(): MetadataRoute.Sitemap {
  const {
    homeUrl,
  } = site;
  if (!homeUrl) {
    return [];
  }

  return [
    {
      url: homeUrl,
    },
    ...newsArticles.map(({
      id,
    }) => {
      return {
        url: new URL(getNewsHref(id), homeUrl).href,
      };
    }),
  ];
}
