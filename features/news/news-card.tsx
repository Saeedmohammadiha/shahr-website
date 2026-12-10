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
        className={"block h-full rounded-[1.25rem] border border-white/10 bg-card px-2 pt-3 pb-4 shadow-[0_4px_6px_#00000021] md:rounded-3xl md:border-0 md:p-1.5 md:pb-5 md:shadow-none md:hover:bg-[#434343] md:hover:ring-1 md:hover:ring-[#5d5d5d] motion-safe:transition-transform xl:min-h-62.5 xl:motion-safe:hover:scale-[1.08]"}
        href={getNewsHref(article.id)}
      >
        <div className={"relative aspect-video overflow-hidden rounded-[0.875rem] md:aspect-[254/144] md:rounded-[1.25rem]"}>
          <NewsImage
            sizes={"(max-width: 639px) calc(100vw - 52px), (max-width: 899px) 46vw, (max-width: 1279px) 30vw, 275px"}
            src={article.image}
          />
        </div>
        <div className={"flex flex-col gap-1.5 px-2 pt-3 pb-1 md:gap-2 md:px-1.5 md:pb-0"}>
          <Typography as={"h3"} className={"truncate text-base/6 font-bold md:text-base/8 md:font-medium"}>
            {article.title}
          </Typography>
          <Typography as={"p"} className={"text-xs/[normal] text-[#c2c2c2] md:text-sm/6"}>
            {"بانک شهر"}
          </Typography>
        </div>
      </Link>
    </article>
  );
}
