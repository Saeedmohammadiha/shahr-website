import Image from "next/image";
import {
  Typography,
} from "../../components/primitives/typography";
import {
  type newsThumbnails,
} from "./content";

export function NewsCard({
  featured, thumbnail,
}: {
  featured: boolean;
  thumbnail: (typeof newsThumbnails)[number];
}) {
  return (
    <article
      className={"group/news-card h-full rounded-3xl bg-[#2e2e2e] p-1.5 pb-5 data-featured:bg-[#434343] data-featured:ring-1 data-featured:ring-white/20 xl:min-h-62.5 xl:data-featured:scale-[1.08] xl:data-featured:rounded-[1.875rem]"}
      data-featured={featured ? "" : undefined}
    >
      <div className={"relative aspect-[254/144] overflow-hidden rounded-[1.25rem]"}>
        <Image
          alt={""}
          className={"object-cover"}
          fill
          sizes={"(max-width: 639px) calc(100vw - 52px), (max-width: 899px) 46vw, (max-width: 1279px) 30vw, 275px"}
          src={`/shahr/news/${thumbnail}.webp`}
        />
      </div>
      <div className={"flex flex-col gap-2 px-1.5 pt-3"}>
        <Typography as={"h3"} className={"text-base leading-8 font-medium xl:group-data-featured/news-card:text-lg"}>
          {"لورم ایپسوم متن ساختگی"}
        </Typography>
        <Typography as={"p"} className={"text-sm leading-6 text-[#c2c2c2]"}>
          {"۵ دقیقه زمان مطالعه"}
        </Typography>
      </div>
    </article>
  );
}
