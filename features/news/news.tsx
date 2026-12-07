import Image from "next/image";
import {
  Typography,
} from "../../components/primitives/typography";
import {
  newsThumbnails,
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
        <a className={"inline-flex min-h-11 items-center gap-2 rounded-md text-sm font-semibold hover:text-white/80 md:text-lg"} href={"#more-news"}>
          {"مشاهده بیشتر"}
          <Image alt={""} height={20} src={"/shahr/news/arrow.svg"} width={20} />
        </a>
      </div>
      <ul className={"grid grid-cols-1 gap-4 sm:grid-cols-2 min-[900px]:grid-cols-3 xl:grid-cols-4 xl:gap-x-6 xl:gap-y-5.5 xl:ps-4 xl:[&>li:nth-child(-n+4)]:mb-2.5"}>
        {
          newsThumbnails.map((thumbnail, index) => {
            const isArchiveStart = index === 8;
            return (
              <li className={"min-w-0 scroll-mt-4"} id={isArchiveStart ? "more-news" : undefined} key={index} tabIndex={isArchiveStart ? -1 : undefined}>
                <NewsCard featured={index === 1} thumbnail={thumbnail} />
              </li>
            );
          })
        }
      </ul>
    </div>
  );
}
