import Image from "next/image";
import Link from "next/link";
import {
  Typography,
} from "../../components/primitives/typography";
import {
  type NewsArticle,
} from "./content";
import {
  NewsImage,
} from "./news-image";

export function NewsDetail({
  article,
}: {
  article: NewsArticle;
}) {
  return (
    <main className={"landing-backdrop relative isolate min-h-dvh pt-[calc(2rem+env(safe-area-inset-top))] pb-14 md:pt-12 md:pb-20"}>
      <article className={"landing-width max-w-[54rem]"}>
        <header className={"mx-auto max-w-[42rem]"}>
          <Link className={"inline-flex min-h-11 items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 text-sm font-semibold hover:bg-white/10"} href={"/#news"} prefetch={false}>
            <Image alt={""} className={"rotate-180"} height={20} src={"/shahr/news/arrow.svg"} width={20} />
            {"بازگشت به خبرها"}
          </Link>
          <Typography as={"h1"} className={"mt-6 md:mt-8"} variant={"display"}>{article.title}</Typography>
        </header>
        <div className={"relative my-6 aspect-[4/3] overflow-hidden rounded-3xl border border-white/10 bg-white/8 sm:aspect-video md:my-8"}>
          <NewsImage eager sizes={"(min-width: 904px) 864px, calc(100vw - 40px)"} src={article.image} />
        </div>
        <div className={"mx-auto max-w-[42rem] space-y-4"}>
          <Typography as={"p"} variant={"lead"}>{article.description}</Typography>
          <a className={"inline-flex min-h-11 items-center rounded-md text-sm font-semibold underline underline-offset-4 hover:text-white/80"} href={article.sourceUrl}>
            {"متن کامل خبر در وب‌سایت بانک شهر"}
          </a>
        </div>
      </article>
    </main>
  );
}
