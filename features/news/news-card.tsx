import Image from "next/image";
import Link from "next/link";
import {
  Typography,
} from "../../components/primitives/typography";
import {
  getNewsHref, type NewsArticle,
} from "./content";

export function NewsCard({
  article, featured,
}: {
  article: NewsArticle;
  featured: boolean;
}) {
  return (
    <article
      className={"group/news-card relative h-full rounded-3xl bg-[#2e2e2e] p-1.5 pb-5 data-featured:bg-[#434343] data-featured:ring-1 data-featured:ring-white/20 motion-safe:transition-transform xl:min-h-62.5 xl:data-featured:rounded-[1.875rem] xl:motion-safe:hover:scale-[1.08]"}
      data-featured={featured ? "" : undefined}
    >
      <div className={"relative aspect-[254/144] overflow-hidden rounded-[1.25rem]"}>
        <Image
          alt={""}
          className={"object-cover"}
          fill
          sizes={"(max-width: 639px) calc(100vw - 52px), (max-width: 899px) 46vw, (max-width: 1279px) 30vw, 275px"}
          src={article.image}
        />
      </div>
      <div className={"flex flex-col gap-2 px-1.5 pt-3"}>
        <Typography as={"h3"} className={"text-base leading-8 font-medium xl:group-data-featured/news-card:text-lg"}>
          <Link className={"after:absolute after:inset-0"} href={getNewsHref(article.id)}>
            {article.title}
          </Link>
        </Typography>
        <Typography as={"p"} className={"text-sm leading-6 text-[#c2c2c2]"}>
          {article.readingTime}
        </Typography>
      </div>
    </article>
  );
}
