import {
  type Metadata,
} from "next";
import {
  notFound,
} from "next/navigation";
import {
  getNewsArticle, getNewsHref, newsArticles,
} from "../../../features/news/content";
import {
  NewsDetail,
} from "../../../features/news/news-detail";
import {
  site,
} from "../../site";

// eslint-disable-next-line @typescript-eslint/naming-convention -- Next.js requires this route option name.
export const dynamicParams = false;

export async function generateMetadata({
  params,
}: PageProps<"/news/[id]">): Promise<Metadata> {
  const {
    id,
  } = await params;
  const article = getNewsArticle(id);
  if (!article) {
    notFound();
  }

  return {
    alternates: site.homeUrl
      ? {
          canonical: getNewsHref(article.id),
        }
      : undefined,
    description: article.description,
    title: article.title,
  };
}

export function generateStaticParams() {
  return newsArticles.map(({
    id,
  }) => {
    return {
      id,
    };
  });
}

export default async function NewsPage({
  params,
}: PageProps<"/news/[id]">) {
  const {
    id,
  } = await params;
  const article = getNewsArticle(id);
  if (!article) {
    notFound();
  }

  return <NewsDetail article={article} />;
}
