import {
  Typography,
} from "../../components/primitives/typography";
import {
  newsArticles,
} from "./content";
import {
  NewsCard,
} from "./news-card";

export function NewsContent() {
  return (
    <div className={"landing-part landing-width pt-4 pb-8 md:pt-2.5"}>
      <div className={"mb-3.5 flex flex-wrap items-center justify-between gap-x-4"}>
        <Typography as={"h2"} className={"md:text-[2rem]"} variant={"heading"}>
          {"خبرها"}
        </Typography>
      </div>
      <ul className={"grid grid-cols-1 gap-4 sm:grid-cols-2 min-[900px]:grid-cols-3 xl:grid-cols-4 xl:gap-x-6 xl:gap-y-5.5 xl:ps-4 xl:[&>li:nth-child(-n+4)]:mb-2.5"}>
        {
          newsArticles.map((article) => {
            return (
              <li className={"min-w-0"} key={article.id}>
                <NewsCard article={article} />
              </li>
            );
          })
        }
      </ul>
    </div>
  );
}
