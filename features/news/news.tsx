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
    <div className={"landing-part landing-width pt-7 pb-8 md:pt-2.5"}>
      <div className={"mb-[1.875rem] flex flex-wrap items-center justify-between gap-x-4 md:mb-3.5"}>
        <Typography as={"h2"} variant={"sectionTitle"}>
          {"خبرها"}
        </Typography>
      </div>
      <ul className={"grid grid-cols-1 gap-4 sm:grid-cols-2 min-[900px]:grid-cols-3 xl:grid-cols-4 xl:grid-cols-[repeat(4,minmax(0,16.625rem))] xl:justify-between xl:gap-y-8 xl:ps-[1.125rem]"}>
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
