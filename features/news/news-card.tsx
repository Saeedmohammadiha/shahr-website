import Link from "next/link";
import {
  Typography,
} from "../../components/primitives/typography";
import {
  getNewsHref, type NewsArticle,
} from "./content";
import {
  NewsImage,
} from "./news-image";

export function NewsCard({
  article,
}: {
  article: NewsArticle;
}) {
  return (
    <article className={"h-full"}>
      <Link
        aria-label={article.title}
        className={"block h-full rounded-3xl bg-[#2e2e2e] p-1.5 pb-5 motion-safe:transition-transform xl:min-h-62.5 xl:motion-safe:hover:scale-[1.08]"}
        href={getNewsHref(article.id)}
      >
        <div className={"relative aspect-[254/144] overflow-hidden rounded-[1.25rem]"}>
          <NewsImage
            sizes={"(max-width: 639px) calc(100vw - 52px), (max-width: 899px) 46vw, (max-width: 1279px) 30vw, 275px"}
            src={article.image}
          />
        </div>
        <div className={"flex flex-col gap-2 px-1.5 pt-3"}>
          <Typography as={"h3"} className={"text-base leading-8 font-medium"}>
            {article.title}
          </Typography>
          <Typography as={"p"} className={"text-sm leading-6 text-[#c2c2c2]"}>
            {"بانک شهر"}
          </Typography>
        </div>
      </Link>
    </article>
  );
}
